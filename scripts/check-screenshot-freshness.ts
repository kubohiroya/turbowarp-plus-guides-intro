import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {resolve,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const root=fileURLToPath(new URL('../',import.meta.url));
const dir=resolve(root,'docs/features/images');
const walk=(p:string):string[]=>readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(resolve(p,e.name)):[resolve(p,e.name)]);
const ledgerPath=resolve(root,'data/screenshot-provenance.json');
const ledger=existsSync(ledgerPath)?JSON.parse(readFileSync(ledgerPath,'utf8')):{images:{}};
const current=process.argv[2]?JSON.parse(readFileSync(process.argv[2],'utf8')):null;
const images=walk(dir).filter(p=>/\.(png|jpe?g|webp|gif|svg)$/i.test(p)).sort().map(p=>{
 const path=relative(root,p).split('\\').join('/');
 const sha256=createHash('sha256').update(readFileSync(p)).digest('hex');
 const entry=ledger.images[path];
 const status=!entry?'provenance-missing':entry.sha256!==sha256?'content-changed':!entry.editorRevision?'revision-missing':current&&entry.editorRevision!==current.revision?'review-required':'recorded';
 return {path,sha256,status,recordedRevision:entry?.editorRevision??null};
});
console.log(JSON.stringify({scope:'Image provenance only; visual correctness requires human review.',images,orphanRecords:Object.keys(ledger.images).filter(p=>!images.some(i=>i.path===p))},null,2));

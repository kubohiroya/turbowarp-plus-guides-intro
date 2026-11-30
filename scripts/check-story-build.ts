import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const root=fileURLToPath(new URL('../',import.meta.url));
const manifest=JSON.parse(readFileSync(resolve(root,'docs/work/build-manifest.json'),'utf8'));
const pkg=JSON.parse(readFileSync(resolve(root,'package.json'),'utf8'));
const hash=(bytes:Buffer)=>createHash('sha256').update(bytes).digest('hex');
const errors:string[]=[];
if(manifest.formatVersion!==1) throw new Error('Unsupported build manifest');
for(const name of ['story/plus-library-chapters.txt','story/plus-library.k4.yml']){
 if(manifest.sources?.[name]!==hash(readFileSync(resolve(root,name)))) errors.push('Source hash mismatch: '+name);
}
const artifact=manifest.artifact;
if(artifact?.filename!=='plus-library-4.0.sb3') throw new Error('Unexpected artifact filename');
const bytes=readFileSync(resolve(root,'docs/work',artifact.filename));
if(bytes.length!==artifact.bytes||hash(bytes)!==artifact.sha256) errors.push('Artifact size/hash mismatch');
if(manifest.builder?.version!==pkg.dependencies['@kubohiroya/turbowarp-kamishibai-app']||manifest.app?.version!==manifest.builder?.version) errors.push('Builder version mismatch');
console.log(JSON.stringify({scope:'Existing manifest hashes only; not a rebuild or runtime test.',errors},null,2));
if(errors.length) process.exitCode=1;

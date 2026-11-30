import {readFileSync,readdirSync,statSync,existsSync} from 'node:fs';
import {resolve,dirname,relative,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(fileURLToPath(new URL('../',import.meta.url)));
const walk=(dir:string):string[]=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(resolve(dir,e.name)):[resolve(dir,e.name)]);
const files=walk(resolve(root,'docs/features')).filter(p=>p.endsWith('.html'));
const errors:string[]=[];
let checked=0;
const anchors=new Map<string,Set<string>>();
const getAnchors=(path:string)=>{
 if(!anchors.has(path)) anchors.set(path,new Set([...readFileSync(path,'utf8').matchAll(/\b(?:id|name)\s*=\s*["']([^"']+)["']/g)].map(m=>m[1])));
 return anchors.get(path)!;
};
for(const file of files){
 const html=readFileSync(file,'utf8');
 for(const match of html.matchAll(/\b(?:href|src)\s*=\s*["']([^"']+)["']/g)){
  const raw=match[1].replace(/&amp;/g,'&');
  if(/^(?:[a-z][a-z0-9+.-]*:|\/\/|\/)/i.test(raw)) continue;
  try{
   const url=new URL(raw,'file://'+file);
   let target=fileURLToPath(url);
   if(!existsSync(target)) throw new Error('missing target');
   if(statSync(target).isDirectory()) target=resolve(target,'index.html');
   if(!existsSync(target)) throw new Error('missing directory index');
   if(url.hash&&extname(target)==='.html'&&!getAnchors(target).has(decodeURIComponent(url.hash.slice(1)))) throw new Error('missing anchor');
   checked++;
  }catch(e){errors.push(relative(root,file)+' -> '+raw+': '+(e as Error).message);}
 }
}
console.log(JSON.stringify({files:files.length,checked,errors},null,2));
if(errors.length) process.exitCode=1;

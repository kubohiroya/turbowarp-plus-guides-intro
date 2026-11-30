import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
type Snapshot={revision:string;sources:Record<string,unknown>;dependencies:Record<string,string>};
const read=(p:string)=>JSON.parse(readFileSync(p,'utf8'));
const [beforePath,afterPath]=process.argv.slice(2);
if(!beforePath||!afterPath) throw new Error('Usage: node scripts/check-documentation-drift.ts BEFORE_JSON AFTER_JSON');
const before:Snapshot=read(beforePath),after:Snapshot=read(afterPath);
for(const s of [before,after]) if(!s.revision||!s.sources||!s.dependencies) throw new Error('Invalid source snapshot');
const audit=read(fileURLToPath(new URL('../docs/features/feature-map/audit-report.json',import.meta.url)));
const compare=(a:Record<string,unknown>,b:Record<string,unknown>)=>[...new Set([...Object.keys(a),...Object.keys(b)])].sort().filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k])).map(key=>({key,before:a[key]??null,after:b[key]??null}));
const packages=compare(before.dependencies,after.dependencies).map(change=>{
 const impact=audit.packages.find((p:{package:string})=>'@kubohiroya/'+p.package===change.key);
 return {...change,status:impact?'review-required':'mapping-required',sections:impact?.sections??[],lessons:impact?.lessons??[],unmapped:impact?.unmapped??[]};
});
const sources=compare(before.sources,after.sources);
console.log(JSON.stringify({scope:'Source pin changes are review candidates, not proof of documentation errors. Specialist courses, screenshots and deployed versions are not yet covered.',before:before.revision,after:after.revision,packages,sources,editorRevisionChanged:before.revision!==after.revision},null,2));

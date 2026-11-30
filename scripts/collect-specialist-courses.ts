import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import {parse} from 'yaml';
const [parent,output]=process.argv.slice(2);
if(!parent||!output) throw new Error('Usage: collect-specialist-courses.ts CHECKOUT_PARENT OUTPUT_JSON');
const catalogRepo=resolve(parent,'turbowarp-plus-packages');
const catalogGit=(...args:string[])=>execFileSync('git',['-C',catalogRepo,...args],{encoding:'utf8'}).trim();
const catalogRevision=catalogGit('rev-parse','HEAD');
const catalog=parse(catalogGit('show',catalogRevision+':catalog.yaml'));
const category=catalog.categories.find((c:{id:string})=>c.id==='courses');
if(!category||!Array.isArray(category.packages)) throw new Error('Missing courses category');
const prefix='turbowarp-plus-guides-';
const names=category.packages.filter((p:string)=>p!==prefix+'intro').map((p:string)=>{
 if(typeof p!=='string'||!p.startsWith(prefix)) throw new Error('Unexpected course repository: '+p);
 return p.slice(prefix.length);
});
if(!names.length||new Set(names).size!==names.length) throw new Error('Invalid course inventory');
const courses=names.map(id=>{
 const repository='turbowarp-plus-guides-'+id;
 const git=(...args:string[])=>execFileSync('git',['-C',resolve(parent,repository),...args],{encoding:'utf8'}).trim();
 const revision=git('rev-parse','HEAD');
 const source=git('show',revision+':story/lesson.ts');
 const units=[...source.matchAll(/["']?id["']?\s*:\s*['"]([^'"]+)['"]\s*,\s*["']?title["']?\s*:\s*['"]([^'"]+)['"]/g)].map(m=>({id:m[1],title:m[2]}));
 if(!units.length||new Set(units.map(u=>u.id)).size!==units.length) throw new Error('Missing or duplicate units: '+repository);
 return {id,repository,revision,units};
});
writeFileSync(output,JSON.stringify({scope:'Committed lesson source inventory; semantic feature correspondence requires review.',catalogRevision,courses},null,2)+'\n');
console.log(courses.length+' courses; '+courses.reduce((n,c)=>n+c.units.length,0)+' units');

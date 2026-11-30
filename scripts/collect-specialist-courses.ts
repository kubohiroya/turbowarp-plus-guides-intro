import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
const [parent,output]=process.argv.slice(2);
if(!parent||!output) throw new Error('Usage: collect-specialist-courses.ts CHECKOUT_PARENT OUTPUT_JSON');
const names=['functions','git','extension-authoring','pair-programming','debugging','state-design','events','playtesting','remix','distribution','kamishibai-authoring'];
const courses=names.map(id=>{
 const repository='turbowarp-plus-guides-'+id;
 const git=(...args:string[])=>execFileSync('git',['-C',resolve(parent,repository),...args],{encoding:'utf8'}).trim();
 const revision=git('rev-parse','HEAD');
 const source=git('show',revision+':story/lesson.ts');
 const units=[...source.matchAll(/["']?id["']?\s*:\s*['"]([^'"]+)['"]\s*,\s*["']?title["']?\s*:\s*['"]([^'"]+)['"]/g)].map(m=>({id:m[1],title:m[2]}));
 if(!units.length||new Set(units.map(u=>u.id)).size!==units.length) throw new Error('Missing or duplicate units: '+repository);
 return {id,repository,revision,units};
});
writeFileSync(output,JSON.stringify({scope:'Committed lesson source inventory; semantic feature correspondence requires review.',courses},null,2)+'\n');
console.log(courses.length+' courses; '+courses.reduce((n,c)=>n+c.units.length,0)+' units');

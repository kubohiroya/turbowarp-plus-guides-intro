import {execFileSync} from 'node:child_process';
import {writeFileSync} from 'node:fs';
const [checkout,output]=process.argv.slice(2);
if(!checkout||!output) throw new Error('Usage: collect-implementation.ts EDITOR_CHECKOUT OUTPUT_JSON');
const git=(...args:string[])=>execFileSync('git',['-C',checkout,...args],{encoding:'utf8',maxBuffer:32*1024*1024});
const revision=git('rev-parse','HEAD').trim();
const paths=git('ls-tree','-r','--name-only',revision).trim().split('\n');
const files=paths.filter(p=>p.startsWith('site/')&&/\.[cm]?[jt]sx?$/.test(p));
const imports=files.flatMap(file=>{
 const source=git('show',revision+':'+file);
 const modules=[...source.matchAll(/(?:\bfrom\s*|\bimport\s*(?:\(\s*)?)['"](@kubohiroya\/[^'"]+)['"]/g)].map(m=>m[1]);
 return [...new Set(modules)].sort().map(module=>({file,module}));
});
const tests=paths.filter(p=>/(^|\/)(tests?|__tests__)(\/|$)|\.(test|spec)\.[cm]?[jt]sx?$/.test(p));
writeFileSync(output,JSON.stringify({scope:'Static import and test-path candidates, not verified feature ownership, public API coverage or test execution.',revision,imports,tests},null,2)+'\n');
console.log(imports.length+' integration imports; '+tests.length+' test paths');

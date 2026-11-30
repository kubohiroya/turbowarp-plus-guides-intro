import {execFileSync} from 'node:child_process';
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const run=(name:string,...args:string[])=>execFileSync(process.execPath,[resolve(root,'scripts',name),...args],{cwd:root,encoding:'utf8',maxBuffer:32*1024*1024});
const args=process.argv.slice(2);
if(args.length!==0&&args.length!==2&&args.length!==3) throw new Error('Usage: audit-all.ts [CHECKOUT_PARENT OUTPUT_DIRECTORY [EXTENSIONS_JSON]]');
for(const [name,flags] of [['generate-feature-matrix.ts',['--check']],['generate-audit-report.ts',['--check']],['check-guide-links.ts',[]],['check-story-build.ts',[]]] as const) process.stdout.write(run(name,...flags));
if(args.length){
 const parent=resolve(args[0]),out=resolve(args[1]);
 mkdirSync(out,{recursive:true});
 const editor=resolve(parent,'turbowarp-plus-editor');
 for(const [name,source,file] of [['collect-versions.ts',editor,'editor-versions.json'],['collect-implementation.ts',editor,'editor-implementation.json'],['collect-specialist-courses.ts',parent,'specialist-courses.json']]) process.stdout.write(run(name,source,resolve(out,file)));
 writeFileSync(resolve(out,'screenshot-freshness.json'),run('check-screenshot-freshness.ts',resolve(out,'editor-versions.json')));
 const addons=run('check-addon-coverage.ts',editor,resolve(parent,'scratch-gui'));
 writeFileSync(resolve(out,'addon-coverage.json'),addons);
 if(args[2]) writeFileSync(resolve(out,'catalog-coverage.json'),run('check-catalog-coverage.ts',resolve(args[2]),resolve(parent,'turbowarp-plus-packages')));
 process.stdout.write(run('integrate-audit.ts',out,...(args[2]?['--catalog']:[])));
 console.log('Upstream inventory saved to '+out);
}

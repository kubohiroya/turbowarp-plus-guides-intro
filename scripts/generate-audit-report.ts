import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const matrix=JSON.parse(readFileSync(resolve(root,'docs/features/feature-map/matrix.json'),'utf8'));
type Section={key:string;lessons:string[]};
type Entry={section:string|null;package:string;symbol:string};
const sections:Section[]=matrix.sections;
const entries:Entry[]=matrix.implementation.entries;
const missingLesson=sections.filter(s=>!s.lessons.length).map(s=>s.key);
const missingImplementationEvidence=sections.filter(s=>!entries.some(e=>e.section===s.key)).map(s=>s.key);
const unmapped=entries.filter(e=>e.section===null);
const packages=[...new Set(entries.map(e=>e.package))].sort().map(pkg=>{
 const matches=entries.filter(e=>e.package===pkg);
 const keys=[...new Set(matches.flatMap(e=>e.section?[e.section]:[]))].sort();
 return {package:pkg,sections:keys,lessons:[...new Set(sections.filter(s=>keys.includes(s.key)).flatMap(s=>s.lessons))].sort(),unmapped:matches.filter(e=>e.section===null).map(e=>e.symbol)};
});
const report={scope:'Offline structural audit; missing evidence is not proof of missing implementation or documentation.',counts:{sections:sections.length,lessons:matrix.lessons.length,implementationMappings:entries.length},missingLesson,missingImplementationEvidence,unmapped,packages};
const json=JSON.stringify(report,null,2)+'\n';
const md=['# 機能対応表の自動監査','','構造監査のみ。根拠未登録は未実装を意味しない。','','- 説明節: '+sections.length,'- 教材参照なし: '+missingLesson.length,'- 実装根拠未登録: '+missingImplementationEvidence.length,'- 説明節未対応API: '+unmapped.length,'','## 教材参照なし',...missingLesson.map(k=>'- '+k),'','## 実装根拠未登録',...missingImplementationEvidence.map(k=>'- '+k),'','## 説明節未対応API',...unmapped.map(e=>'- '+e.package+' / '+e.symbol),'','## パッケージ別影響候補',...packages.flatMap(p=>['','### '+p.package,...p.sections.map(k=>'- '+k),...p.lessons.map(l=>'- 教材: '+l),...p.unmapped.map(s=>'- 未対応: '+s)]),''].join('\n');
for(const [name,content] of [['audit-report.json',json],['audit-report.md',md]]) {
 const path=resolve(root,'docs/features/feature-map',name);
 if(process.argv.includes('--check')) {if(readFileSync(path,'utf8')!==content) throw new Error('Stale '+name);}
 else writeFileSync(path,content);
}
console.log(JSON.stringify(report.counts));

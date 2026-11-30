import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const chapters = ['open','screen','sprites','stage','workspace','blocks','search','documents','reuse','save','git','github','testing','editor-guide'];
const read = (path: string) => readFileSync(resolve(root,path),'utf8');
const ids = (html: string) => [...html.matchAll(/<(?:section|h[234])\b[^>]*\bid="([^"]+)"/g)].map(m=>m[1]);
const unique = (xs: string[], label: string) => {
  if (new Set(xs).size !== xs.length) throw new Error('Duplicate ID: '+label);
};
const sections = chapters.flatMap(chapter => {
  const ja = ids(read('docs/features/'+chapter+'/index.html'));
  const en = ids(read('docs/features/'+chapter+'/index.en.html'));
  unique(ja,chapter+' ja'); unique(en,chapter+' en');
  if (JSON.stringify([...ja].sort()) !== JSON.stringify([...en].sort())) throw new Error('Language mismatch: '+chapter);
  return ja.map(id=>({key:chapter+'/#'+id,ja:chapter+'/index.html#'+id,en:chapter+'/index.en.html#'+id,lessons:[] as string[]}));
});
const byKey = new Map(sections.map(s=>[s.key,s]));
const appendix = new Set(ids(read('docs/features/feature-map/index.html')).map(id=>'feature-map/#'+id));
const lessons: {title:string;group:string;references:string[]}[] = [];
let group = '';
for (const raw of read('story/plus-library-chapters.txt').split(/\r?\n/)) {
  const line = raw.trim();
  if (!line || line.startsWith('#')) continue;
  if (line.startsWith('@')) { group=line.slice(1); continue; }
  const fields=line.split('｜');
  if (fields.length !== 7 || !group || !fields[0] || !fields[1]) throw new Error('Invalid lesson: '+line);
  const [title,refs]=fields;
  const references=refs.trim().split(/\s+/);
  unique(references,title);
  lessons.push({title,group,references});
  for(const ref of references) {
    const section=byKey.get(ref);
    if(section) section.lessons.push(title);
    else if(!appendix.has(ref)) throw new Error('Unknown reference: '+ref+' in '+title);
  }
}
unique(lessons.map(l=>l.title),'lesson titles');
const implementation = JSON.parse(read('data/implementation-map.json'));
const implementationKeys = implementation.entries.map((entry: {package:string;entrypoint:string;symbol:string;section:string|null}) => {
  if (entry.section !== null && !byKey.has(entry.section)) throw new Error('Unknown implementation section: '+entry.section);
  return JSON.stringify([entry.package,entry.entrypoint,entry.symbol,entry.section]);
});
unique(implementationKeys,'implementation mappings');
const output=JSON.stringify({implementation,scope:'Structural correspondence only; implementation and translation accuracy not verified.',sections,lessons},null,2)+'\n';
const path=resolve(root,'docs/features/feature-map/matrix.json');
if(process.argv.includes('--check')) {
  if(readFileSync(path,'utf8')!==output) throw new Error('Feature matrix is stale');
} else writeFileSync(path,output);
console.log(sections.length+' sections; '+lessons.length+' lessons; '+sections.filter(s=>s.lessons.length).length+' linked sections');

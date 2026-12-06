import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../docs/preview/AdigunIoT-portfolio-preview.html',import.meta.url),'utf8');
const registry=source.match(/^const groups=.*?(?=^const sampleLinks=)/ms)?.[0];
if(!registry)throw Error('Missing native portfolio registry');
const {categories,categorySites}=runInNewContext(registry+'\n({categories,categorySites})');
const records=categories.flatMap(category=>Object.entries(categorySites(category.key)).map(([position,[icon,title,key,standalone]])=>{
 if(standalone&&!existsSync(new URL('../sites/'+key+'/index.html',import.meta.url)))throw Error('Missing '+key);
 return {key,title,icon,category:category.title,collection:category.group.title,position:'C'+String(category.num).padStart(2,'0')+'-'+String(position).padStart(3,'0'),url:standalone?'./sites/'+key+'/':'./docs/preview/AdigunIoT-portfolio-preview.html#demo/'+key};
}));
if(new Set(records.map(x=>x.key)).size!==records.length)throw Error('Duplicate native key');
const json=JSON.stringify(records,null,2)+'\n';
if(process.argv.includes('--check')){if(readFileSync(new URL('../studio-catalog.json',import.meta.url),'utf8')!==json)throw Error('Regenerate native Studio catalog');}
else writeFileSync(new URL('../studio-catalog.json',import.meta.url),json);
console.log(records.length+' existing registered mini-sites; '+records.filter(x=>x.url.startsWith('./sites/')).length+' standalone. No planning slots included.');

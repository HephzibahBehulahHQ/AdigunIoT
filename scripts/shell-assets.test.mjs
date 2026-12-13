import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url),html=readFileSync(new URL('index.html',root),'utf8'),hash=bytes=>createHash('sha256').update(bytes).digest('hex').slice(0,16);
test('new landing runtime URLs identify the actual CSS, script, catalogue and brand bytes',()=>{
 const refs=[...html.matchAll(/(?:href|src)="\.\/([^"?]+\.(?:css|mjs|jpg))\?v=([a-f0-9]{16})"/g)];assert.equal(refs.length,5);for(const[,file,version]of refs)assert.equal(hash(readFileSync(new URL(file,root))),version,file);
 for(const module of ['portfolio-account.mjs','portfolio-account-panel.mjs']){
  const source=readFileSync(new URL(module,root),'utf8');
  const imports=[...source.matchAll(/'\.\/([^'?]+\.mjs)\?v=([a-f0-9]{16})'/g)];
  assert.equal(imports.length,module==='portfolio-account.mjs'?2:1);
  for(const [,file,version] of imports) assert.equal(hash(readFileSync(new URL(file,root))),version,file);
 }
 const source=readFileSync(new URL('portfolio-shell.mjs',root),'utf8');const version=source.match(/studio-catalog\.json\?v=([a-f0-9]{16})/)?.[1];assert.equal(hash(readFileSync(new URL('studio-catalog.json',root))),version);const previewVersion=source.match(/const previewInterfaceVersion='([a-f0-9]{16})'/)?.[1];assert.equal(hash(readFileSync(new URL('docs/preview/AdigunIoT-portfolio-preview.html',root))),previewVersion);
});
test('logos stay intrinsically compact and native closed panels remain hidden before external CSS',()=>{
 const images=[...html.matchAll(/<img[^>]+class="identity-mark[^"]*"[^>]+width="(\d+)" height="(\d+)"/g)];assert.equal(images.length,2);for(const[,w,h]of images){assert.ok(+w<=80&&+h<=40)}
 assert.ok(html.includes('dialog:not([open]){display:none!important}'));assert.ok(html.includes('body:not(.in-studio) #studio{display:none!important}'));
});

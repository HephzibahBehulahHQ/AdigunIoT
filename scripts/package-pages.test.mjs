import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {packagePages} from './package-pages.mjs';

function fixture(t) {
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'iot-pages-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const site=path.join(root,'site');fs.mkdirSync(path.join(site,'.well-known'),{recursive:true});
  fs.writeFileSync(path.join(site,'index.html'),'<h1>Existing IoT interface</h1>');fs.writeFileSync(path.join(site,'.nojekyll'),'');
  const metadata={version:1,name:'AdigunIoT',description:'Existing public learning activities.',division:'AI',status:'published',url:'https://adiguniot.hephzibahbehulah.com/'};
  fs.writeFileSync(path.join(site,'.well-known/hb-product.json'),JSON.stringify(metadata));
  return {root,site,tar:path.join(root,'artifact.tar'),metadata};
}
test('real Pages TAR preserves hidden public metadata bytes',t=>{const f=fixture(t);packagePages(f.site,f.tar);assert.deepEqual(execFileSync('tar',['-xOf',f.tar,'./.well-known/hb-product.json']),fs.readFileSync(path.join(f.site,'.well-known/hb-product.json')));});
test('reject secret hidden files and symlinks',t=>{const f=fixture(t);fs.writeFileSync(path.join(f.site,'.env'),'PRIVATE=not public');assert.throws(()=>packagePages(f.site,f.tar),/hidden/);fs.unlinkSync(path.join(f.site,'.env'));fs.symlinkSync(path.join(f.site,'index.html'),path.join(f.site,'copy.html'));assert.throws(()=>packagePages(f.site,f.tar),/Symlinks/);});
test('reject wrong domain or private metadata fields',t=>{const f=fixture(t);fs.writeFileSync(path.join(f.site,'.well-known/hb-product.json'),JSON.stringify({...f.metadata,url:'https://other.example/'}));assert.throws(()=>packagePages(f.site,f.tar),/metadata/);fs.writeFileSync(path.join(f.site,'.well-known/hb-product.json'),JSON.stringify({...f.metadata,privateNote:'internal'}));assert.throws(()=>packagePages(f.site,f.tar),/metadata/);});
test('refuse preexisting or nested TAR output',t=>{const f=fixture(t);assert.throws(()=>packagePages(f.site,path.join(f.site,'artifact.tar')),/fresh/);fs.writeFileSync(f.tar,'keep');assert.throws(()=>packagePages(f.site,f.tar),/fresh/);});

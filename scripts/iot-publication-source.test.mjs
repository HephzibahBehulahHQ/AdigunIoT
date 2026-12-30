// All approved account decisions below are disposable fixtures, never product receipts.
import test,{after} from 'node:test';import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,readFileSync,writeFileSync,rmSync} from 'node:fs';import {tmpdir} from 'node:os';import {resolve,dirname} from 'node:path';import {execFileSync} from 'node:child_process';
import {accountReview,accountSourceSnapshot} from './iot-account-source-authorization.mjs';
import {inspectPublicationSource} from './iot-publication-source.mjs';
const original=process.cwd(),roots=[];after(()=>{for(const root of roots)rmSync(root,{recursive:true,force:true});});
function fixture(historical=false){
 const root=mkdtempSync(resolve(tmpdir(),'iot-publication-'));roots.push(root);const git=args=>execFileSync('git',args,{cwd:root,encoding:'utf8',stdio:'pipe'}).trim();
 execFileSync('git',['clone','--shared','--no-checkout','--quiet',original,root],{stdio:'pipe'});
 if(historical){git(['checkout','--detach','--quiet','38d524000ec04cb0b1dea45295201c1aae4b02eb']);return {root};}
 const write=(path,data)=>{mkdirSync(dirname(resolve(root,path)),{recursive:true});writeFileSync(resolve(root,path),data);};
 for(const path of [accountReview.gate,accountReview.historicalReceipt])write(path,readFileSync(resolve(original,path)));
 write('index.html','<!doctype html><html></html>');if(accountReview.product==='AdigunIoT')write('supabase/functions/adiguniot-accounts/index.ts',readFileSync(resolve(original,'supabase/functions/adiguniot-accounts/index.ts')));
 write(accountReview.receipt,'{}');git(['add','.']);git(['-c','user.name=Isolated source fixture','-c','user.email=fixture@example.invalid','commit','-qm','Local fixture']);
 const receipt={schemaVersion:1,product:accountReview.product,repository:accountReview.repository,scope:accountReview.scope,decision:{status:'pending'},reviewedCommit:git(['rev-parse','HEAD']),source:accountSourceSnapshot(root),canonicalGateSHA256:accountReview.gateSHA256,limits:structuredClone(accountReview.limits)};
 const save=()=>write(accountReview.receipt,JSON.stringify(receipt));save();return {root,receipt,save,write};
}
test('historical exact source keeps only its separate historical approval regardless of live account receipt state',()=>{
 const f=fixture(true),r=inspectPublicationSource(f.root);assert.equal(r.publicationSourceAuthorized,true);assert.equal(r.sourceScope,'historical-exact-cinematic-source');assert.equal(r.accountSourceAuthorized,false);assert.equal(r.canonicalReleaseGatePassed,false);
});
test('pending account source is held until an independent root decision without reusing cinematic approval',()=>{
 const f=fixture();assert.equal(inspectPublicationSource(f.root).publicationSourceAuthorized,false);f.receipt.decision={status:'approved',reviewer:'/root',reviewedAt:'2026-12-20T12:00:00Z'};f.save();const r=inspectPublicationSource(f.root);assert.equal(r.publicationSourceAuthorized,true);assert.equal(r.sourceScope,accountReview.scope);assert.equal(r.historicalCinematicSourceAuthorized,false);assert.equal(r.canonicalReleaseGatePassed,false);assert.equal(r.allOriginalRequiredCIStillRequired,true);
});
test('foreign reviewer and changed runtime cannot use the account publication path',()=>{
 const f=fixture();f.receipt.decision={status:'approved',reviewer:'agent',reviewedAt:'2026-12-20T12:00:00Z'};f.save();assert.equal(inspectPublicationSource(f.root).publicationSourceAuthorized,false);f.receipt.decision.reviewer='/root';f.save();assert.equal(inspectPublicationSource(f.root).publicationSourceAuthorized,true);f.write('index.html','unreviewed runtime');assert.equal(inspectPublicationSource(f.root).publicationSourceAuthorized,false);
});


import { inspectPublicMetadataSource, publicMetadataEvidencePaths, publicMetadataSourceFiles } from "./iot-public-metadata-source.mjs";
import { requiredGates } from "./product-release-gate.mjs";
test("exact public metadata source is allowed without certifying canonical or account gates",()=>{
 const root=mkdtempSync(resolve(tmpdir(),"iot-public-metadata-"));const git=args=>execFileSync("git",args,{cwd:root,encoding:"utf8",stdio:"pipe"}).trim();
 try{
  execFileSync("git",["init","--quiet",root],{stdio:"pipe"});git(["config","user.name","Metadata fixture"]);git(["config","user.email","metadata-fixture@example.invalid"]);
  const write=(path,data)=>{mkdirSync(dirname(resolve(root,path)),{recursive:true});writeFileSync(resolve(root,path),data);};
  const gate={schemaVersion:1,product:"AdigunIoT",gates:requiredGates.map(id=>({id,status:"pending",verification:"manual",note:"Public metadata scope leaves this product gate pending."}))};
  write("docs/product-release-evidence.json",JSON.stringify(gate));write("README.md","baseline\n");git(["add","-A"]);git(["-c","user.name=Metadata fixture","-c","user.email=metadata-fixture@example.invalid","commit","-qm","baseline"]);
  const baseCommit=git(["rev-parse","HEAD"]);for(const path of publicMetadataSourceFiles)write(path,"pinned "+path+"\n");git(["add","-A"]);git(["-c","user.name=Metadata fixture","-c","user.email=metadata-fixture@example.invalid","commit","-qm","metadata source"]);
  const sourceHead=git(["rev-parse","HEAD"]),sourceBlobs=Object.fromEntries(publicMetadataSourceFiles.map(path=>[path,git(["rev-parse","HEAD:"+path])]));
  const lineage={product:"AdigunIoT",repository:"HephzibahBehulahHQ/AdigunIoT",authorization:"owner-requested-public-search-chrome-install-2026-12-30",scope:"public-homepage-search-and-chrome-pwa",ownerInstruction:"finish all",baseCommit,sourceHead,sourceFiles:publicMetadataSourceFiles};
  const changedPaths=[...new Set([...publicMetadataSourceFiles,...publicMetadataEvidencePaths])].sort();
  const record={schemaVersion:1,kind:"adiuniot-public-metadata-source-2026-12-30",...lineage,sourceBlobs,changedPaths,canonicalReleaseGatePassed:false,liveAccountTested:false,twoUserPrivacyTested:false,pendingCanonicalGates:[...requiredGates].sort(),allOriginalRequiredCIStillRequired:true};
  write("docs/public-metadata-source-authorization.json",JSON.stringify(record));for(const path of publicMetadataEvidencePaths.slice(1))write(path,"scope evidence\n");
  git(["add","-A"]);git(["-c","user.name=Metadata fixture","-c","user.email=metadata-fixture@example.invalid","commit","-qm","bind public metadata scope"]);
  const result=inspectPublicMetadataSource(root,record,{lineage});assert.equal(result.scopedPublicMetadataAllowed,true);assert.equal(result.canonicalReleaseGatePassed,false);assert.equal(result.liveAccountTested,false);assert.equal(result.pendingCanonicalGates.length,13);
  write("index.html","changed after review\n");git(["add","index.html"]);git(["-c","user.name=Metadata fixture","-c","user.email=metadata-fixture@example.invalid","commit","-qm","tamper"]);assert.equal(inspectPublicMetadataSource(root,record,{lineage}).scopedPublicMetadataAllowed,false);
 }finally{rmSync(root,{recursive:true,force:true});}
});

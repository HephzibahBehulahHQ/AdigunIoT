import test from 'node:test';
import assert from 'node:assert/strict';
import {createIoTAccount,createLoginState,markerKey} from '../portfolio-account-client.mjs';

function store(values = new Map()) {
  return {values,getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
}
const owner='55555555-5555-4555-8555-555555555555';
const ticket='ab'.repeat(12)+'.'+'cd'.repeat(32);
const answer = () => Response.json({step:'signed-in',userId:owner,remainingMs:10000,expiresAt:20000,serverNow:10000});
test('a duplicated tab has no session after offline logout and reload',async()=>{
  const storage=store(),shared=store(),state=createLoginState(storage,shared);
  state.remember(ticket);
  const duplicate=store(new Map(storage.values));
  const other=createLoginState(duplicate,shared);
  assert.equal(other.current().ticket,ticket);
  assert.ok(!shared.getItem(markerKey).includes(ticket));
  const client=createIoTAccount({state,fetcher:async()=>{throw Error('offline')}});
  const pending=client.signOut();
  assert.equal(state.current(),null);
  assert.equal(other.current(),null);
  assert.equal((await pending).remoteConfirmed,false);
  assert.equal(createLoginState(duplicate,shared).current(),null);
});
test('late response on the previous tab cannot replace a fresh login',async()=>{
  const shared=store();
  const old=createLoginState(store(),shared),next=createLoginState(store(),shared);
  old.remember(ticket);
  let release;
  const client=createIoTAccount({state:old,fetcher:()=>new Promise(resolve=>{release=resolve})});
  const pending=client.status();
  next.remember(ticket);
  const expected=shared.getItem(markerKey);
  release(answer());
  await assert.rejects(pending,/account-changed/);
  assert.equal(next.current().id,expected);
  old.clear(true);
  assert.equal(shared.getItem(markerKey),expected);
});
test('storage quota allows fresh in-memory use only and cannot restore a retired ticket',async()=>{
  const storage=store(),shared=store(),state=createLoginState(storage,shared);
  state.remember(ticket);
  shared.setItem=()=>{throw Error('quota')};
  state.remember(ticket);
  const client=createIoTAccount({state,fetcher:async()=>answer()});
  assert.equal((await client.status()).userId,owner);
  assert.equal(createLoginState(storage,shared).current(),null);
});
test('verification completing after logout cannot adopt its ticket',async()=>{
  const shared=store(),state=createLoginState(store(),shared);
  let release;
  const client=createIoTAccount({state,fetcher:async(url,options)=>{
    if(JSON.parse(options.body).step==='begin')return Response.json({step:'verify',ticketUpdates:{challenge:ticket}});
    return new Promise(resolve=>{release=resolve});
  }});
  await client.begin('sign-in','fixture@example.test','synthetic password');
  const pending=client.verify('123456');
  state.clear(true);
  release(Response.json({...await answer().json(),ticketUpdates:{challenge:null,session:ticket}}));
  await assert.rejects(pending,/account-changed/);
  assert.equal(state.current(),null);
});
test('closing or replacing a verification form rejects a delayed login without restoring the session',async()=>{
  const storage=store(),shared=store(),state=createLoginState(storage,shared);
  let open=true,finish;
  const client=createIoTAccount({state,formActive:()=>open,fetcher:async(url,request)=>{
    if(JSON.parse(request.body).step==='begin')
      return Response.json({step:'verify',ticketUpdates:{challenge:ticket}});
    return new Promise(resolve=>{finish=resolve});
  }});
  await client.begin('sign-in','fixture@example.test','synthetic only');
  const pending=client.verify('123456');
  open=false;
  finish(Response.json({step:'signed-in',userId:owner,remainingMs:10000,expiresAt:20000,serverNow:10000,ticketUpdates:{challenge:null,session:ticket}}));
  await assert.rejects(pending,/account-changed/);
  assert.equal(state.current(),null);
  assert.equal(shared.getItem(markerKey),null);
});
test('pending email verification survives reopening and reload without retaining credentials or sending twice',async()=>{
  for(const mode of ['register','sign-in','reset-password']){
    const storage=store(),shared=store();
    let sends=0;
    const fetcher=async(url,request)=>{
      const body=JSON.parse(request.body);
      if(body.step==='begin'){
        sends++;
        return Response.json({step:'verify',ticketUpdates:{challenge:ticket}});
      }
      assert.equal(body.step,'verify');
      assert.equal(body.tickets.challenge,ticket);
      const base=mode==='sign-in'?await answer().json():{step:mode==='register'?'registered':'password-reset'};
      return Response.json({...base,ticketUpdates:{challenge:null,...(mode==='sign-in'?{session:ticket}:{})}});
    };
    const state=createLoginState(storage,shared);
    await createIoTAccount({state,fetcher}).begin(mode,'private@example.test','private passphrase');
    assert.equal(createIoTAccount({state,fetcher}).pendingMode(),mode);
    assert.doesNotMatch(JSON.stringify([...storage.values]),/private|example|passphrase/);
    const reloaded=createLoginState(storage,shared);
    const client=createIoTAccount({state:reloaded,fetcher});
    assert.equal(client.pendingMode(),mode);
    await client.verify('123456');
    assert.equal(Boolean(reloaded.current()),mode==='sign-in');
    assert.equal(createLoginState(storage,shared).resume(),null);
    assert.equal(sends,1);
  }
});
test('Back invalidates the pending challenge even for an older form in the same page',async()=>{
  const storage=store(),shared=store(),state=createLoginState(storage,shared);
  const old=createIoTAccount({state,fetcher:async()=>Response.json({step:'verify',ticketUpdates:{challenge:ticket}})});
  await old.begin('register','fixture@example.test','fixture password');
  createIoTAccount({state}).cancelChallenge();
  await assert.rejects(old.verify('123456'),/invalid-email-code/);
  assert.equal(createLoginState(storage,shared).resume(),null);
});

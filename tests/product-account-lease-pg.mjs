// Run only against a fresh, in-memory PostgreSQL instance. No network or provider data.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {productServerEnvironment} from '../supabase/functions/adiguniot-accounts/provider-adapter.mjs';
const {PGlite}=await import(process.env.PGLITE_MODULE || '@electric-sql/pglite');
const db=new PGlite();
const proof='a'.repeat(72);
const ids=['1','2'].map(n=>n.repeat(8)+'-1111-4111-8111-'+n.repeat(12));
const sessions=['a','b'].map(n=>n.repeat(8)+'-1111-4111-8111-'+n.repeat(12));
const claims=i=>({sub:ids[i],session_id:sessions[i],exp:Math.floor(Date.now()/1000)+1800});
async function setClaims(value){
  await db.query("select set_config('request.jwt.claims',$1,false)",[JSON.stringify(value)]);
}
try{
  await db.exec(`
    create role anon; create role authenticated;
    create schema auth; create schema adiguniot_private;
    create function auth.jwt() returns jsonb language sql as $$ select current_setting('request.jwt.claims')::jsonb $$;
    create function auth.uid() returns uuid language sql as $$ select (auth.jwt()->>'sub')::uuid $$;
    create table auth.users(id uuid primary key,email_confirmed_at timestamptz,is_anonymous boolean);
    create table auth.sessions(id uuid primary key,user_id uuid,not_after timestamptz);
    create table adiguniot_private.product_accounts(user_id uuid primary key);
    create table adiguniot_private.verified_sessions(session_id uuid primary key references auth.sessions(id) on delete cascade,
      user_id uuid references adiguniot_private.product_accounts(user_id) on delete cascade,expires_at timestamptz);
    create function adiguniot_private.worker_is_authorized(text) returns boolean language sql as $$select $1=repeat('a',72)$$;
  `);
  await db.exec(await readFile(new URL('../supabase/migrations/DRAFT_adiguniot_login_leases.sql',import.meta.url),'utf8'));
  await db.exec(await readFile(new URL('../supabase/migrations/DRAFT_adiguniot_private_exercises.sql',import.meta.url),'utf8'));
  for(let i=0;i<2;i++){
    await db.query('insert into auth.users values($1,now(),false)',[ids[i]]);
    await db.query("insert into auth.sessions values($1,$2,now()+interval '10 minutes')",[sessions[i],ids[i]]);
    await db.query('insert into adiguniot_private.product_accounts values($1)',[ids[i]]);
    await db.query("insert into adiguniot_private.verified_sessions values($1,$2,now()+interval '2 hours')",[sessions[i],ids[i]]);
  }
  async function rpc(role,sql,args){
    await db.exec('set role '+role);
    try{return (await db.query('select '+sql+' as result',args)).rows[0].result;}
    finally{await db.exec('reset role');}
  }
  const issue='public.adiguniot_issue_login($1)';
  const read='public.adiguniot_read_login($1,$2)';
  const revoke='public.adiguniot_revoke_login($1,$2)';
  const adapter=productServerEnvironment({providerURL:'https://fqcbfnktdvqojyezxeis.supabase.co',publicKey:'fixture',accountSecret:'c'.repeat(72),workerProof:proof,
    fetcher:async(url,init)=>{
      const body=JSON.parse(init.body);
      const op=url.split('/').pop();
      assert.equal(init.redirect,'error');
      assert.equal(body.worker_proof,proof);
      if(op==='adiguniot_issue_login'){
        assert.equal(init.headers.Authorization,'Bearer synthetic');
        return Response.json(await rpc('authenticated',issue,[body.worker_proof]));
      }
      assert.equal(init.headers.Authorization,undefined);
      assert.ok(['adiguniot_read_login','adiguniot_revoke_login'].includes(op));
      return Response.json(await rpc('anon',op==='adiguniot_read_login'?read:revoke,[body.worker_proof,body.lease_id]));
    }});
  await setClaims(claims(0));
  await assert.rejects(rpc('anon',issue,[proof]),/permission denied/);
  await assert.rejects(rpc('authenticated','count(*) from adiguniot_private.login_leases',[]),/permission denied/);
  assert.equal(await rpc('authenticated',issue,['wrong']),null);
  for(const invalid of [{is_anonymous:true},{session_id:sessions[1]},{exp:1},{exp:null}]){
    await setClaims({...claims(0),...invalid});
    assert.equal(await adapter.LOGINS.issue('synthetic'),null);
  }
  const leases=[];
  for(let i=0;i<2;i++){
    await setClaims(claims(i));
    const lease=await adapter.LOGINS.issue('synthetic');
    assert.equal(lease.userId,ids[i]);
    assert.ok(lease.expiresAt-lease.serverNow<=600000);
    assert.equal(await adapter.LOGINS.issue('synthetic'),null);
    leases.push(lease.loginId);
  }
  await setClaims({});
  assert.equal(await rpc('anon',read,['wrong',leases[0]]),null);
  assert.equal(await rpc('anon',revoke,['wrong',leases[0]]),false);
  assert.equal((await adapter.LOGINS.read(leases[0])).userId,ids[0]);
  const workspace='public.adiguniot_exercise_workspace($1,$2,$3::jsonb)';
  if(process.argv.includes('--exercise-bridge')){
    const {createInterface}=await import('node:readline');
    for await(const line of createInterface({input:process.stdin})){
      const {user,payload}=JSON.parse(line);
      assert.ok(user===0||user===1);
      console.log(JSON.stringify(await rpc('anon',workspace,[proof,leases[user],JSON.stringify(payload)])));
    }
    await db.close();
    process.exit(0);
  }
  const act=(i,operation,fields={})=>rpc('anon',workspace,[proof,leases[i],JSON.stringify({operation,...fields})]);
  for(const role of ['anon','authenticated']){
    for(const table of ['exercise_projects','exercise_profiles']){
      await assert.rejects(rpc(role,'count(*) from adiguniot_private.'+table,[]),/permission denied/);
    }
  }
  await assert.rejects(rpc('authenticated',workspace,[proof,leases[0],'{"operation":"list"}']),/permission denied/);
  assert.equal(await rpc('anon',workspace,['wrong',leases[0],'{"operation":"list"}']),null);
  const checkpoint={desk:'ohms-law-desk',exercise:0,choice:1,trace:JSON.stringify({voltage:6,target:20,resistors:[150,300,600]})};
  const item={name:'A private exercise',checkpoint};
  assert.deepEqual(await act(0,'create',{...item,userId:ids[1]}),{error:'invalid-request'});
  assert.deepEqual(await act(0,'create',{...item,checkpoint:{...checkpoint,extra:true}}),{error:'invalid-request'});
  assert.deepEqual(await act(0,'create',{...item,checkpoint:{...checkpoint,trace:'x'.repeat(8500)}}),{error:'invalid-request'});
  const created=await act(0,'create',item);
  assert.equal(created.revision,1);
  assert.equal((await act(0,'list')).projects.length,1);
  assert.deepEqual(await act(1,'list'),{projects:[]});
  for(const op of ['read','update','delete']){
    assert.deepEqual(await act(1,op,{...item,...created}),{error:'missing-or-changed'});
  }
  assert.deepEqual(await act(0,'read',{id:created.id}),{...item,...created});
  const updated=await act(0,'update',{...created,...item,name:'Renamed'});
  assert.equal(updated.revision,2);
  assert.deepEqual(await act(0,'update',{...created,...item}),{error:'missing-or-changed'});
  assert.deepEqual(await act(0,'delete',created),{error:'missing-or-changed'});
  assert.deepEqual(await act(0,'delete',updated),{deleted:created.id});
  assert.deepEqual(await act(0,'list'),{projects:[]});
  assert.deepEqual(await act(0,'save-profile',{name:'Account A',revision:0}),{revision:1});
  assert.deepEqual(await act(1,'read-profile'),{profile:null});
  assert.deepEqual(await act(0,'save-profile',{name:'Updated A',revision:1}),{revision:2});
  assert.deepEqual(await act(0,'read-profile'),{profile:{name:'Updated A',revision:2}});
  assert.deepEqual(await act(0,'save-profile',{name:'Stale',revision:1}),{error:'missing-or-changed'});
  assert.equal(await adapter.LOGINS.revoke(leases[0]),true);
  assert.equal(await act(0,'read-profile'),null);
  assert.equal(await act(0,'create',item),null);
  assert.deepEqual(await act(1,'list'),{projects:[]});
  assert.equal(await adapter.LOGINS.read(leases[0]),null);
  assert.equal((await adapter.LOGINS.read(leases[1])).userId,ids[1]);
  await db.query('update auth.users set is_anonymous=true where id=$1',[ids[1]]);
  assert.equal(await adapter.LOGINS.read(leases[1]),null);
  await db.query('update auth.users set is_anonymous=false where id=$1',[ids[1]]);
  await db.query('delete from auth.sessions where id=$1',[sessions[1]]);
  assert.equal(await adapter.LOGINS.read(leases[1]),null);
  assert.equal(await act(1,'list'),null);
  console.log('PASS private exercise CRUD, cross-account refusal, profile isolation, stale revisions and provider removal');
  console.log('PASS IoT provider adapter, lease limits, denied roles, login isolation, revocation and provider removal');
}finally{await db.close();}

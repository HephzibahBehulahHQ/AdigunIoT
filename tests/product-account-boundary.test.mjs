import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
const root=new URL('../',import.meta.url),read=p=>readFile(new URL(p,root),'utf8');
test('backend namespace and provider are independently IoT owned; only public browser files are activated',async()=>{
 const paths=['supabase/functions/adiguniot-accounts/account-core.mjs','supabase/functions/adiguniot-accounts/edge-transport.mjs','supabase/functions/adiguniot-accounts/provider-adapter.mjs','supabase/functions/adiguniot-accounts/index.ts','supabase/migrations/DRAFT_adiguniot_product_accounts.sql'];
 for(const path of paths){const s=await read(path);assert.doesNotMatch(s,/adigunoscilloscope|vnckoocsookbaqalybje|adigungamesbank|adiguniot_preview/);}
 const entry=await read(paths[3]);assert.match(entry,/ADIGUNIOT_ACCOUNT_SECRET/);assert.match(entry,/ADIGUNIOT_ACCOUNT_RPC_PROOF/);assert.match(entry,/SUPABASE_ANON_KEY/);
 for(const path of ['index.html','portfolio-shell.mjs']) assert.doesNotMatch(await read(path),/ADIGUNIOT_ACCOUNT_(?:SECRET|RPC_PROOF)|ticketUpdates/);
 assert.match(await read('portfolio-account-client.mjs'),/fqcbfnktdvqojyezxeis\.supabase\.co\/functions\/v1\/adiguniot-accounts/);
 const workflow=await read('.github/workflows/phase-0-browser.yml');assert.doesNotMatch(workflow,/cp[^\n]*supabase|cp[^\n]*tests\//);
 const config=await read('supabase/config.toml');assert.deepEqual([...config.matchAll(/\[functions\.([^\]]+)\]/g)].map(x=>x[1]),['adiguniot-accounts']);assert.match(config,/verify_jwt = false/);assert.match(config,/entrypoint = \"\.\/functions\/adiguniot-accounts\/index\.ts\"/);
 const sourceCI=await read('.github/workflows/account-source.yml');assert.match(sourceCI,/setup-deno@22d081ff2d3a40755e97629de92e3bcbfa7cf2ed/);assert.match(sourceCI,/deno-version: v2\.9\.9/);assert.match(sourceCI,/deno check supabase\/functions\/adiguniot-accounts\/index\.ts/);assert.doesNotMatch(sourceCI,/secrets\.|supabase deploy|db push/);
});
test('migration has only seven IoT RPCs; no global auth mutation, direct table grant or renewable lease',async()=>{
 const sql=await read('supabase/migrations/DRAFT_adiguniot_product_accounts.sql');
 const publicNames=[...sql.matchAll(/create function public\.([a-z_]+)\(/g)].map(x=>x[1]).sort();
 assert.deepEqual(publicNames,['account_rate_limit','activate_product_account','check_product_password','guest_trial_status','has_verified_product_session','reset_product_password','verify_product_session'].map(x=>'adiguniot_'+x).sort());
 assert.doesNotMatch(sql,/(?:alter|insert into|update|delete from)\s+auth\./i);
 assert.match(sql,/expires_ms bigint generated always as \(started_ms \+ 240000\) stored/);
 assert.match(sql,/values\(installation_key,current_ms\) on conflict do nothing/);
 assert.doesNotMatch(sql,/update\s+adiguniot_private\.guest_trials|delete from\s+adiguniot_private\.guest_trials/i);
 for(const table of ['product_accounts','verified_sessions','account_worker_key','guest_trials','account_rate_buckets'])assert.match(sql,new RegExp('alter table adiguniot_private\\.'+table+' enable row level security'));
 assert.doesNotMatch(sql,/grant (?:all|select|insert|update|delete)\b/i);
 assert.equal([...sql.matchAll(/(?:create(?: or replace)? function)[\s\S]*?as \$\$/g)].filter(m=>!/set search_path = ''/.test(m[0])).length,0);
 const fixture=await read('supabase/tests/adiguniot_account_isolation.sql');assert.match(fixture,/set local role anon/);assert.match(fixture,/rollback;/);assert.match(fixture,/Expired first entry was renewed/);
});

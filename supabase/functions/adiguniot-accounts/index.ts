// Product-owned service. Private exercises require explicit activation.
import core from './account-core.mjs';
import {createEdgeAccountHandler, PROVIDER_ORIGIN} from './edge-transport.mjs';
import {productServerEnvironment} from './provider-adapter.mjs';
const env=productServerEnvironment({providerURL:Deno.env.get('SUPABASE_URL'),publicKey:Deno.env.get('SUPABASE_ANON_KEY'),
  privateExercises:Deno.env.get('ADIGUNIOT_PRIVATE_EXERCISES')==='true',
  accountSecret:Deno.env.get('ADIGUNIOT_ACCOUNT_SECRET'),workerProof:Deno.env.get('ADIGUNIOT_ACCOUNT_RPC_PROOF')});
const handle = createEdgeAccountHandler({core,env});
Deno.serve(req => {
  const incoming = new URL(req.url);
  const canonical = new URL(PROVIDER_ORIGIN);
  canonical.pathname = incoming.pathname === '/' ? '/functions/v1/adiguniot-accounts' : incoming.pathname;
  canonical.search = incoming.search;
  return handle(new Request(canonical, req));
});

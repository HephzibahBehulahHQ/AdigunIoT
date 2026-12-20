// Server-only adapter; no credential is returned in a browser response.
const PROVIDER = 'https://fqcbfnktdvqojyezxeis.supabase.co';
const ALLOWED = new Set(['adiguniot_guest_trial_status','adiguniot_account_rate_limit','adiguniot_issue_login','adiguniot_read_login','adiguniot_revoke_login','adiguniot_exercise_workspace']);
export function productServerEnvironment({providerURL, publicKey, accountSecret, workerProof, privateExercises=false, fetcher=fetch}) {
  if (providerURL !== PROVIDER || typeof publicKey !== 'string' || !publicKey ||
    !/^[a-f0-9]{72}$/.test(accountSecret || '') || !/^[a-f0-9]{72}$/.test(workerProof || ''))
    throw Error('PRODUCT_ACCOUNT_SERVER_CONFIGURATION_REQUIRED');
  async function rpc(name, data, token) {
    if (!ALLOWED.has(name)) throw Error('PRODUCT_ACCOUNT_RPC_NOT_ALLOWED');
    const response=await fetcher(PROVIDER+'/rest/v1/rpc/'+name,{method:'POST',headers:{...(token?{Authorization:'Bearer '+token}:{}),apikey:publicKey,'Content-Type':'application/json','Content-Profile':'public'},
      body:JSON.stringify({...data,worker_proof:workerProof}),redirect:'error',signal:AbortSignal.timeout(10000)});
    if(!response.ok)throw Error('PRODUCT_ACCOUNT_PROVIDER_UNAVAILABLE');
    return response.json();
  }
  return {SUPABASE_URL:PROVIDER,SUPABASE_PUBLISHABLE_KEY:publicKey,ACCOUNT_SECRET:accountSecret,ACCOUNT_RPC_PROOF:workerProof,
    ACCOUNT_LIMITER:{async limit({key}){return {success:(await rpc('adiguniot_account_rate_limit',{bucket_name:key}))===true};}},
    PRIVATE_EXERCISES:privateExercises===true
      ? (id,payload)=>rpc('adiguniot_exercise_workspace',{lease_id:id,payload})
      : null,
    LOGINS:{
      issue:token=>rpc('adiguniot_issue_login',{},token),
      read:id=>rpc('adiguniot_read_login',{lease_id:id}),
      revoke:id=>rpc('adiguniot_revoke_login',{lease_id:id})
    },
    GUEST_TRIALS:{read:key=>rpc('adiguniot_guest_trial_status',{installation_key:key,allow_start:false}),
      claim:key=>rpc('adiguniot_guest_trial_status',{installation_key:key,allow_start:true})}};
}

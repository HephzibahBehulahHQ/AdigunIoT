const endpoint = 'https://fqcbfnktdvqojyezxeis.supabase.co/functions/v1/adiguniot-accounts';
const pendingKey='adiguniot.account.pending.v1';
const sessionKey = 'adiguniot.account.session.v2';
export const markerKey = 'adiguniot.account.active.v2';
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const sealed = /^[0-9a-f]{24}\.(?:[0-9a-f]{2}){17,1024}$/;
const modes = new Set(['sign-in', 'register', 'reset-password']);

// Keep only a non-credential generation in shared storage. An opaque ticket
// belongs to this tab, and only the server can confirm its current owner.
export function createLoginState(storage, shared) {
  let active = null;
  let generation = 0;
  try {
    storage ??= globalThis.sessionStorage;
    shared ??= globalThis.localStorage;
    storage?.removeItem('adiguniot.account.session.v1');
    const saved = JSON.parse(storage?.getItem(sessionKey) ?? 'null');
    if (uuid.test(saved?.id) && sealed.test(saved?.ticket) && shared?.getItem(markerKey) === saved.id)
      active = {id:saved.id, ticket:saved.ticket, persistent:true};
  } catch { /* No automatic restore when storage is denied. */ }

  // A sealed challenge can resume this tab's verification, never grant access by itself.
  let pending=null;
  try {
    const saved=JSON.parse(storage?.getItem(pendingKey)??'null');
    if(!active && modes.has(saved?.mode) && sealed.test(saved.ticket) &&
       Number.isSafeInteger(saved.until) && saved.until>Date.now() && saved.until<=Date.now()+600000)
      pending=saved;
    else storage?.removeItem(pendingKey);
  } catch { /* Missing or blocked session storage leaves no resumable challenge. */ }
  function setChallenge(value){
    pending=value;
    try {
      if(value) storage?.setItem(pendingKey,JSON.stringify(value));
      else storage?.removeItem(pendingKey);
    } catch { /* Keep it in memory only. */ }
  }
  function resume(){
    if(pending && pending.until<=Date.now())setChallenge(null);
    return pending;
  }
  function clear(notify = false) {
    setChallenge(null);
    const old = active;
    active = null;
    generation++;
    try { storage?.removeItem(sessionKey); } catch { /* In-memory access is already gone. */ }
    if (notify && old) {
      try {
        if (shared?.getItem(markerKey) === old.id) shared.removeItem(markerKey);
      } catch { /* The shell also broadcasts sign-out independently. */ }
    }
    return old?.ticket;
  }
  function current() {
    if (active?.persistent) {
      try { if (shared.getItem(markerKey) !== active.id) clear(); }
      catch { clear(); }
    }
    return active;
  }
  function remember(ticket) {
    clear(true);
    active = {id:crypto.randomUUID(),ticket,persistent:false};
    try {
      shared?.setItem(markerKey,active.id);
      if (shared?.getItem(markerKey) !== active.id) return;
      storage?.setItem(sessionKey,JSON.stringify({id:active.id,ticket}));
      active.persistent = Boolean(storage);
    } catch { /* A verified fresh login can continue in this document. */ }
  }
  return {current,clear,remember,resume,setChallenge,get generation(){return generation;}};
}

export function createIoTAccount({fetcher = fetch, storage, state = createLoginState(storage), formActive = () => true} = {}) {
  let challenge = state.resume();
  let pending = false;
  let challengeGeneration = state.generation;

  async function request(body, tickets, expected) {
    if (pending) throw new Error('account-busy');
    pending = true;
    const generation = state.generation;
    try {
      const response = await fetcher(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        credentials: 'omit',
        redirect: 'error',
        cache: 'no-store',
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({...body, tickets}),
      });
      const result = await response.json();
      state.current();
      if (generation !== state.generation) throw new Error('account-changed');
      if (body.step==='verify' && state.resume()!==challenge) throw new Error('account-changed');
      if ((body.step === 'begin' || body.step === 'verify') && !formActive()) throw new Error('account-changed');
      if (!response.ok) {
        const code = typeof result?.error === 'string' && /^[a-z-]{1,60}$/.test(result.error)
          ? result.error : 'account-unavailable';
        const error=new Error(code);
        if(response.status===429 && code==='wait-and-retry' &&
           Number.isSafeInteger(result.retryAfterSeconds) && result.retryAfterSeconds>0)
          error.retryAfterSeconds=result.retryAfterSeconds;
        throw error;
      }
      if (!expected.includes(result?.step)) throw new Error('account-unavailable');
      const updates = result.ticketUpdates ?? {};
      for (const kind of ['challenge', 'session']) {
        if (Object.hasOwn(updates, kind) && updates[kind] !== null &&
            (typeof updates[kind] !== 'string' || !sealed.test(updates[kind]))) {
          throw new Error('account-unavailable');
        }
      }
      if ((result.step === 'verify' && !updates.challenge) ||
          (body.step === 'verify' && updates.challenge !== null) ||
          (body.step === 'verify' && result.step === 'signed-in' && !updates.session) ||
          (result.step === 'signed-out' && updates.session !== null) ||
          (result.step === 'signed-in' && (!uuid.test(result.userId) ||
            ![result.expiresAt,result.serverNow,result.remainingMs].every(Number.isSafeInteger) ||
            result.remainingMs <= 0 || result.remainingMs > 28800000 ||
            result.expiresAt - result.serverNow !== result.remainingMs)) ||
          (updates.session && (body.step !== 'verify' || result.step !== 'signed-in'))) {
        throw new Error('account-unavailable');
      }
      if(body.step==='workspace'){
        if(Object.keys(updates).length)throw new Error('account-changed');
        return {step:'workspace',data:result.data};
      }
      if(body.step==='begin'){
        challenge={mode:body.mode,ticket:updates.challenge,until:Date.now()+600000};
        state.setChallenge(challenge);
      }else if(body.step==='verify'){
        challenge=null;
        state.setChallenge(null);
      }
      if (updates.session) state.remember(updates.session);
      if (body.step === 'guest' && result.step === 'guest' && tickets.session) state.clear(true);
      if (body.step === 'guest' && body.allowStart === true && result.step === 'guest') return {step: result.step, remainingMs: result.remainingMs};
      return result.step === 'signed-in'
        ? {step: result.step, userId: result.userId, expiresAt: result.expiresAt, remainingMs:result.remainingMs}
        : {step: result.step};
    } finally {
      pending = false;
    }
  }

  return {
    startTrial(installationId) {
      const session = state.current()?.ticket;
      return request({step: 'guest', allowStart: true, installationId}, session ? {session} : {}, ['guest', 'signed-in']);
    },
    hasLocalSession() { return Boolean(state.current()); },
    status() {
      const session = state.current()?.ticket;
      return session
        ? request({step: 'guest', allowStart: false}, {session}, ['guest', 'signed-in'])
        : Promise.resolve({step: 'guest'});
    },
    pendingMode(){ return challenge && state.resume()===challenge ? challenge.mode : null; },
    cancelChallenge(){
      if(challenge && state.resume()===challenge)state.setChallenge(null);
      challenge=null;
    },
    async begin(mode, email, password) {
      if(pending)throw Error('account-busy');
      if (!modes.has(mode)) throw new Error('invalid-request');
      challenge = null;
      state.setChallenge(null);
      challengeGeneration = state.generation;
      return request({step: 'begin', mode, email, password}, {}, ['verify']);
    },
    async verify(code) {
      if (!challenge || state.resume()!==challenge || challengeGeneration !== state.generation) throw new Error('invalid-email-code');
      return request({step: 'verify', code}, {challenge:challenge.ticket}, ['signed-in', 'registered', 'password-reset']);
    },
    currentMarker(){ return state.current()?.id; },
    async workspace(payload, marker) {
      const session=state.current();
      if(!session || marker!==session.id)throw new Error('account-changed');
      const response=await request({step:'workspace',payload},{session:session.ticket},['workspace']);
      if(state.current()?.id!==marker || !response.data || typeof response.data!=='object' ||
          Array.isArray(response.data))throw new Error('account-changed');
      return response.data;
    },
    async signOut() {
      challenge = null;
      const session = state.clear(true);
      try {
        return await request({step: 'sign-out'}, session ? {session} : {}, ['signed-out']);
      } catch {
        return {step:'signed-out', remoteConfirmed:false};
      }
    },
  };
}

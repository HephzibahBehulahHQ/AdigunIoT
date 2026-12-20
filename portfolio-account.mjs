import {attachProjects} from './portfolio-account-projects.mjs?v=5b49f84be9895999';
import {createIoTAccount, createLoginState, markerKey} from './portfolio-account-client.mjs?v=cdf3cb64b8db6963';
import {createIoTAccountPanel} from './portfolio-account-panel.mjs?v=d4afae9de36b6337';

const studio = document.getElementById('studio');
const profile = document.getElementById('account-status');
const locale = document.getElementById('interface-language');
const state = createLoginState();
const accountClient = formActive => createIoTAccount({state, formActive});
// Delayed code verification belongs only to the form that started it.
const forPanel = getPanel => accountClient(() => {
  const panel = getPanel();
  return (accountDialog.open && accountContent.contains(panel)) ||
    (dialog.open && content.contains(panel) && inStudio());
});
let client = accountClient();
let channel;
try { channel = new BroadcastChannel('adiguniot.account.lifecycle.v2'); } catch { /* Storage events remain available. */ }
const accountDialog = document.getElementById('account-availability');
const accountContent = document.getElementById('account-content');
const trialKey = 'adiguniot.trial.installation.v1';
const dialog = document.createElement('dialog');
dialog.id = 'studio-account-access';
dialog.setAttribute('aria-labelledby', 'studio-access-heading');
const title = document.createElement('h2');
title.id = 'studio-access-heading';
const content = document.createElement('div');
const retry = document.createElement('button');
retry.type = 'button';
const back = document.createElement('a');
back.href = '#';
const dot = document.createElement('span');
dot.setAttribute('aria-hidden', 'true');
dot.className = 'account-status-dot';
profile.append(dot);
dialog.append(title, content, retry, back);
document.body.append(dialog);

const words = {
  en: ['Checking studio access…', 'Your four-minute studio trial has ended.', 'Studio access could not be checked.', 'Retry', 'Back to Overview', 'Account · Signed in', 'Account · Signed out', 'Account · Offline'],
  de: ['Studiozugang wird geprüft…', 'Dein vierminütiger Studio-Testzugang ist abgelaufen.', 'Der Studiozugang konnte nicht geprüft werden.', 'Erneut versuchen', 'Zur Übersicht', 'Konto · Angemeldet', 'Konto · Abgemeldet', 'Konto · Offline'],
  yo: ['À ń ṣàyẹ̀wò ìráyè sí studio…', 'Àkókò ìdánwò ìṣẹ́jú mẹ́rin rẹ ti parí.', 'A kò lè ṣàyẹ̀wò ìráyè sí studio.', 'Gbìyànjú lẹ́ẹ̀kan sí i', 'Padà sí àkótán', 'Àkọọ́lẹ̀ · O ti wọlé', 'Àkọọ́lẹ̀ · O ti jáde', 'Àkọọ́lẹ̀ · Kò sí lórí ayélujára'],
  pcm: ['We dey check studio access…', 'Your four-minute studio trial don end.', 'We no fit check studio access.', 'Try again', 'Go back to overview', 'Account · You don sign in', 'Account · You don sign out', 'Account · Offline'],
};
const label = index => (words[locale.value] ?? words.en)[index];
let deadline = 0;
let timer;
let signedIn = false;
let checking = false;
let heading = 0;
let revision = 0;
const inStudio = () => location.hash === '#studio';

function showStatus() {
  dot.classList.toggle('signed-in', signedIn && navigator.onLine);
  profile.title = label(navigator.onLine ? signedIn ? 5 : 6 : 7);
  profile.setAttribute('aria-label', profile.title);
  title.textContent = label(heading);
  retry.textContent = label(3);
  back.textContent = label(4);
}
function getInstallation() {
  let id = localStorage.getItem(trialKey);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(trialKey, id);
  }
  return id;
}
let verifiedOwner=null;
const projects=attachProjects({
 workspace:async(owner,payload)=>{
   if(!owner||verifiedOwner!==owner)throw Error('account-changed');
   try{
     const result=await accountClient().workspace(payload,owner.marker);
     if(verifiedOwner!==owner)throw Error('account-changed');
     return result;
   }catch(error){
     if(error.message==='sign-in-required'&&verifiedOwner===owner)peerLogout(owner.marker);
     throw error;
   }
 },
 locale,
 identity:()=> {
   if(!verifiedOwner)return null;
   if(state.current()?.id!==verifiedOwner.marker||performance.now()>=deadline)return false;
   return verifiedOwner;
 },
 verify:async owner=>{
   const result=await accountClient().status();
   if(owner!==verifiedOwner)return false;
   if(result.userId!==owner.uid){
     peerLogout(owner.marker);
     return false;
   }
   return true;
 },
});
function resetNative() {
  verifiedOwner=null;
  projects.reset();
  for(const id of ['native-tool','lesson-tool']){
    const frame=document.getElementById(id);
    if(frame?.hasAttribute('src')){
      const url=frame.src;
      frame.removeAttribute('src');
      frame.src=url;
    }
  }
}
function afterVerification(result){
  if(result?.step==='signed-in'&&!result.keep)resetNative();
}
function retireWorkspace() {
  revision++;
  checking = false;
  clearTimeout(timer);
  signedIn = false;
  deadline = 0;
  client = accountClient();
  studio.inert = true;
  resetNative();
  content.replaceChildren();
  showStatus();
}
function localLogout() {
  const id = activeMarker;
  activeMarker = null;
  retireWorkspace();
  if (id) channel?.postMessage({type:'logout',id});
}
let activeMarker = state.current()?.id;
function peerLogout(id) {
  if (!id || id !== activeMarker) return;
  activeMarker = null;
  state.clear();
  retireWorkspace();
  accountDialog.close();
  accountContent.replaceChildren();
  if (inStudio()) lock(1,true);
}
channel?.addEventListener('message',({data}) => {
  if (data?.type === 'logout') peerLogout(data.id);
});
addEventListener('storage',event => {
  if (event.key === null) peerLogout(activeMarker);
  else if (event.key === markerKey && event.oldValue !== event.newValue) peerLogout(event.oldValue);
});
function lock(index, showAccount = false) {
  document.getElementById("iot-projects")?.close();
  heading = index;
  retry.hidden = index !== 2;
  showStatus();
  if (!dialog.open) dialog.showModal();
  studio.inert = true;
  if (showAccount && !content.childElementCount) {
    const panel = createIoTAccountPanel({account:forPanel(() => panel.panel), locale:locale.value, onLocalLogout:localLogout, guestOptions:projects.guest, onSessionChange: result=>{afterVerification(result);void refresh()}});
    content.append(panel.panel);
    void panel.start();
  }
}
async function refresh() {
  if (!inStudio()) {
    document.getElementById("iot-projects")?.close();
    revision++;
    clearTimeout(timer);
    checking = false;
    studio.inert = false;
    dialog.close();
    content.replaceChildren();
    return;
  }
  if (checking) return;
  checking = true;
  const requestId = ++revision;
  clearTimeout(timer);
  lock(0);
  const started = performance.now();
  try {
    const installationId = navigator.locks
      ? await navigator.locks.request(trialKey, getInstallation)
      : getInstallation();
    const result = await client.startTrial(installationId);
    if (requestId !== revision) return;
    if (activeMarker && result.step !== 'signed-in') {
      activeMarker = null;
      retireWorkspace();
      lock(1,true);
      return;
    }
    signedIn = result.step === 'signed-in';
    activeMarker = state.current()?.id;
    const max = signedIn ? 28800000 : 240000;
    if (!Number.isFinite(result.remainingMs) || result.remainingMs < 0 || result.remainingMs > max) {
      throw new Error('Invalid account status');
    }
    const remaining = result.remainingMs - (performance.now() - started);
    if (remaining > 0) {
      deadline = performance.now() + remaining;
      if(signedIn && activeMarker){
        if(verifiedOwner?.marker!==activeMarker)verifiedOwner=Object.freeze({uid:result.userId,marker:activeMarker});
      }else verifiedOwner=null;
      content.replaceChildren();
      studio.inert = false;
      dialog.close();
      showStatus();
      timer = setTimeout(refresh, remaining);
    } else if (result.remainingMs > 0) {
      timer = setTimeout(refresh, result.remainingMs);
    } else lock(1, true);
  } catch {
    if (requestId === revision) {
      signedIn = false;
      lock(2, true);
    }
  } finally { if (requestId === revision) checking = false; }
}

dialog.addEventListener('cancel', event => event.preventDefault());
for (const type of ['keydown', 'keyup']) dialog.addEventListener(type, event => event.stopPropagation());
retry.onclick = refresh;
locale.addEventListener('change', showStatus);
addEventListener('online', showStatus);
addEventListener('offline', showStatus);

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && inStudio() && !dialog.open && performance.now() >= deadline) void refresh();
});
showStatus();
if (location.origin === 'https://adiguniot.hephzibahbehulah.com') {
  addEventListener('hashchange', refresh);
  addEventListener('pagehide', () => {
    document.getElementById('iot-projects')?.close();
    if (activeMarker) {
      studio.inert = true;
      studio.style.visibility = 'hidden';
      accountDialog.close();
    }
  });
  addEventListener('pageshow', async event => {
    if (!event.persisted) return;
    if (activeMarker && state.current()?.id !== activeMarker) peerLogout(activeMarker);
    if (inStudio()) await refresh();
    studio.style.removeProperty('visibility');
  });
  profile.addEventListener('click', () => {
    const panel = createIoTAccountPanel({
      locale: locale.value,
      account: forPanel(() => panel.panel),
      onLocalLogout: localLogout,
      close: () => accountDialog.close(),
      openProjects: inStudio()&&projects.available&&verifiedOwner ? ()=>{
        accountDialog.close();
        projects.open();
      }:undefined,
      guestOptions:projects.guest,
      onSessionChange: async result => {
        afterVerification(result);
        activeMarker = state.current()?.id;
        if (result?.remoteConfirmed === false && inStudio()) {
          accountDialog.close();
          lock(1);
          content.replaceChildren(panel.panel);
          return;
        }
        if (inStudio()) {
          accountDialog.close();
          await refresh();
        } else {
          signedIn = (await accountClient().status().catch(() => ({}))).step === 'signed-in';
          showStatus();
        }
      },
    });
    accountDialog.querySelector('h2').textContent = panel.title;
    const closeControl = accountDialog.querySelector('[data-close]');
    closeControl.textContent = panel.closeLabel;
    closeControl.setAttribute('aria-label', panel.closeLabel);
    accountContent.replaceChildren(panel.panel);
    accountDialog.showModal();
    void panel.start();
  });
  document.querySelector('#account-availability [data-close]').onclick = () => accountDialog.close();
  if (inStudio()) void refresh();
  else void accountClient().status().then(result => {
    if (!inStudio()) { signedIn = result.step === 'signed-in'; showStatus(); }
  }).catch(() => {});
} else {
  profile.addEventListener('click', () => {
    accountContent.textContent = 'Online account access is available on the live site.';
    accountDialog.showModal();
  });
  document.querySelector('#account-availability [data-close]').onclick = () => accountDialog.close();
}

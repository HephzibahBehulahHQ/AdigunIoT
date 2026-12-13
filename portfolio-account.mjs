import {createIoTAccount} from './portfolio-account-client.mjs?v=c1846650a119c7b5';
import {createIoTAccountPanel} from './portfolio-account-panel.mjs?v=855e659c388dd5de';

const studio = document.getElementById('studio');
const profile = document.getElementById('account-status');
const locale = document.getElementById('interface-language');
const client = createIoTAccount();
const accountDialog = document.getElementById('account-availability');
const accountContent = document.getElementById('account-content');
const settings = profile.closest('details');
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
function lock(index, showAccount = false) {
  heading = index;
  retry.hidden = index !== 2;
  showStatus();
  if (!dialog.open) dialog.showModal();
  studio.inert = true;
  if (showAccount && !content.childElementCount) {
    const panel = createIoTAccountPanel({locale: locale.value, onSessionChange: refresh});
    content.append(panel.panel);
    void panel.start();
  }
}
async function refresh() {
  if (!inStudio()) {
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
    signedIn = result.step === 'signed-in';
    const max = signedIn ? 28800000 : 240000;
    if (!Number.isFinite(result.remainingMs) || result.remainingMs < 0 || result.remainingMs > max) {
      throw new Error('Invalid account status');
    }
    const remaining = result.remainingMs - (performance.now() - started);
    if (remaining > 0) {
      deadline = performance.now() + remaining;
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
  profile.addEventListener('click', () => {
    settings.open = false;
    const panel = createIoTAccountPanel({
      locale: locale.value,
      close: () => accountDialog.close(),
      onSessionChange: async () => {
        if (inStudio()) {
          accountDialog.close();
          await refresh();
        } else {
          signedIn = (await createIoTAccount().status().catch(() => ({}))).step === 'signed-in';
          showStatus();
        }
      },
    });
    accountContent.replaceChildren(panel.panel);
    accountDialog.showModal();
    void panel.start();
  });
  document.querySelector('#account-availability [data-close]').onclick = () => accountDialog.close();
  if (inStudio()) void refresh();
  else void createIoTAccount().status().then(result => {
    if (!inStudio()) { signedIn = result.step === 'signed-in'; showStatus(); }
  }).catch(() => {});
} else {
  profile.addEventListener('click', () => {
    settings.open = false;
    accountContent.textContent = 'Online account access is available on the live site.';
    accountDialog.showModal();
  });
  document.querySelector('#account-availability [data-close]').onclick = () => accountDialog.close();
}

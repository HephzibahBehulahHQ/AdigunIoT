import {createIoTAccount} from './portfolio-account-client.mjs?v=cdf3cb64b8db6963';

const translations = {
  en: {
    title: 'Account', signIn: 'Sign in', register: 'Create account', reset: 'Reset password',
    localOnly: 'Signed out here. Server sign-out could not be confirmed.',
    signOut: 'Sign out', guest: 'Continue without an account', email: 'Email address',
    password: 'Password', newPassword: 'New password (at least 12 characters)',
    code: 'Email verification code', verify: 'Verify code', back: 'Back',
    checking: 'Checking your account…', sent: 'Enter the verification code from your email.',
    signedIn: 'You’re signed in.', signedOut: 'You’re signed out.',
    registered: 'Account created. You can now sign in.', resetDone: 'Password reset. Sign in with your new password.',
    credentials: 'Check your email address and password.', invalidCode: 'The code is incorrect or expired.',
    retry: 'Too many attempts. Wait a moment and try again.', unavailable: 'Account service is unavailable. Try again.',
  },
  de: {
    title: 'Konto', signIn: 'Anmelden', register: 'Konto erstellen', reset: 'Passwort zurücksetzen',
    localOnly: 'Hier abgemeldet. Die Abmeldung auf dem Server konnte nicht bestätigt werden.',
    signOut: 'Abmelden', guest: 'Ohne Konto fortfahren', email: 'E-Mail-Adresse',
    password: 'Passwort', newPassword: 'Neues Passwort (mindestens 12 Zeichen)',
    code: 'Bestätigungscode aus der E-Mail', verify: 'Code bestätigen', back: 'Zurück',
    checking: 'Konto wird überprüft…', sent: 'Gib den Bestätigungscode aus deiner E-Mail ein.',
    signedIn: 'Du bist angemeldet.', signedOut: 'Du bist abgemeldet.',
    registered: 'Konto erstellt. Du kannst dich jetzt anmelden.', resetDone: 'Passwort geändert. Melde dich mit deinem neuen Passwort an.',
    credentials: 'Überprüfe deine E-Mail-Adresse und dein Passwort.', invalidCode: 'Der Code ist falsch oder abgelaufen.',
    retry: 'Zu viele Versuche. Warte kurz und versuche es erneut.', unavailable: 'Der Kontodienst ist nicht verfügbar. Versuche es erneut.',
  },
  yo: {
    title: 'Àkọọ́lẹ̀', signIn: 'Wọlé', register: 'Ṣẹ̀dá àkọọ́lẹ̀', reset: 'Tún ọ̀rọ̀ aṣínà ṣe',
    localOnly: 'O ti jáde níbí. A kò lè fìdí jíjáde lórí ẹ̀rọ ìpèsè múlẹ̀.',
    signOut: 'Jáde', guest: 'Tẹ̀síwájú láìsí àkọọ́lẹ̀', email: 'Àdírẹ́sì ímeèlì',
    password: 'Ọ̀rọ̀ aṣínà', newPassword: 'Ọ̀rọ̀ aṣínà tuntun (ó kéré tán àmì 12)',
    code: 'Kóòdù ìmúdájú ímeèlì', verify: 'Jẹ́rìí kóòdù', back: 'Padà',
    checking: 'A ń yẹ àkọọ́lẹ̀ rẹ wò…', sent: 'Tẹ kóòdù ìmúdájú tó wà nínú ímeèlì rẹ.',
    signedIn: 'O ti wọlé.', signedOut: 'O ti jáde.',
    registered: 'A ti ṣẹ̀dá àkọọ́lẹ̀ rẹ. O lè wọlé báyìí.', resetDone: 'A ti tún ọ̀rọ̀ aṣínà rẹ ṣe. Wọlé pẹ̀lú ọ̀rọ̀ aṣínà tuntun.',
    credentials: 'Ṣàyẹ̀wò àdírẹ́sì ímeèlì àti ọ̀rọ̀ aṣínà rẹ.', invalidCode: 'Kóòdù náà kò tọ́ tàbí ó ti parí.',
    retry: 'O ti gbìyànjú jù. Dúró díẹ̀ kí o sì tún gbìyànjú.', unavailable: 'Iṣẹ́ àkọọ́lẹ̀ kò ṣiṣẹ́ báyìí. Tún gbìyànjú.',
  },
  pcm: {
    title: 'Account', signIn: 'Sign in', register: 'Open account', reset: 'Change forgotten password',
    localOnly: 'You don sign out here. We no fit confirm say server don sign you out.',
    signOut: 'Sign out', guest: 'Continue without account', email: 'Email address',
    password: 'Password', newPassword: 'New password (use at least 12 characters)',
    code: 'Code from your email', verify: 'Check code', back: 'Go back',
    checking: 'We dey check your account…', sent: 'Enter the code wey we send to your email.',
    signedIn: 'You don sign in.', signedOut: 'You don sign out.',
    registered: 'Your account don ready. You fit sign in now.', resetDone: 'Your password don change. Use the new one sign in.',
    credentials: 'Check your email address and password.', invalidCode: 'The code no correct or e don expire.',
    retry: 'You don try too many times. Wait small, then try again.', unavailable: 'Account service no dey available. Try again.',
  },
};

const profiles={
 en:['Profile','Display name','Save name','Profile saved.','Profile editing is unavailable.','The profile changed. Go back and reopen Profile.','My projects'],
 de:['Profil','Anzeigename','Namen speichern','Profil gespeichert.','Profilbearbeitung ist nicht verfügbar.','Das Profil wurde geändert. Gehe zurück und öffne das Profil erneut.','Meine Projekte'],
 yo:['Àkọọ́lẹ̀ mi','Orúkọ ìfihàn','Fi orúkọ pamọ́','A fi àkọsílẹ̀ pamọ́.','A kò lè ṣàtúnṣe àkọọ́lẹ̀ báyìí.','Àkọọ́lẹ̀ ti yí padà. Padà kí o tún ṣí i.','Àwọn iṣẹ́ mi'],
 pcm:['Profile','Display name','Save name','Profile don save.','You no fit edit profile now.','Profile don change. Go back and open am again.','My projects'],
};
const diagnostics={
 en:[n=>'Try again in '+n+' s.','The verification email could not be sent. Please try again.','Verification expired. Go back and request a new email code.'],
 de:[n=>'In '+n+' s erneut versuchen.','Die Bestätigungsmail konnte nicht gesendet werden. Bitte erneut versuchen.','Bestätigung abgelaufen. Gehe zurück und fordere einen neuen Code an.'],
 yo:[n=>'Gbìyànjú lẹ́ẹ̀kan sí i lẹ́yìn '+n+' s.','A kò lè fi ímeèlì ìmúdájú ránṣẹ́. Jọ̀wọ́ gbìyànjú lẹ́ẹ̀kan sí i.','Àkókò ìmúdájú ti parí. Padà kí o béèrè fún kóòdù tuntun.'],
 pcm:[n=>'Try again after '+n+' s.','We no fit send di verification email. Try again.','Di verification don expire. Go back and ask for new code.'],
};
for (const [locale, text] of Object.entries({en:'Forgot password?',de:'Passwort vergessen?',yo:'Ṣé o gbàgbé ọ̀rọ̀ aṣínà?',pcm:'You forget password?'})) translations[locale].forgot = text;
for (const [locale, text] of Object.entries({en:'Close',de:'Schließen',yo:'Pa á dé',pcm:'Close'})) translations[locale].close = text;
const labels = {'sign-in': 'signIn', register: 'register', 'reset-password': 'reset'};
const errors = {
  'invalid-email-or-password': 'credentials',
  'invalid-product-credentials': 'credentials',
  'invalid-email-code': 'invalidCode',
  'invalid-or-expired-email-code': 'invalidCode',
  'wait-and-retry': 'retry',
};

export function createIoTAccountPanel({
  locale = 'en', account = createIoTAccount(), close, openProjects, guestOptions, onSessionChange = () => {}, onLocalLogout = () => {},
} = {}) {
  const messages=diagnostics[locale]??diagnostics.en;
  const names=profiles[locale]??profiles.en;
  const words = translations[locale] ?? translations.en;
  const [show,hide]=({
    en:['Show password','Hide password'],de:['Passwort anzeigen','Passwort verbergen'],
    yo:['Fi ọ̀rọ̀ aṣínà hàn','Fi ọ̀rọ̀ aṣínà pamọ́'],pcm:['Show password','Hide password'],
  })[locale]??['Show password','Hide password'];
  const panel = document.createElement('section');
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  const content = document.createElement('div');
  panel.append(status, content);

  function button(label, action, type = 'button') {
    const control = document.createElement('button');
    control.type = type;
    control.textContent = label;
    if (action) control.addEventListener('click', action);
    return control;
  }

  function field(form, label, options) {
    const row = document.createElement('label');
    row.className = 'property';
    const caption = document.createElement('span');
    caption.textContent = label;
    const input = Object.assign(document.createElement('input'), {required: true}, options);
    row.append(caption, input);
    form.append(row);
    return input;
  }

  async function run(container, action, onSuccess, onFailure) {
    if (panel.getAttribute('aria-busy') === 'true') return;
    panel.setAttribute('aria-busy', 'true');
    const previousFocus = document.activeElement;
    const controls = [...container.querySelectorAll('button, input')];
    controls.forEach(control => { control.disabled = true; });
    status.textContent = words.checking;
    try {
      onSuccess(await action());
    } catch (error) {
      onFailure?.();
      status.textContent = error.retryAfterSeconds?messages[0](error.retryAfterSeconds):
        error.message==='email-code-unavailable'?messages[1]:
        (error.message==='email-code-request-required'||(error.message==='invalid-email-code'&&!account.pendingMode?.()))?messages[2]:
        error.message==='private-storage-unavailable'?names[4]:
        error.message==='missing-or-changed'?names[5]:words[errors[error.message]] ?? words.unavailable;
    } finally {
      panel.removeAttribute('aria-busy');
      controls.forEach(control => { control.disabled = false; });
      if (controls.includes(previousFocus) && content.contains(previousFocus)) previousFocus.focus();
    }
  }

  function guest(message, focus = false) {
    credentials('sign-in', focus);
    status.textContent = message;
  }

  function profile(marker){
    const call=async payload=>{
      const result=await account.workspace(payload,marker);
      if(!panel.isConnected||account.currentMarker()!==marker)throw Error('account-changed');
      return result;
    };
    run(content,()=>call({operation:'read-profile'}),data=>{
      if(!Object.hasOwn(data,'profile'))throw Error('invalid-response');
      let revision=data.profile?.revision??0;
      const form=document.createElement('form');
      const display=field(form,names[1],{type:'text',maxLength:80,autocomplete:'nickname'});
      display.value=data.profile?.name??'';
      form.append(button(names[2],null,'submit'),button(words.back,()=>member()));
      form.addEventListener('submit',event=>{
        event.preventDefault();
        const value=display.value.trim();
        if(!value){display.value='';display.reportValidity();return}
        run(form,()=>call({operation:'save-profile',name:value,revision}),saved=>{
          if(saved.revision!==revision+1)throw Error('invalid-response');
          revision=saved.revision;
          display.value=value;
          status.textContent=names[3];
        });
      });
      content.replaceChildren(form);
      status.textContent=names[0];
      display.focus();
    });
  }

  function member(confirmed=true) {
    status.textContent = words.signedIn;
    const signOut = button(words.signOut, () => {
      run(content, () => {
        const pending = account.signOut();
        onLocalLogout();
        return pending;
      }, result => {
        guest(result.remoteConfirmed === false ? words.localOnly : words.signedOut, true);
        onSessionChange(result);
      });
    });
    const marker=account.currentMarker?.();
    content.replaceChildren();
    if(confirmed && marker){
      content.append(button(names[0],()=>profile(marker)));
      if(openProjects)content.append(button(names[6],openProjects));
    }
    content.append(signOut);
    signOut.focus();
  }

  function credentials(mode, focus = true) {
    status.textContent = '';
    const form = document.createElement('form');
    const email = field(form, words.email, {type: 'email', autocomplete: 'email', maxLength: 254});
    const password = field(form, mode === 'sign-in' ? words.password : words.newPassword, {
      type: 'password', autocomplete: mode === 'sign-in' ? 'current-password' : 'new-password',
      minLength: 12, maxLength: 256,
    });
    const toggle=button(show,()=>{
      const visible=password.type==='password';
      password.type=visible?'text':'password';
      toggle.textContent=visible?hide:show;
    });
    form.append(toggle);
    const keep = mode === "sign-in" ? guestOptions?.(form) : null;
    form.append(button(words[labels[mode]], null, 'submit'));
    if (mode === 'sign-in') {
      form.append(button(words.register, () => credentials('register')),
        button(words.forgot, () => credentials('reset-password')));
      if (close) form.append(button(words.guest, close));
    } else form.append(button(words.back, () => guest('', true)));
    form.addEventListener('submit', event => {
      event.preventDefault();
      run(form, () => account.begin(mode, email.value, password.value), () => verification(keep));
    });
    content.replaceChildren(form);
    if (focus) email.focus();
  }

  function verification(keep, resumed = false) {
    status.textContent = words.sent;
    const form = document.createElement('form');
    const code = field(form, words.code, {
      type: 'text', inputMode: 'numeric', autocomplete: 'one-time-code', pattern: '[0-9]{6,10}', maxLength: 10,
    });
    if(resumed && account.pendingMode()==='sign-in')keep=guestOptions?.(form);
    form.append(button(words.verify, null, 'submit'), button(words.back, () => {
      account.cancelChallenge();
      guest('', true);
    }));
    form.addEventListener('submit', event => {
      event.preventDefault();
      run(form, () => account.verify(code.value), ({step}) => {
        if (step === 'signed-in') { member(); onSessionChange({step,keep:keep?.() === true}); }
        else guest(step === 'registered' ? words.registered : words.resetDone, true);
      });
    });
    content.replaceChildren(form);
    code.focus();
  }

  return {
    title: 'AdigunIoT · ' + words.title,
    closeLabel: words.close,
    panel,
    start: () => run(content, () => account.status(), ({step}) => {
      if (step === 'signed-in') member();
      else if(account.pendingMode?.())verification(null,true);
      else guest('', true);
    }, () => {
      // A transport failure cannot confirm membership. Keep the local exit reachable.
      if(account.hasLocalSession?.())member(false);
      else guest('', true);
    }),
  };
}

// Standalone presentation over the existing public lesson, catalogue and original gated Studio.
const $=id=>document.getElementById(id);
const originalMain=$('content');
const words={
 en:['Open Studio','Experiment','Film and scenes','Search experiences','Pause film','Play film','Settings and credits','Close','Language','Scene','Electronics bench','Actual native Studio recording','Change theme','Real licensed electronics-bench footage. The second film records this product’s native circuit activity. No physical device connection is claimed.','Account'],
 de:['Studio öffnen','Experiment','Film und Szenen','Erlebnisse suchen','Film pausieren','Film abspielen','Einstellungen und Quellen','Schließen','Sprache','Szene','Elektronikwerkbank','Echte Aufnahme des nativen Studios','Farbschema wechseln','Echte lizenzierte Aufnahmen einer Elektronikwerkbank. Der zweite Film zeigt die native Schaltungsaktivität dieses Produkts. Keine Verbindung zu physischen Geräten wird behauptet.','Konto'],
 yo:['Ṣí Studio','Ìdánwò','Fíìmù àti àwọn ìran','Wá àwọn ìrírí','Dá fíìmù dúró','Bẹ̀rẹ̀ fíìmù','Ètò àti àwọn orísun','Pa','Èdè','Ìran','Tábìlì iṣẹ́ ẹ̀rọ iná','Fídíò Studio gidi','Yí àwọ̀ ojú ìwé padà','Fídíò tábìlì ẹ̀rọ iná tí a ní àṣẹ láti lò. Fíìmù kejì fi iṣẹ́ circuit inú ọjà yìí hàn. A kò so ẹ̀rọ gidi pọ̀.','Àkọọ́lẹ̀'],
 pcm:['Open Studio','Try experiment','Film and scenes','Find activities','Pause film','Play film','Settings and credits','Close','Language','Scene','Electronics workbench','Real native Studio recording','Change page colour','Real electronics workbench film we get licence to use. Di second film show this product own circuit activity. E no connect physical device.','Account']
};
const paths={arrow:'M7 17 17 7M7 7h10v10',study:'M3 12h4l3-7 4 14 3-7h4',film:'M4 3h16v18H4zM4 8h16M8 3v5M16 3v5',search:'M20 20l-5-5M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14',pause:'M8 5v14M16 5v14',play:'m8 4 12 8-12 8z',settings:'M4 6h16M4 12h16M4 18h16M9 3v6M15 9v6M9 15v6',close:'m6 6 12 12M18 6 6 18',account:'M5 21v-2a7 7 0 0 1 14 0v2M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10'};
const svg=name=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
const create=(tag,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;return e;};
const view=create('section');view.id='iot-cinema';view.setAttribute('aria-label','AdigunIoT');
const video=create('video');video.muted=true;video.loop=true;video.playsInline=true;video.preload='metadata';video.setAttribute('aria-hidden','true');view.append(video);
const top=create('div','cinema-top');const logo=create('a','cinema-logo');logo.href='https://hephzibahbehulah.com/';logo.setAttribute('aria-label','HEPHZIBAH BEHULAH');const image=create('img');image.src='./assets/brand/hephzibah-behulah-official.jpg';image.alt='HEPHZIBAH BEHULAH';logo.append(image);top.append(logo);
const brands=document.querySelector('header .brands').cloneNode(true);brands.className='cinema-brands';for(const a of brands.querySelectorAll('a')){a.target='_blank';a.rel='noopener';}top.append(brands);
const controls=[];
function button(name,labelIndex,handler){const b=create('button','cinema-icon');b.type='button';b.innerHTML=svg(name);b.dataset.cinemaLabel=labelIndex;b.addEventListener('click',handler);controls.push(b);return b;}
function entry(cls){const a=create('a','cinema-icon '+cls);a.href='#studio';a.dataset.cinemaLabel='0';a.innerHTML=svg('arrow');controls.push(a);return a;}
top.append(entry('cinema-entry-top'));view.append(top);
const center=create('div','cinema-center'),heading=create('h1');heading.id='iot-cinema-title';heading.tabIndex=-1;heading.textContent='AdigunIoT';center.append(heading,entry('cinema-entry'));view.append(center);
const panel=create('dialog');panel.id='iot-cinema-panel';panel.setAttribute('aria-labelledby','iot-cinema-panel-title');const panelHead=create('div','cinema-panel-head'),panelTitle=create('h2');panelTitle.id='iot-cinema-panel-title';panelHead.append(panelTitle,button('close',7,()=>panel.close()));panel.append(panelHead);originalMain.before(panel);panel.append(originalMain);
const settings=create('dialog');settings.id='iot-cinema-settings';const settingsHead=create('div','cinema-panel-head'),settingsTitle=create('h2');settingsHead.append(settingsTitle,button('close',7,()=>settings.close()));settings.append(settingsHead);
const languageLabel=create('label'),language=$('interface-language').cloneNode(true);language.id='iot-cinema-language';languageLabel.htmlFor=language.id;settings.append(languageLabel,language);
const sceneLabel=create('label'),scene=create('select');scene.id='iot-cinema-scene';sceneLabel.htmlFor=scene.id;for(const value of ['bench','native']){const o=create('option');o.value=value;scene.append(o);}settings.append(sceneLabel,scene);
const theme=create('button');theme.type='button';theme.dataset.themeProxy='';theme.addEventListener('click',()=>$('theme').click());settings.append(theme);
const credits=create('p','cinema-credits');settings.append(credits);const source=create('a');source.href='./assets/cinema/components-7314028-provenance.json';source.target='_blank';source.rel='noopener';source.textContent='Pexels · kaboompics · 7314028';settings.append(source);const licence=create('a');licence.href='./assets/cinema/Pexels-license.txt';licence.target='_blank';licence.rel='noopener';licence.textContent='Pexels License';settings.append(licence);document.body.append(settings);
const dock=create('nav','cinema-dock');dock.setAttribute('aria-label','AdigunIoT controls');let trigger=null;
function open(dialog,from){trigger=from;video.pause();dialog.showModal();}
function showContent(key,index,from){panelTitle.textContent=labels()[index];if(location.hash!=='#'+key)location.hash=key;open(panel,from);if(key==='catalog')requestAnimationFrame(()=>$('landing-query').focus());}
dock.append(button('study',1,e=>showContent('lesson',1,e.currentTarget)),button('film',2,e=>showContent('demo',2,e.currentTarget)),button('search',3,e=>showContent('catalog',3,e.currentTarget)));
const pause=button('pause',4,()=>{manualPause=!video.paused;if(manualPause)explicitPlay=false;else explicitPlay=reduced.matches;save('paused',manualPause?'yes':'no');syncMotion();});dock.append(pause,button('settings',6,e=>open(settings,e.currentTarget)),button('account',14,()=>$('account-status').click()));view.append(dock);
const footer=create('nav','cinema-footer');footer.setAttribute('aria-label','Company links');const symbols=['ⓘ','GH','@','⌂','f','𝕏','IG','♪','in'];for(const [i,old]of [...document.querySelectorAll('#official-social-menu nav a')].entries()){const a=old.cloneNode(false);a.textContent=symbols[i]||'↗';a.title=old.textContent;a.setAttribute('aria-label',(symbols[i]||'↗')+' · '+old.textContent);a.target='_blank';a.rel='noopener';footer.append(a);}view.append(footer);document.body.append(view);document.body.classList.add('iot-cinema');
function load(key,fallback){try{return localStorage.getItem('adiguniot.cinema.'+key)??fallback;}catch{return fallback;}}
function save(key,value){try{localStorage.setItem('adiguniot.cinema.'+key,value);}catch{}}
let manualPause=load('paused','no')==='yes',explicitPlay=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
// Retain the live preference object for the lifetime of this entrance, including scene reloads.
Object.defineProperty(view,'motionPreference',{value:reduced});
function labels(){return words[$('interface-language').value]||words.en;}
function updateLabels(){const w=labels();for(const e of controls){let i=Number(e.dataset.cinemaLabel);if(e===pause)i=video.paused?5:4;e.title=w[i];e.setAttribute('aria-label',w[i]);}settingsTitle.textContent=w[6];languageLabel.textContent=w[8];sceneLabel.textContent=w[9];scene.options[0].textContent=w[10];scene.options[1].textContent=w[11];theme.textContent=w[12];credits.textContent=w[13];language.value=$('interface-language').value;pause.innerHTML=svg(video.paused?'play':'pause');}
function mayPlay(){return !document.body.classList.contains('in-studio')&&!panel.open&&!settings.open&&!manualPause&&(!reduced.matches||explicitPlay);}
function syncMotion(){if(mayPlay())video.play().catch(()=>{updateLabels();});else video.pause();updateLabels();}
function changeScene(value){scene.value=value==='native'?'native':'bench';save('scene',scene.value);video.replaceChildren();video.poster=scene.value==='native'?'./assets/demo/iot-studio-first-circuit.jpg':'./assets/cinema/components-7314028.jpg';for(const ext of ['webm','mp4']){const s=create('source');s.src=(scene.value==='native'?'./assets/demo/iot-studio-first-circuit.':'./assets/cinema/components-7314028.')+ext;s.type='video/'+ext;video.append(s);}video.load();syncMotion();}
scene.addEventListener('change',()=>changeScene(scene.value));language.addEventListener('change',()=>{$('interface-language').value=language.value;$('interface-language').dispatchEvent(new Event('change',{bubbles:true}));updateLabels();});$('interface-language').addEventListener('change',updateLabels);
for(const dialog of [panel,settings]){dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dialog.close();}});dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});dialog.addEventListener('close',()=>{if(panel.open||settings.open)return;$('product-demo').pause();if(!document.body.classList.contains('in-studio'))trigger?.focus({preventScroll:true});syncMotion();});}
// Keyboard events inside a real same-origin lesson do not bubble out of its iframe.
// Its own Help/dialog closes first; otherwise Escape dismisses only this public lesson overlay.
const lessonDocuments=new WeakSet();
function connectLessonEscape(){try{const doc=$('lesson-tool').contentDocument;if(!doc?.body||lessonDocuments.has(doc))return;lessonDocuments.add(doc);doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.open&&!doc.querySelector('dialog[open]')){e.preventDefault();e.stopPropagation();panel.close();}},true);}catch{}}
$('lesson-tool').addEventListener('load',connectLessonEscape);connectLessonEscape();
window.addEventListener('hashchange',()=>{if(location.hash==='#studio'){panel.close();settings.close();}syncMotion();});reduced.addEventListener('change',()=>{explicitPlay=false;syncMotion();});video.addEventListener('play',()=>{if(!mayPlay())video.pause();updateLabels();});video.addEventListener('pause',updateLabels);video.addEventListener('loadeddata',syncMotion);
document.querySelector('.skip').addEventListener('click',e=>{if(!document.body.classList.contains('in-studio')){e.preventDefault();heading.focus({preventScroll:true});}});
changeScene(load('scene','bench'));updateLabels();
if(['lesson','explore','catalog','demo'].includes(location.hash.slice(1)))showContent(location.hash.slice(1),location.hash==='#catalog'?3:location.hash==='#demo'?2:1,heading);


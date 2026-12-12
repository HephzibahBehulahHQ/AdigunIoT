const previewInterfaceVersion='571f75266a279f0a';
const $=id=>document.getElementById(id);
const legacy=/^#(?:demo\/|home(?:$|[/?])|collection\/|category\/|slot\/)/;
if(legacy.test(location.hash)){const target=new URL('./docs/preview/AdigunIoT-portfolio-preview.html',location.href);target.search=location.search;target.hash=location.hash;location.replace(target.href);}
else start();
async function start(){
 const entry=$('open-studio'),studio=$('studio'),landing=$('content'),frame=$('native-tool'),picker=$('tool-picker'),info=$('experience-info'),social=$('official-social-menu');
 const wideFooter=matchMedia('(min-width:1350px)');let active=false,scroll=0,catalog=[],selected,loadedKey='',landingLimit=12,pickerLimit=50;
 try{const theme=localStorage.getItem('hb-iot-theme');if(['dark','light'].includes(theme))document.documentElement.dataset.theme=theme;}catch{}
 $('theme').addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;try{localStorage.setItem('hb-iot-theme',theme)}catch{}});
 function height(){document.documentElement.style.setProperty('--studio-height',Math.round(visualViewport?.scale===1?visualViewport.height:innerHeight)+'px')}
 function closePanels(){if(picker.open)picker.close();if(info.open)info.close()}
 function sync(){
  if(legacy.test(location.hash)){const target=new URL('./docs/preview/AdigunIoT-portfolio-preview.html',location.href);target.search=location.search;target.hash=location.hash;location.replace(target.href);return;}
  const next=location.hash==='#studio';if(next&&!active)scroll=scrollY;const changed=active!==next;active=next;closePanels();document.documentElement.classList.toggle('studio-document',active);document.body.classList.toggle('in-studio',active);studio.hidden=!active;landing.hidden=active;entry.href=active?'#':'#studio';entry.querySelector('.studio-entry-label').textContent=active?'Landing':'Open Studio';entry.setAttribute('aria-label',active?'Return to landing page':'Open AdigunIoT Studio');social.open=false;height();
  if(active){window.scrollTo(0,0);$('product-demo')?.pause();if(selected)loadTool(selected);}else if(changed)requestAnimationFrame(()=>window.scrollTo(0,scroll));
 }
 function element(tag,text,className){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(className)el.className=className;return el}
 function matching(query){const q=query.trim().toLowerCase();return catalog.filter(x=>(x.title+' '+x.category+' '+x.collection+' '+x.position).toLowerCase().includes(q))}
 function results(container,query,limit,inPicker){
  const matches=matching(query);container.replaceChildren();for(const record of matches.slice(0,limit)){const button=element('button',undefined,'catalog-item');button.type='button';button.dataset.tool=record.key;const icon=element('span',record.icon);icon.setAttribute('aria-hidden','true');const text=element('div');text.append(element('strong',record.title),element('small',record.category));button.append(icon,text,element('b','→'));container.append(button)}
  if(!matches.length)container.append(element('p','No registered experience matches. Try a broader topic.','truth'));
  if(matches.length>limit){const more=element('button','Show more experiences ↓');more.type='button';more.addEventListener('click',()=>{if(inPicker){pickerLimit+=50;results(container,query,pickerLimit,true)}else{landingLimit+=24;results(container,query,landingLimit,false)}});container.append(more)}
  if(inPicker)$('picker-count').textContent=matches.length+' matching registered experiences. Existing activities only.';
 }
 function loadTool(record,{restart=false}={}){
  selected=record;$('active-tool-title').textContent='AdigunIoT · '+record.title;$('active-tool-category').textContent=record.category;$('active-position').textContent=record.position;frame.title=record.title+' interactive workspace';$('info-description').textContent=record.title+' · '+record.category+' · '+record.position+'. This is the existing native experience, with its own tools and controls.';$('open-native').href=record.url;
  if(loadedKey!==record.key||restart){loadedKey=record.key;$('tool-loading').hidden=false;const target=new URL(record.url,location.href);if(target.pathname.endsWith('/docs/preview/AdigunIoT-portfolio-preview.html'))target.searchParams.set('interface',previewInterfaceVersion);frame.src=target.href;}
 }
 function choose(key){const record=catalog.find(x=>x.key===key);if(!record)return;closePanels();loadTool(record);if(location.hash!=='#studio')location.hash='studio';else frame.focus({preventScroll:true});}
 document.addEventListener('click',event=>{const target=event.target.closest('[data-tool]');if(target)choose(target.dataset.tool)});
 frame.addEventListener('load',()=>{$('tool-loading').hidden=true;try{if(frame.contentWindow.location.origin===location.origin){const doc=frame.contentDocument;const current=frame.contentWindow.location.href;if(!current.includes('/sites/'+selected?.key+'/')&&!current.endsWith('#demo/'+selected?.key))$('active-tool-category').textContent='Native experience navigation';doc.documentElement.setAttribute('data-iot-embedded','true');}}catch{}});
 $('browse-tools').addEventListener('click',()=>{if(!catalog.length)return;picker.showModal();$('studio-query').focus()});
 $('tool-info').addEventListener('click',()=>info.showModal());$('restart-tool').addEventListener('click',()=>{if(selected)loadTool(selected,{restart:true})});
 for(const dialog of [picker,info]){dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()}})}
 $('landing-search').addEventListener('submit',event=>{event.preventDefault();landingLimit=12;results($('landing-results'),$('landing-query').value,landingLimit,false)});$('landing-query').addEventListener('input',()=>{landingLimit=12;results($('landing-results'),$('landing-query').value,landingLimit,false)});$('studio-query').addEventListener('input',()=>{pickerLimit=50;results($('studio-results'),$('studio-query').value,pickerLimit,true)});
 document.querySelector('.skip').addEventListener('click',event=>{if(active){event.preventDefault();frame.focus({preventScroll:true})}});
 document.addEventListener('pointerdown',event=>{if(active&&!wideFooter.matches&&social.open&&!social.contains(event.target))social.open=false});document.addEventListener('keydown',event=>{if(event.key==='Escape'&&active){closePanels();if(!wideFooter.matches)social.open=false}});wideFooter.addEventListener('change',()=>social.open=false);window.addEventListener('hashchange',sync);window.addEventListener('pageshow',sync);window.addEventListener('resize',height);window.visualViewport?.addEventListener('resize',height);sync();
 try{const response=await fetch('./studio-catalog.json?v=3246d8dbe8fc6298');if(!response.ok)throw Error('catalog');catalog=await response.json();if(!Array.isArray(catalog)||!catalog.every(x=>typeof x.key==='string'&&typeof x.title==='string'&&typeof x.url==='string'&&/^(?:\.\/sites\/[a-z0-9-]+\/|\.\/docs\/preview\/AdigunIoT-portfolio-preview\.html#demo\/[a-z0-9-]+)$/.test(x.url)))throw Error('catalog');$('catalog-count').textContent=catalog.length+' registered mini-site experiences. Choose one and use its real controls.';results($('landing-results'),'',landingLimit,false);results($('studio-results'),'',pickerLimit,true);selected=catalog.find(x=>x.key==='ohms-law-desk')||catalog[0];if(active)loadTool(selected)}catch{$('catalog-count').textContent='The experience catalogue could not load. The complete portfolio remains available below.';$('tool-loading').textContent='Catalogue unavailable. Open the complete portfolio using Experiences or the footer.';$('browse-tools').addEventListener('click',()=>location.assign('./docs/preview/AdigunIoT-portfolio-preview.html#home'))}
}

// Product-owned interface adapter. No native model, storage or account simulation.
const interfaceDictionary={
 '⚡ Experiment':'⚡ Experiment','◉ Explore':'◉ Entdecken','⌕ Library':'⌕ Bibliothek','▶ Film':'▶ Film',
 'Small experiments.':'Kleine Experimente.','Big discoveries.':'Große Entdeckungen.',
 'Trace a request. Power a circuit. Calibrate a sensor. Learn how a system works by changing it yourself.':'Verfolge eine Anfrage. Schalte einen Stromkreis ein. Kalibriere einen Sensor. Lerne durch Ausprobieren.',
 'Open the Studio →':'Studio öffnen →','Open Studio':'Studio öffnen','Landing':'Startseite',
 'Interface language':'Oberflächensprache','Common interface controls. Experience prose and films keep their source language.':'Allgemeine Bedienelemente. Fachtexte und Filme behalten ihre Ausgangssprache.',
 '♙ Account availability':'♙ Kontoverfügbarkeit','Account availability':'Kontoverfügbarkeit',
 'This static product has no account or sign-in service. Existing activities and saved work remain on this device. No account is created here.':'Dieses statische Produkt hat keinen Konto- oder Anmeldedienst. Aktivitäten und gespeicherte Arbeiten bleiben auf diesem Gerät. Hier wird kein Konto erstellt.',
 'Account access is unavailable until an authorised product backend is provided.':'Kontozugriff ist erst mit einem autorisierten Produkt-Backend verfügbar.',
 'Contact & social ↗':'Kontakt & Medien ↗','Choose an experience':'Erlebnis auswählen','Experiences':'Erlebnisse',
 'Help':'Hilfe','Menu':'Menü','Close':'Schließen','Resume':'Fortsetzen','Reset':'Zurücksetzen','Reset activity':'Aktivität zurücksetzen',
 'Power circuit':'Stromkreis einschalten','Next test':'Nächster Versuch','Replay tests':'Versuche wiederholen','Back to desk':'Zurück zum Tisch',
 'Target current reached':'Zielstrom erreicht','Choose a resistor':'Widerstand auswählen','Current too high':'Strom zu hoch','Current too low':'Strom zu niedrig',
 'Select a resistance for the circuit.':'Wähle einen Widerstand für den Stromkreis.',
 'Search name or category':'Name oder Kategorie suchen','Search existing mini-sites':'Vorhandene Mini-Websites suchen',
 'Try sensors, circuits, routing, art…':'Sensoren, Stromkreise, Routing, Kunst …','⌕ Search':'⌕ Suchen',
 'A different way to understand.':'Ein neuer Weg zum Verständnis.','Find a tool. Follow your curiosity.':'Finde ein Werkzeug. Folge deiner Neugier.',
 'One experiment, from choice to result.':'Ein Experiment von der Wahl bis zum Ergebnis.',
 'Restart current experience':'Aktuelles Erlebnis neu starten','About current experience':'Über das aktuelle Erlebnis','About this experience':'Über dieses Erlebnis',
 'Close experience catalogue':'Erlebniskatalog schließen','Close experience information':'Information schließen','Close account information':'Kontoinformation schließen',
 'Return to landing page':'Zur Startseite','Open AdigunIoT Studio':'AdigunIoT Studio öffnen','Switch colour theme':'Farbschema wechseln'
};
const interfaceDictionaries={de:interfaceDictionary,
 yo:{
  '⚡ Experiment':'⚡ Ìdánwò','◉ Explore':'◉ Ṣàwárí','⌕ Library':'⌕ Àkójọ','▶ Film':'▶ Fídíò',
  'Small experiments.':'Ìdánwò kékeré.','Big discoveries.':'Àwárí ńlá.',
  'Trace a request. Power a circuit. Calibrate a sensor. Learn how a system works by changing it yourself.':'Tẹ̀lé ìbéèrè. Tan ẹ̀rọ iná. Ṣàyẹ̀wò sensọ. Yí ohun kan padà kí o lè mọ bí ẹ̀rọ ṣe ń ṣiṣẹ́.',
  'Open the Studio →':'Ṣí Studio →','Open Studio':'Ṣí Studio','Landing':'Ojú ìbẹ̀rẹ̀',
  'Interface language':'Èdè ìṣàkóso','Common interface controls. Experience prose and films keep their source language.':'Àwọn ìdarí tí a sábà lò. Àlàyé pàtó àti fídíò wà ní èdè ìpilẹ̀ṣẹ̀ wọn.',
  '♙ Account availability':'♙ Ìpò àkọọ́lẹ̀','Account availability':'Ìpò àkọọ́lẹ̀',
  'This static product has no account or sign-in service. Existing activities and saved work remain on this device. No account is created here.':'Ọjà yìí kò ní iṣẹ́ àkọọ́lẹ̀ tàbí ìwọlé. Àwọn iṣẹ́ àti ohun tí o fi pamọ́ wà lórí ẹ̀rọ yìí. A kò dá àkọọ́lẹ̀ sílẹ̀ níbí.',
  'Account access is unavailable until an authorised product backend is provided.':'Kò sí ààyè ìwọlé sí àkọọ́lẹ̀ títí a ó fi ní iṣẹ́ ẹ̀yìn tí a fọwọ́ sí.',
  'Contact & social ↗':'Kàn sí wa ↗','Choose an experience':'Yan ìrírí kan','Experiences':'Àwọn ìrírí',
  'Help':'Ìrànlọ́wọ́','Menu':'Àkójọ','Close':'Pa á dé','Resume':'Tẹ̀síwájú','Reset':'Bẹ̀rẹ̀ láti ìbẹ̀rẹ̀','Reset activity':'Bẹ̀rẹ̀ iṣẹ́ láti ìbẹ̀rẹ̀',
  'Power circuit':'Tan ẹ̀rọ iná','Next test':'Ìdánwò tó kàn','Replay tests':'Tún àwọn ìdánwò ṣe','Back to desk':'Padà sí tábìlì',
  'Target current reached':'Ìṣàn iná dé àfojúsùn','Choose a resistor':'Yan ohun ìdènà iná','Current too high':'Ìṣàn iná pọ̀ jù','Current too low':'Ìṣàn iná kéré jù',
  'Select a resistance for the circuit.':'Yan ìwọ̀n ìdènà fún ẹ̀rọ iná.',
  'Search name or category':'Wá orúkọ tàbí ẹ̀ka','Search existing mini-sites':'Wá àwọn ojúlé kékeré tó wà',
  'Try sensors, circuits, routing, art…':'Dán sensọ, ẹ̀rọ iná, ìtọ́sọ́nà, iṣẹ́ ọnà wò…','⌕ Search':'⌕ Wá',
  'A different way to understand.':'Ọ̀nà mìíràn láti ní òye.','Find a tool. Follow your curiosity.':'Wá irinṣẹ́. Tẹ̀lé ohun tí o fẹ́ mọ̀.',
  'One experiment, from choice to result.':'Ìdánwò kan, láti yíyan sí àbájáde.',
  'Restart current experience':'Tún ìrírí yìí bẹ̀rẹ̀','About current experience':'Nípa ìrírí yìí','About this experience':'Nípa ìrírí yìí',
  'Close experience catalogue':'Pa àkójọ ìrírí dé','Close experience information':'Pa àlàyé dé','Close account information':'Pa àlàyé àkọọ́lẹ̀ dé',
  'Return to landing page':'Padà sí ojú ìbẹ̀rẹ̀','Open AdigunIoT Studio':'Ṣí AdigunIoT Studio','Switch colour theme':'Yí àwọ̀ ojú-ìwé padà'
 },
 pcm:{
  '⚡ Experiment':'⚡ Try am','◉ Explore':'◉ Find out','⌕ Library':'⌕ Tool list','▶ Film':'▶ Video',
  'Small experiments.':'Small small tests.','Big discoveries.':'Big discovery dem.',
  'Trace a request. Power a circuit. Calibrate a sensor. Learn how a system works by changing it yourself.':'Follow request. Put power for circuit. Check sensor. Change am yourself make you sabi how e work.',
  'Open the Studio →':'Open di Studio →','Open Studio':'Open di Studio','Landing':'Start page',
  'Interface language':'Language for controls','Common interface controls. Experience prose and films keep their source language.':'Common controls get translation. Special explanations and videos still dey their original language.',
  '♙ Account availability':'♙ Account status','Account availability':'Account status',
  'This static product has no account or sign-in service. Existing activities and saved work remain on this device. No account is created here.':'This static product no get account or sign-in service. Activities and work wey you save remain for this device. We no create account here.',
  'Account access is unavailable until an authorised product backend is provided.':'Account access no dey until authorised product backend dey available.',
  'Contact & social ↗':'Contact us ↗','Choose an experience':'Pick one activity','Experiences':'Activities dem',
  'Help':'Help me','Menu':'Menu','Close':'Close am','Resume':'Continue am','Reset':'Start am afresh','Reset activity':'Start di activity afresh',
  'Power circuit':'Power di circuit','Next test':'Next test','Replay tests':'Try di tests again','Back to desk':'Go back to desk',
  'Target current reached':'Current don reach target','Choose a resistor':'Pick one resistor','Current too high':'Current too much','Current too low':'Current too small',
  'Select a resistance for the circuit.':'Pick resistance for di circuit.',
  'Search name or category':'Find di name or category','Search existing mini-sites':'Find mini-sites wey dey here',
  'Try sensors, circuits, routing, art…':'Try sensors, circuits, routing, art…','⌕ Search':'⌕ Find am',
  'A different way to understand.':'Another way to sabi am.','Find a tool. Follow your curiosity.':'Find tool. Follow wetin you wan know.',
  'One experiment, from choice to result.':'One test, from wetin you pick to result.',
  'Restart current experience':'Start this activity again','About current experience':'About this activity','About this experience':'About this activity',
  'Close experience catalogue':'Close di activity list','Close experience information':'Close activity info','Close account information':'Close account info',
  'Return to landing page':'Go back to start page','Open AdigunIoT Studio':'Open AdigunIoT Studio','Switch colour theme':'Change di page colour'
 }
};
Object.assign(interfaceDictionaries.de,{'Start':'Starten','Play':'Abspielen','Pause':'Pausieren','Stop':'Stoppen','Restart':'Neu starten','Next':'Weiter','Previous':'Zurück','Step':'Schritt'});
Object.assign(interfaceDictionaries.yo,{'Start':'Bẹ̀rẹ̀','Play':'Bẹ̀rẹ̀','Pause':'Sinmi','Stop':'Dúró','Restart':'Tún bẹ̀rẹ̀','Next':'Tó kàn','Previous':'Ẹ̀yìn','Step':'Ìgbésẹ̀'});
Object.assign(interfaceDictionaries.pcm,{'Start':'Start am','Play':'Play am','Pause':'Pause am','Stop':'Stop am','Restart':'Start again','Next':'Next one','Previous':'Back','Step':'One step'});
const interfaceLanguages=['en','de','yo','pcm'];
let interfaceLanguage='en';try{const stored=localStorage.getItem('hb-iot-language');if(interfaceLanguages.includes(stored))interfaceLanguage=stored}catch{}
const originalText=new WeakMap(),originalAttributes=new WeakMap();
function translated(value){
 if(interfaceLanguage==='en')return value;
 const dictionary=interfaceDictionaries[interfaceLanguage];if(dictionary[value])return dictionary[value];
 const supply=value.match(/^(\d+) V supply$/);if(supply)return {de:supply[1]+' V Versorgung',yo:'Ìpèsè '+supply[1]+' V',pcm:'Supply na '+supply[1]+' V'}[interfaceLanguage];
 if(/^Target · \d+ mA$/.test(value))return value.replace('Target',{de:'Ziel',yo:'Àfojúsùn',pcm:'Target na'}[interfaceLanguage]);
 if(/^\d+ V across \d+ Ω gives [\d.]+ mA\.$/.test(value)){const words={de:['an','ergibt'],yo:['lórí','fún wa ní'],pcm:['for','give']}[interfaceLanguage];return value.replace('across',words[0]).replace('gives',words[1])}
 return value
}
function translateDocument(doc){
 const walker=doc.createTreeWalker(doc.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement?.closest('script,style,select,option,textarea,code,[contenteditable],.portfolio-copilot')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let node;
 while(node=walker.nextNode()){const current=node.textContent.trim();let base=originalText.get(node);if(!base||current!==base.last){base={source:current,last:current};originalText.set(node,base)}const next=translated(base.source);if(next!==current){node.textContent=node.textContent.replace(current,next);base.last=next;node.parentElement.setAttribute('lang',interfaceLanguage)}}
 for(const el of doc.querySelectorAll('[aria-label],[title],[placeholder]'))for(const attr of ['aria-label','title','placeholder']){if(!el.hasAttribute(attr))continue;let values=originalAttributes.get(el);if(!values){values={};originalAttributes.set(el,values)}const current=el.getAttribute(attr);let base=values[attr];if(!base||current!==base.last)base=values[attr]={source:current,last:current};const next=translated(base.source);if(next!==current){el.setAttribute(attr,next);base.last=next}}
}
const nativeInterfaceCSS=`html[data-iot-theme=light]{color-scheme:light}html[data-iot-theme=light] button,html[data-iot-theme=light] select,html[data-iot-theme=light] input,html[data-iot-theme=light] dialog,html[data-iot-theme=light] .pill{background:#f4f8fc!important;color:#122a3a!important;border-color:#7893a8!important}html[data-iot-theme=light] button[aria-pressed=true]{background:#c9e6d3!important;color:#10271b!important}html[data-iot-theme=light] dialog p,html[data-iot-theme=light] dialog h2,html[data-iot-theme=light] dialog a{color:#122a3a!important}@media(max-height:250px){html[data-iot-lesson] .board{position:absolute;top:10px;left:10px;width:calc(100% - 135px);text-align:left}html[data-iot-lesson] .board h1{font-size:14px}html[data-iot-lesson] .board p{font-size:12px;margin-bottom:4px}html[data-iot-lesson] .choices{grid-template-columns:1fr}html[data-iot-lesson] .choices button{min-height:28px;height:28px;font-size:12px}html[data-iot-lesson] .pill{top:auto;bottom:8px;left:10px;font-size:11px;padding:2px 6px}html[data-iot-lesson] .toolbar{top:8px;right:8px;gap:4px}html[data-iot-lesson] .toolbar button{height:30px;width:30px}html[data-iot-lesson] .actions{right:8px;bottom:8px;gap:4px;flex-direction:column}html[data-iot-lesson] .actions button{height:32px;min-height:32px;font-size:11px}html[data-iot-lesson] #check{max-width:108px;padding:0 6px}}
`;
const watchedDocuments=new WeakSet(),watchedFrames=new WeakSet();
function nativeInterface(frame){if(frame.hasAttribute('sandbox')&&!frame.sandbox.contains('allow-same-origin'))return;try{const source=frame.getAttribute('src');if(source&&new URL(source,frame.ownerDocument.baseURI).origin!==location.origin)return;const doc=frame.contentDocument;if(!doc?.body)return;doc.documentElement.dataset.iotTheme=document.documentElement.dataset.theme;if(frame.id==='lesson-tool')doc.documentElement.dataset.iotLesson='true';if(!doc.getElementById('iot-interface-theme')){const style=doc.createElement('style');style.id='iot-interface-theme';style.textContent=nativeInterfaceCSS;doc.head.append(style)}translateDocument(doc);if(frame.id==='native-tool'&&doc.querySelector('iframe.demo-frame'))frame.contentWindow.postMessage({type:'hb-iot-interface',locale:interfaceLanguage,theme:document.documentElement.dataset.theme||'dark'},location.origin);for(const nested of doc.querySelectorAll('iframe.demo-frame')){if(!watchedFrames.has(nested)){watchedFrames.add(nested);nested.addEventListener('load',()=>nativeInterface(nested))}nativeInterface(nested)}if(!watchedDocuments.has(doc)){watchedDocuments.add(doc);let pending=false;new MutationObserver(()=>{if(pending)return;pending=true;queueMicrotask(()=>{pending=false;nativeInterface(frame)})}).observe(doc.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder']})}}catch{}}
function refreshInterface(){translateDocument(document);for(const frame of document.querySelectorAll('#native-tool,#lesson-tool'))nativeInterface(frame)}
const languageControl=document.getElementById('interface-language');languageControl.value=interfaceLanguage;languageControl.addEventListener('change',()=>{interfaceLanguage=interfaceLanguages.includes(languageControl.value)?languageControl.value:'en';try{localStorage.setItem('hb-iot-language',interfaceLanguage)}catch{}refreshInterface()});
for(const frame of document.querySelectorAll('#native-tool,#lesson-tool'))frame.addEventListener('load',()=>nativeInterface(frame));
new MutationObserver(refreshInterface).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
let rootTranslationPending=false;new MutationObserver(()=>{if(rootTranslationPending)return;rootTranslationPending=true;queueMicrotask(()=>{rootTranslationPending=false;translateDocument(document)})}).observe(document.body,{childList:true,subtree:true,characterData:true});
function selectLandingView(){const key=['explore','catalog','demo'].includes(location.hash.slice(1))?location.hash.slice(1):'lesson';for(const section of document.querySelectorAll('[data-view]'))section.classList.toggle('current-view',section.dataset.view===key);for(const link of document.querySelectorAll('.landing-views a')){if(link.hash==='#'+key)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')}if(key!=='demo')document.getElementById('product-demo').pause();refreshInterface()}
window.addEventListener('hashchange',selectLandingView);selectLandingView();
const settings=document.querySelector('.interface-menu'),account=document.getElementById('account-availability');document.getElementById('account-status').addEventListener('click',()=>{settings.open=false;account.showModal()});account.querySelector('[data-close]').addEventListener('click',()=>account.close());document.addEventListener('keydown',e=>{if(e.key==='Escape'){settings.open=false;document.getElementById('official-social-menu').open=false}});window.addEventListener('hashchange',()=>settings.open=false);refreshInterface();

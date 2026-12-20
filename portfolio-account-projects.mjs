const copy = {
 en:['Projects','Project name','Save on this device…','Download a copy','Open a file','Save in this browser','Saved exercises for this desk','Open','Delete','Close','Saved in this browser.','Saved to file.','Download requested. Check your downloads.','Could not save or open this exercise. Check the file, current desk and browser storage.','Keep my current guest exercise after sign-in','Download guest exercise','Guest work clears at sign-in unless you choose to keep it.','Previous answers on this desk will be replaced. Continue?','Remove this browser copy?','Sign in to save in this browser.'],
 de:['Projekte','Projektname','Auf diesem Gerät speichern…','Kopie herunterladen','Datei öffnen','In diesem Browser speichern','Gespeicherte Übungen für diesen Arbeitsplatz','Öffnen','Löschen','Schließen','Im Browser gespeichert.','Datei gespeichert.','Download angefordert. Prüfe deine Downloads.','Speichern oder Öffnen fehlgeschlagen. Prüfe Datei, Arbeitsplatz und Browserspeicher.','Aktuelle Gastübung beim Anmelden behalten','Gastübung herunterladen','Ohne Auswahl wird die Gastübung beim Anmelden gelöscht.','Aktuelle Antworten ersetzen?','Diese Browserkopie löschen?','Melde dich zum Speichern im Browser an.'],
 yo:['Àwọn iṣẹ́','Orúkọ iṣẹ́','Fi pamọ́ sórí ẹ̀rọ yìí…','Ṣe ìgbàsílẹ̀ ẹ̀dà','Ṣí fáìlì','Fi pamọ́ sínú aṣàwákiri yìí','Àwọn ìdánwò tí a fi pamọ́ níbí','Ṣí','Pa rẹ́','Pa àpótí','A fi pamọ́ sínú aṣàwákiri.','A fi fáìlì pamọ́.','Ṣàyẹ̀wò àwọn ìgbàsílẹ̀ rẹ.','Kò ṣeé fi pamọ́ tàbí ṣí. Ṣàyẹ̀wò fáìlì, ibi iṣẹ́ àti àyè ìpamọ́.','Pa iṣẹ́ àlejò mi mọ́ lẹ́yìn tí mo wọlé','Ṣe ìgbàsílẹ̀ iṣẹ́ àlejò','Iṣẹ́ àlejò yóò parẹ́ nígbà tí o bá wọlé bí o kò bá yàn láti pa á mọ́.','Rọ́pò àwọn ìdáhùn rẹ?','Pa ẹ̀dà inú aṣàwákiri yìí rẹ́?','Wọlé láti fi pamọ́ sínú aṣàwákiri.'],
 pcm:['Projects','Project name','Save for this device…','Download one copy','Open file','Save for this browser','Exercises wey you save for this desk','Open','Delete','Close','E don save for this browser.','File don save.','Check your downloads.','E no fit save or open. Check file, desk and browser space.','Keep my guest exercise after I sign in','Download guest exercise','Guest work go clear when you sign in unless you choose to keep am.','Replace the answers wey dey this desk?','Delete this browser copy?','Sign in to save for this browser.'],
};
const cloudWords={
 en:['Cloud exercises for this desk','Save new cloud copy','Update','Saved to cloud.','Display name','Save name','Profile saved.','This cloud copy changed or was removed. Reopen Projects.','Check your connection and try again.','The cloud limit is 100 exercises.','Please wait before trying again.'],
 de:['Cloud-Übungen für diesen Arbeitsplatz','Neue Cloud-Kopie speichern','Aktualisieren','In der Cloud gespeichert.','Anzeigename','Namen speichern','Profil gespeichert.','Diese Kopie wurde geändert oder gelöscht. Öffne Projekte erneut.','Prüfe die Verbindung und versuche es erneut.','Das Cloud-Limit beträgt 100 Übungen.','Bitte vor dem nächsten Versuch warten.'],
 yo:['Àwọn ìdánwò inú àwọsánmà fún ibi iṣẹ́ yìí','Fi ẹ̀dà tuntun pamọ́ sínú àwọsánmà','Ṣe àfikún','A fi pamọ́ sínú àwọsánmà.','Orúkọ ìfihàn','Fi orúkọ pamọ́','A fi àkọsílẹ̀ pamọ́.','Ẹ̀dà yìí ti yí padà tàbí a ti pa á rẹ́. Tún ṣí Àwọn iṣẹ́.','Ṣàyẹ̀wò ìsopọ̀ rẹ kí o tún gbìyànjú.','Ìdánwò 100 ni ààlà.','Dúró díẹ̀ kí o tó tún gbìyànjú.'],
 pcm:['Cloud exercises for this desk','Save new copy for cloud','Update','E don save for cloud.','Display name','Save name','Profile don save.','This copy don change or dem don delete am. Open Projects again.','Check your connection and try again.','You fit save up to 100 exercises for cloud.','Wait small before you try again.'],
};
const node=(tag,text='')=>Object.assign(document.createElement(tag),{textContent:text});
function button(text,action){
 const el=node('button',text);
 el.type='button';
 el.addEventListener('click',action);
 return el;
}
function encode(name,checkpoint){
 return JSON.stringify({format:'adiguniot.exercise.v1',name,checkpoint});
}
function decode(text,desk){
 const item=JSON.parse(text);
 if(item?.format!=='adiguniot.exercise.v1'||typeof item.name!=='string'||!item.name.trim()||
    item.name.length>96||item.checkpoint?.desk!==desk)throw Error('wrong-exercise');
 return item;
}
function download(name,text){
 const link=node('a');
 link.download=name.replace(/[^\p{L}\p{N} _-]/gu,'_')+'.iot.json';
 link.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));
 link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
export function attachProjects({locale,identity,verify,workspace}){
 const frame=document.getElementById('native-tool');
 const modal=node('dialog');
 modal.id='iot-projects';
 document.body.append(modal);
 const label=i=>(copy[locale.value]??copy.en)[i];
 function desk(){
   try{return frame.contentWindow?.iotDeskCheckpoint}catch{return null}
 }
 const trigger=button('',open);
 trigger.hidden=true;
 trigger.setAttribute('aria-haspopup','dialog');
 document.getElementById('restart-tool').before(trigger);
 function update(){
   modal.close();
   modal.replaceChildren();
   trigger.hidden=!desk();
   trigger.textContent=label(0);
 }
 frame.addEventListener('load',update);
 locale.addEventListener('change',update);
 update();
 function open(){
   const api=desk();
   if(!api)return;
   const owner=identity(), key=api.read().desk;
   if(owner===false)return;
   const prefix=owner&&'adiguniot.projects.v1/'+owner.uid+'/'+key+'/';
   const title=node('h2',label(0));
   title.id='iot-project-title';
   modal.setAttribute('aria-labelledby',title.id);
   const name=node('input'),field=node('label',label(1));
   name.maxLength=96;
   name.value=document.getElementById('active-tool-title').textContent.slice(0,96);
   field.append(name);
   const result=node('p'),list=node('div');
   result.setAttribute('role','status');
   const current=()=>modal.open&&modal.contains(name)&&api===desk()&&owner===identity();
   const check=()=>{if(!current())throw Error('changed')};
   const authorize=async()=>{if(!owner||!(await verify(owner)))throw Error('changed');check()};
   const action=(text,handler)=>button(text,async()=>{
     try{check();result.textContent='';await handler()}
     catch(e){if(current()&&e?.name!=='AbortError')result.textContent=label(13)}
   });
   const capture=()=>{
     if(!name.value.trim()){name.focus();throw Error('missing-name')}
     return encode(name.value.trim(),api.read());
   };
   const restore=text=>{
     check();
     const saved=decode(text,key);
     if(!confirm(label(17)))return;
     check();
     api.restore(saved.checkpoint);
     modal.close();
   };
   const file=action(label(typeof window.showSaveFilePicker==='function'?2:3),async()=>{
     const text=capture();
     if(typeof window.showSaveFilePicker!=='function'){
       download(name.value,text);result.textContent=label(12);return;
     }
     const handle=await window.showSaveFilePicker({suggestedName:name.value.trim().replace(/[^\p{L}\p{N} _-]/gu,'_')+'.iot.json'});
     check();
     const writer=await handle.createWritable();
     try{check();await writer.write(text);check();await writer.close()}
     catch(error){try{await writer.abort?.()}catch{}throw error}
     check();result.textContent=label(11);
   });
   const input=node('input');
   input.type='file';input.accept='.json';input.hidden=true;
   input.onchange=async()=>{
     try{
       const f=input.files[0];if(!f)return;
       if(f.size>32768)throw Error('large');
       restore(await f.text());
     }catch{if(current())result.textContent=label(13)}
     finally{input.value=''}
   };
   const cloud=node('div'), cloudList=node('div');
   const word=i=>(cloudWords[locale.value]??cloudWords.en)[i];
   let pending=false;
   const report=error=>{
     if(!current())return;
     const index={'missing-or-changed':7,'workspace-full':9,'wait-and-retry':10}[error.message]??8;
     result.textContent=word(index);
   };
   function command(text,handler){
     return action(text,async()=>{
       if(pending)return;
       pending=true;
       cloud.setAttribute('aria-busy','true');
       try{await handler()}catch(error){report(error)}
       finally{pending=false;cloud.removeAttribute('aria-busy')}
     });
   }
   async function cloudRows(){
     const data=await workspace(owner,{operation:'list'});
     check();
     if(!Array.isArray(data.projects))throw Error('invalid-response');
     cloudList.replaceChildren(node('h3',word(0)));
     for(const {id,name:title,revision,desk} of data.projects){
       if(desk!==key)continue;
       const row=node('section');
       row.append(node('span',title),command(label(7),async()=>{
         const stored=await workspace(owner,{operation:'read',id});
         check();
         if(stored.id!==id||stored.revision!==revision)throw Error('missing-or-changed');
         restore(encode(stored.name,stored.checkpoint));
       }),command(word(2),async()=>{
         if(confirm(label(17)))await cloudSave({operation:'update',id,revision});
       }),command(label(8),async()=>{
         if(!confirm(label(18)))return;
         const removed=await workspace(owner,{operation:'delete',id,revision});
         check();
         if(removed.deleted!==id)throw Error('invalid-response');
         await cloudRows();
       }));
       cloudList.append(row);
     }
   }
   async function cloudSave(operation){
     const item=JSON.parse(capture());
     const saved=await workspace(owner,{...operation,name:item.name,checkpoint:item.checkpoint});
     check();
     if(!saved.id||saved.revision!==(operation.revision??0)+1||
        (operation.id&&operation.id!==saved.id))throw Error('invalid-response');
     result.textContent=word(3);
     await cloudRows();
   }
   async function loadCloud(){
     // Only authenticated servers with enabled storage can return a profile envelope.
     const data=await workspace(owner,{operation:'read-profile'});
     check();
     if(!Object.hasOwn(data,'profile'))throw Error('invalid-response');
     const profile=node('label',word(4)),display=node('input');
     let revision=data.profile?.revision??0;
     display.maxLength=80;
     display.value=data.profile?.name??'';
     profile.append(display);
     cloud.append(command(word(1),()=>cloudSave({operation:'create'})),cloudList,profile,command(word(5),async()=>{
       if(!display.value.trim()){display.focus();return}
       const saved=await workspace(owner,{operation:'save-profile',name:display.value.trim(),revision});
       check();
       if(saved.revision!==revision+1)throw Error('invalid-response');
       revision=saved.revision;
       result.textContent=word(6);
     }));
     await cloudRows();
   }
   function refresh(){
     check();
     list.replaceChildren(node('h3',label(6)));
     for(const id of Object.keys(localStorage).filter(k=>k.startsWith(prefix)).sort()){
       const item=decode(localStorage.getItem(id),key);
       const row=node('section');
       row.append(node('span',item.name),action(label(7),async()=>{await authorize();restore(localStorage.getItem(id))}),
        action(label(8),async()=>{if(confirm(label(18))){await authorize();localStorage.removeItem(id);refresh()}}));
       list.append(row);
     }
   }
   modal.replaceChildren(button(label(9),()=>modal.close()),title,field,file,input,action(label(4),()=>input.click()),result);
   if(owner){
     result.before(action(label(5),async()=>{
       const data=capture(),id=prefix+encodeURIComponent(name.value.trim());
       await authorize();
       if(localStorage.getItem(id)!==null&&!confirm(label(17)))return;
       check();localStorage.setItem(id,data);refresh();result.textContent=label(10);
     }));
     modal.append(list,cloud);
   }else modal.append(node('p',label(19)));
   modal.showModal();
   name.select();
   if(owner)loadCloud().catch(error=>{if(error.message!=='private-storage-unavailable')report(error)});
   if(owner)authorize().then(refresh).catch(()=>{if(current())result.textContent=label(13)});
 }
 return {
   reset(){modal.close();modal.replaceChildren();trigger.hidden=true},
   guest(form){
     const api=desk();
     if(!api||identity()!==null)return;
     const snapshot=api.read();
     const keep=node('input'),row=node('label');
     keep.type='checkbox';
     row.append(keep,document.createTextNode(label(14)));
     form.append(node('p',label(16)),row,button(label(15),()=>download(snapshot.desk,encode(snapshot.desk,snapshot))));
     return ()=>keep.checked&&desk()===api&&JSON.stringify(api.read())===JSON.stringify(snapshot);
   },
 };
}

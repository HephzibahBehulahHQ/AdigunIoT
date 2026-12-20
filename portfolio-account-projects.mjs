const copy = {
 en:['Projects','Project name','Save on this device…','Download a copy','Open a file','Save in this browser','Saved exercises for this desk','Open','Delete','Close','Saved in this browser.','Saved to file.','Download requested. Check your downloads.','Could not save or open this exercise. Check the file, current desk and browser storage.','Keep my current guest exercise after sign-in','Download guest exercise','Guest work clears at sign-in unless you choose to keep it.','Previous answers on this desk will be replaced. Continue?','Remove this browser copy?','Sign in to save in this browser.'],
 de:['Projekte','Projektname','Auf diesem Gerät speichern…','Kopie herunterladen','Datei öffnen','In diesem Browser speichern','Gespeicherte Übungen für diesen Arbeitsplatz','Öffnen','Löschen','Schließen','Im Browser gespeichert.','Datei gespeichert.','Download angefordert. Prüfe deine Downloads.','Speichern oder Öffnen fehlgeschlagen. Prüfe Datei, Arbeitsplatz und Browserspeicher.','Aktuelle Gastübung beim Anmelden behalten','Gastübung herunterladen','Ohne Auswahl wird die Gastübung beim Anmelden gelöscht.','Aktuelle Antworten ersetzen?','Diese Browserkopie löschen?','Melde dich zum Speichern im Browser an.'],
 yo:['Àwọn iṣẹ́','Orúkọ iṣẹ́','Fi pamọ́ sórí ẹ̀rọ yìí…','Ṣe ìgbàsílẹ̀ ẹ̀dà','Ṣí fáìlì','Fi pamọ́ sínú aṣàwákiri yìí','Àwọn ìdánwò tí a fi pamọ́ níbí','Ṣí','Pa rẹ́','Pa àpótí','A fi pamọ́ sínú aṣàwákiri.','A fi fáìlì pamọ́.','Ṣàyẹ̀wò àwọn ìgbàsílẹ̀ rẹ.','Kò ṣeé fi pamọ́ tàbí ṣí. Ṣàyẹ̀wò fáìlì, ibi iṣẹ́ àti àyè ìpamọ́.','Pa iṣẹ́ àlejò mi mọ́ lẹ́yìn tí mo wọlé','Ṣe ìgbàsílẹ̀ iṣẹ́ àlejò','Iṣẹ́ àlejò yóò parẹ́ nígbà tí o bá wọlé bí o kò bá yàn láti pa á mọ́.','Rọ́pò àwọn ìdáhùn rẹ?','Pa ẹ̀dà inú aṣàwákiri yìí rẹ́?','Wọlé láti fi pamọ́ sínú aṣàwákiri.'],
 pcm:['Projects','Project name','Save for this device…','Download one copy','Open file','Save for this browser','Exercises wey you save for this desk','Open','Delete','Close','E don save for this browser.','File don save.','Check your downloads.','E no fit save or open. Check file, desk and browser space.','Keep my guest exercise after I sign in','Download guest exercise','Guest work go clear when you sign in unless you choose to keep am.','Replace the answers wey dey this desk?','Delete this browser copy?','Sign in to save for this browser.'],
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
export function attachProjects({locale,identity,verify}){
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
     modal.append(list);
   }else modal.append(node('p',label(19)));
   modal.showModal();
   name.select();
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

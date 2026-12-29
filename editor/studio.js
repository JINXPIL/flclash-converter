(()=>{
'use strict';
const builder=!!document.getElementById('outputEditor'), app=builder?'Network Builder':'INCY Tool';
const host=document.getElementById(builder?'outputEditor':'jsonEditor');
const hostText=()=>builder?readOutputText():host.value;
const key=(builder?'builder':'incy')+'.studio.1';
const privateLink=/[?&]sid=/.test(location.search);
// The English source is also the fallback for an unknown language pack.
const words=/* STUDIO_LOCALES */{};
function dateText(time,onlyTime=false){
 const locale=lang()==='zh'?'zh-CN':lang();
 return new Date(time)[onlyTime?'toLocaleTimeString':'toLocaleString'](locale);
}
function lang(){
 const tag=document.documentElement.lang;
 const code=/^zh-(TW|Hant)/i.test(tag)?'zh-TW':tag.split('-')[0];
 return ['ru','es','zh','zh-TW','fa','en'].includes(code)?code:'en';
}
function tr(key){return words[key]?.[['ru','es','zh','zh-TW','fa'].indexOf(lang())]??key}
/* MOBILE_PALETTE */
const bindings=[];
function live(fn){bindings.push(fn);fn()}
function caption(node,key){
 live(()=>{node.title=node.ariaLabel=tr(key)});
 return node;
}
if(!builder){
 const pin=document.getElementById('pinTools'),fold=document.getElementById('foldTools');
 function toolLabels(){
  const pinned=pin.getAttribute('aria-pressed')==='true';
  pin.title=pin.ariaLabel=tr(pinned?'Unpin':'Pin');
  pin.textContent=pinned?'📌':'📌 '+tr('Pin');
  fold.title=fold.ariaLabel=tr('Collapse toolbar');
 }
 live(toolLabels);window.addEventListener('tools-state',toolLabels);
}
const get=(name,def)=>{try{return JSON.parse(localStorage.getItem(key+name))??def}catch{return def}};
const prefs=get('.prefs',{hidden:[],backup:true,auto:false,eco:false});
const make=(parent,tag,text='',cls='')=>{
 const n=document.createElement(tag);n.textContent=text;n.className=cls;parent.append(n);return n;
};
const btn=(parent,text,run,title=text)=>{
 const b=make(parent,'button',text);b.type='button';b.title=title;b.ariaLabel=title;b.onclick=run;return b;
};
const check=(parent,text,value,run)=>{
 const row=make(parent,'label'), c=make(row,'input');c.type='checkbox';c.checked=value;
 row.append(text);c.onchange=()=>run(c.checked);return c;
};
const modal=make(document.body,'dialog'),menu=make(document.body,'dialog');
modal.id='studio';menu.id='studioMenu';
const header=make(modal,'div','','bar'),tabs=make(modal,'div','','bar tabs'),tools=make(modal,'div','','bar studio-tools');
const search=make(modal,'div','','bar wrap'),jump=make(modal,'div','','bar');
search.hidden=jump.hidden=true;
const slot=make(modal,'div');slot.style.display='contents';
const note=make(modal,'div','','notice');note.setAttribute('role','status');
const footer=make(modal,'div','','bar foot'),pos=make(footer,'span'),storage=make(footer,'span');
function report(text='',error=false,detail=''){
 clearTimeout(noticeTimer);
 if(text&&!error)noticeTimer=setTimeout(()=>report(),4000);
 note.textContent=text;note.classList.toggle('error',error);
 if(detail){
  const box=make(note,'details');make(box,'summary',tr('Technical details'));
  make(box,'div',detail).dir='ltr';
 }
}
const launcher=btn(document.getElementById('versionsBtn').parentElement,'',()=>open());
launcher.id='studioBtn';
let noticeTimer;
const label=()=>{launcher.textContent='▤ '+tr('Tabs')+(docs.length?' · '+docs.length:'');launcher.title=launcher.ariaLabel=tr('Document editor')};
let cm,current,docs=[],delay,dirty=false,restored=false;
label();

const scheme=matchMedia('(prefers-color-scheme: light)');
function appearance(){
 document.body.classList.toggle('studioEco',!!prefs.eco);
 if(prefs.auto){
   (builder?choosePalette:setTheme)(themeMemory.choice(scheme.matches),false);
 }
 if(cm){cm.setOption('cursorBlinkRate',prefs.eco?0:530);cm.setOption('viewportMargin',prefs.eco?2:10);
 cm.setOption('maxHighlightLength',prefs.eco?500:10000);cm.setOption('workTime',prefs.eco?20:100)}
}
function settings(){try{localStorage.setItem(key+'.prefs',JSON.stringify(prefs))}catch{failed()}}
// Dim the application only. No wake lock, device brightness change or polling.
const inkIdle=make(document.createElement('div'),'label','','inkIdle');
const idleBox=make(inkIdle,'input');idleBox.type='checkbox';idleBox.checked=!!prefs.inkIdle;
const idleCaption=make(inkIdle,'span');
live(()=>idleCaption.textContent=tr('AMOLED protection'));
document.querySelector(builder?'.builder-presets':'#themesGrid').after(inkIdle);
function dimTime(){return Number(prefs.dimSeconds)||90}
function blackTime(){return Number(prefs.blackSeconds)||180}
// A non-modal top layer preserves editor focus and avoids leaving the app inert.
const shield=make(document.body,'div');
shield.id='inkShield';
shield.hidden=true;
shield.setAttribute('aria-hidden','true');
const topLayer=typeof shield.showPopover==='function';
if(topLayer)shield.popover='manual';
let idleTimer,watching=false,holding=false,consumeClick=false;
function wake(){
 clearTimeout(idleTimer);
 if(!shield.hidden){
  if(topLayer&&shield.matches(':popover-open'))shield.hidePopover();
  shield.hidden=true;
  document.body.append(shield);
  document.documentElement.classList.remove('inkRest');
  shield.classList.remove('blackout');
 }
 if(watching&&!document.hidden)idleTimer=setTimeout(protect,dimTime()*1000);
}
function protect(){
 if(!watching||document.hidden)return;
 if(holding)return wake();
 const dialogs=document.querySelectorAll('dialog[open]');
 (dialogs[dialogs.length-1]||document.body).append(shield);
 shield.hidden=false;
 if(topLayer)shield.showPopover();
 document.documentElement.classList.add('inkRest');
 idleTimer=setTimeout(()=>shield.classList.add('blackout'),(blackTime()-dimTime())*1000);
}
const typeCanCancel=new Set(['pointerdown','touchstart','keydown','mousedown','click']);
function activity(e){
 if(!watching)return;
 if(e.type==='pointerdown'||e.type==='keydown')consumeClick=false;
 if(consumeClick&&['touchstart','mousedown','click'].includes(e.type)){
  if(e.cancelable)e.preventDefault();
  e.stopImmediatePropagation();
  if(e.type==='click')consumeClick=false;
  return;
 }
 if(e.type==='pointerdown')holding=true;
 if(e.type==='pointerup'||e.type==='pointercancel')holding=false;
 if(!shield.hidden){
  if(e.type==='pointerdown')consumeClick=true;
  if(e.type==='pointermove'&&(e.pointerType!=='mouse'||e.buttons))return;
  if(e.type==='scroll'||e.type==='focusin')return;
  if(e.cancelable&&typeCanCancel.has(e.type))e.preventDefault();
  e.stopImmediatePropagation();
 }
 wake();
}
const idleEvents=['pointerdown','pointerup','pointercancel','pointermove','touchstart','mousedown','click','keydown','input','wheel','scroll','focusin','compositionend'];
function monitorIdle(){
 const enabled=!!prefs.inkIdle&&document.documentElement.dataset.skin==='ink';
 if(enabled!==watching){
  watching=enabled;consumeClick=false;
  for(const type of idleEvents){
   if(enabled)window.addEventListener(type,activity,{capture:true,passive:!typeCanCancel.has(type)});
   else window.removeEventListener(type,activity,true);
  }
 }
 holding=false;wake();
}
window.addEventListener('blur',()=>{holding=false});
window.addEventListener('focus',monitorIdle);
window.addEventListener('pageshow',monitorIdle);
idleBox.onchange=()=>{prefs.inkIdle=idleBox.checked;timerSettings();settings();monitorIdle()};
document.addEventListener('visibilitychange',monitorIdle);
window.addEventListener('amoled-change',monitorIdle);
monitorIdle();

scheme.addEventListener('change',appearance);
window.addEventListener('manual-theme',()=>{if(prefs.auto){prefs.auto=false;settings()}});
document.addEventListener('click',e=>{
 if(prefs.auto&&e.target.closest('#btnThemeToggle,[onclick="toggleAppTheme()"],[data-theme].th-btn,[data-palette]')){
   prefs.auto=false;settings();
 }
},true);
appearance();
function failed(){storage.textContent=tr('⚠ Not saved');launcher.title=storage.textContent}
/* VAULT */
const enabled=()=>!privateLink&&prefs.backup&&!locked();
function rawStore(mode,work){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open(key,1);
  req.onupgradeneeded=()=>req.result.createObjectStore('sessions');
  req.onerror=()=>reject(req.error);
  req.onsuccess=()=>{
   const db=req.result,tx=db.transaction('sessions',mode);
   const request=work(tx.objectStore('sessions'));
   tx.oncomplete=()=>{db.close();resolve(request?.result)};
   tx.onabort=()=>{db.close();reject(tx.error)};
  };
 });
}
function persist(){
 clearTimeout(delay);
 if(!enabled()||!dirty||movingSpace||locked())return;
 dirty=false;
 const rows=rowsForSave();
 const data={space,date:Date.now(),rows,active:docs.indexOf(current)};
 store('readwrite',s=>{
   const prev=s.get('current');
   prev.onsuccess=()=>{
     const last=prev.result;
     data.rotated=last?.rotated||0;
     if(last&&Date.now()-data.rotated>60000&&last.rows.some((row,i)=>row.text!==rows[i]?.text)){
       s.put(last,'previous');data.rotated=data.date;
     }
     s.put(data,'current');
   };
 }).then(()=>{if(!dirty)storage.textContent=(seal?'🔒 ':'')+'✓ '+dateText(data.date,true)}).catch(()=>{dirty=true;failed()});
}
function changed(){
 if(!enabled()){storage.textContent=tr('Backups off');return}
 dirty=true;storage.textContent='…';clearTimeout(delay);delay=setTimeout(persist,prefs.eco?900:320);
}
addEventListener('pagehide',persist);
document.addEventListener('visibilitychange',()=>{if(document.hidden)persist()});
let ready=privateLink?Promise.resolve(null):serialize(async()=>{
 seal=await rawStore('readonly',s=>s.get('_vault'));
 if(seal){prefs.backup=true;return null}
 if(prefs.backup)return rawStore('readonly',s=>s.get('current'));
}).catch(()=>{failed();return null});
ready.then(data=>{if(data?.rows?.length&&!restored)launcher.textContent+=' · ↺ '+data.rows.length});
function init(){
 if(cm)return;
 cm=CodeMirror(slot,{lineNumbers:true,lineWrapping:true,foldGutter:true,gutters:['CodeMirror-linenumbers','CodeMirror-foldgutter'],
   inputStyle:'textarea',indentUnit:2,tabSize:2,extraKeys:{'Ctrl-Q':c=>c.foldCode(c.getCursor()),'Tab':c=>c.execCommand('insertSoftTab')}});
 cm.on('change',()=>{
   if(current){
     current.edited=current.initialEdit||!current.doc.isClean(current.generation);
     current.node.classList.toggle('edited',current.edited);
   }
   report();changed();
 });
 cm.on('cursorActivity',()=>{showPosition();if(current)changed()});
 cm.on('scroll',()=>{if(current&&modal.open)changed()});
 cm.on('renderLine',(editor,line,node)=>{
  if(current?.bookmarks?.length&&current.bookmarks.some(m=>m.find()?.line===editor.getLineNumber(line)))node.classList.add('starredLine');
 });
 appearance();
}
const rail=make(modal,'div','','tabRail');
tabs.before(rail);
const overview=caption(btn(rail,'',listTabs),'Tabs');
overview.className='tabCount';
rail.append(tabs);
const createTab=caption(btn(rail,'＋',()=>add()),'New');
createTab.className='addTab';
let closed=[];
const reopen=caption(btn(rail,'↶',undoClose),'Reopen closed tab');
reopen.className='reopenTab';reopen.hidden=true;
const empty=make(modal,'section','','emptyTabs');
const emptyTitle=make(empty,'h2');
const emptyNew=btn(empty,'',()=>add());
const emptyOpen=btn(empty,'',()=>picker.click());
const emptyImport=btn(empty,'',()=>add(hostText()));
const emptySpaces=btn(empty,'',()=>spaces());
live(()=>emptySpaces.textContent=emptySpaces.title=emptySpaces.ariaLabel=tr('Workspace'));
const emptyRecent=make(empty,'div','','recentDocs');
empty.hidden=true;
live(()=>{
 emptyTitle.textContent=tr('No open documents');
 for(const [b,key] of [[emptyNew,'New'],[emptyOpen,'Open'],[emptyImport,'From editor']])
  b.textContent=b.title=b.ariaLabel=tr(key);
 if(!empty.hidden)showRecent(emptyRecent);
});
function showRecent(parent){
 parent.replaceChildren();
 if(!closed.length)return;
 make(parent,'strong',tr('Recently closed'));
 for(const item of [...closed].reverse()){
  const b=btn(parent,'↶ '+item.d.name,()=>{if(menu.open)menu.close();undoClose(item)});
  b.dir='auto';
 }
}
function emptyWorkspace(){
 current=null;cm.swapDoc(new CodeMirror.Doc(''));
 search.hidden=jump.hidden=view.hidden=true;
 scale.setAttribute('aria-expanded','false');
 report();render();emptyNew.focus({preventScroll:true});
}
function undoClose(entry){
 const index=closed.includes(entry)?closed.indexOf(entry):closed.length-1;
 const item=closed.splice(index,1)[0];
 if(!item)return;
 if(docs.some(d=>d.name===item.d.name))item.d.name=copyName(item.d.name);
 docs.splice(Math.min(item.index,docs.length),0,item.d);
 select(item.d);
}
function listTabs(){
 sheet(space.name+' · '+tr('Tabs')+' · '+docs.length);
 menu.dataset.screen='tabs';
 const filter=field(menu,'Find');filter.className='tabFilter';
 filter.placeholder=filter.ariaLabel=tr('Find tab by name or #number');
 const list=make(menu,'div','','docList');
 const update=()=>{
   list.replaceChildren();
   const query=filter.value.trim().toLowerCase();
   for(const [i,d] of docs.entries()){
     if(/^#\d+$/.test(query)?query!=='#'+(i+1):!d.name.toLowerCase().includes(query))continue;
     const row=make(list,'div','','docRow');
     const pick=btn(row,(d===current?'✓ ':'')+(i+1)+' · '+(d.edited?'● ':'')+d.name,()=>{menu.close();select(d)});
     pick.dir='auto';pick.setAttribute('aria-pressed',String(d===current));
     btn(row,'✎',()=>rename(d),tr('Rename')+' · '+d.name);
     btn(row,'⋯',()=>tabActions(d),tr('Tab actions'));
     btn(row,d.pinned?'★':'×',()=>{if(d.pinned)return tabActions(d);menu.close();closeDoc(d)},(d.pinned?tr('Unpin'):tr('Close tab'))+' · '+d.name);
   }
   if(!list.children.length)make(list,'p',tr('No matches'));
 };
 filter.oninput=update;update();
 const recent=make(menu,'div','','recentDocs');showRecent(recent);
 filter.addEventListener('input',()=>recent.hidden=!!filter.value.trim());
 menu.onkeydown=e=>{
  e.stopPropagation();
  const picks=[...list.querySelectorAll('.docRow button:first-child')];
  if(!picks.length)return;
  if(e.target===filter&&e.key==='Enter'&&!e.isComposing){e.preventDefault();picks[0].click();return}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();
  const i=picks.indexOf(e.target);
  if(i===0&&e.key==='ArrowUp')filter.focus();
  else picks[i<0?(e.key==='ArrowDown'?0:picks.length-1):(i+(e.key==='ArrowDown'?1:-1))%picks.length].focus();
 };
 if(matchMedia('(pointer:fine)').matches){
  filter.focus();
  make(menu,'p','Alt+P · '+tr('Tabs')+'   /   Alt+PgUp · Alt+PgDn');
 }
 if(current)btn(menu,tr('Duplicate tab'),()=>{menu.close();add(current.doc.getValue(),copyName(current.name),current.mode,current.doc.getCursor())});
}
function copyName(name){
 const ext=name.match(/\.[^.]+$/)?.[0]||'';
 const stem=name.slice(0,name.length-ext.length);
 let n=2;
 while(docs.some(d=>d.name===stem+' ('+n+')'+ext))n++;
 return stem+' ('+n+')'+ext;
}
function render(){
 label();
 empty.hidden=!!current;
 modal.classList.toggle('noDocs',!current);
 if(!current)showRecent(emptyRecent);else emptyRecent.replaceChildren();
 overview.textContent='☷ '+(current?(docs.indexOf(current)+1)+'/'+docs.length:'0');
 overview.title=overview.ariaLabel=tr('Find tab by name or #number')+' · Alt+P';
 reopen.hidden=!closed.length;
 const items=docs.map(d=>{
   if(!d.node){
     d.node=document.createElement('div');d.node.className='docTab';
     d.pick=btn(d.node,'',()=>select(d));
     d.pick.dir='auto';d.pick.ondblclick=()=>rename(d);
     d.close=btn(d.node,'×',()=>closeDoc(d));d.close.className='tabClose';
     d.node.onauxclick=e=>{if(e.button===1){e.preventDefault();closeDoc(d)}};
     bindTab(d);
     d.pick.onkeydown=e=>{
       const step=({ArrowRight:1,ArrowLeft:-1})[e.key];
       if(!step)return;
       e.preventDefault();
       const delta=lang()==='fa'?-step:step;
       select(docs[(docs.indexOf(d)+delta+docs.length)%docs.length]);
       current.pick.focus({preventScroll:true});
     };
   }
   d.pick.title=d.pick.ariaLabel=d.name;d.pick.textContent=(d.pinned?'★ ':'')+d.name;
   d.close.textContent=d.pinned?'⋯':'×';
   d.close.onclick=()=>d.pinned?tabActions(d):closeDoc(d);
   d.close.title=d.close.ariaLabel=(d.pinned?tr('Tab actions'):tr('Close tab'))+' · '+d.name;
   d.node.classList.toggle('edited',!!d.edited);
   d.pick.setAttribute('aria-pressed',String(d===current));
   return d.node;
 });
 if(tabs.children.length!==items.length||items.some((node,i)=>node!==tabs.children[i]))tabs.replaceChildren(...items);
 if(current){
  const node=current.node;
  requestAnimationFrame(()=>{if(node.isConnected&&current?.node===node)node.scrollIntoView({block:'nearest',inline:'nearest'})});
 }
}
function closeDoc(d=current){
 if(!d||!docs.includes(d))return;
 if(d.pinned)return tabActions(d);
 const remove=()=>{
   const index=docs.indexOf(d);
   if(index<0)return;
   docs.splice(index,1);
   closed.push({d,index});
   if(closed.length>5)closed.shift();
   if(!docs.length){emptyWorkspace();changed()}
   else{
    if(d===current)select(docs[Math.min(index,docs.length-1)]);
    else{render();changed()}
    current.pick.focus({preventScroll:true});
    report(tr('Tab closed'));
    btn(note,tr('Restore tab'),undoClose).className='undoTab';
   }
   persist();
 };
 if(d.edited)confirmAction(tr('Close tab?'),d.name+' · '+tr('Export important changes first.'),remove);
 else remove();
}
const modeFor=m=>m==='JSON'?'application/json':m==='YAML'?'text/x-yaml':'text/plain';
function rename(d=current){
 sheet(tr('Document name'));
 const title=field(menu,'Name');title.value=d.name;
 title.maxLength=120;
 const done=()=>{if(!title.value.trim())return;d.name=title.value.trim();menu.close();render();changed()};
 btn(menu,'✓',done);title.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();done()}};
 title.focus();title.select();
}
function showPosition(){
 const p=cm.getCursor();
 pos.textContent=(p.line+1)+':'+(p.ch+1)+' / '+cm.lineCount();
}
function select(d){
 rememberPosition();
 const saved=d.scroll;
 current=d;if(cm.getDoc()!==d.doc)cm.swapDoc(d.doc);
 format.value=d.mode;render();report();cm.refresh();showPosition();changed();
 restoreScroll(saved);
}
function add(text='',name='',mode='',cursor,edited=false,defer=false){
 let n=1;
 while(!name&&docs.some(d=>d.name.startsWith(tr('Document ')+n+'.')))n++;
 if(!mode)mode=detect(name,text);
 text=text.replace(/^\uFEFF/,'');
 if(!name)name=tr('Document ')+n+'.'+mode.toLowerCase();
 const d={id:uid(),name,mode,edited,initialEdit:edited,doc:new CodeMirror.Doc(text,modeFor(mode))};
 d.generation=d.doc.changeGeneration();

 docs.push(d);if(cursor)d.doc.setCursor(cursor);if(!defer)select(d);
}
async function open(incoming){
 const data=await ready;
 if(locked()){passwordSheet(incoming);return}
 if(!modal.open){modal.showModal();document.body.classList.add('studioOpen')}
 init();
 if(!restored){
   restored=true;ready=Promise.resolve(null);
   if(!data?.rows&&!incoming?.length)add(hostText());
   if(data?.space)space=data.space;
   if(data?.rows?.length){
     restoreRows(data);report(tr('Restored tabs from ')+dateText(data.date));
   }
 }
 if(incoming?.length){
   if(current)checkpoint(false,tr('Open'));
   for(const r of incoming)add(r.text,r.name,r.mode,r.cursor,r.edited??false,true);
   select(docs[docs.length-1]);
 }
 if(!docs.length)emptyWorkspace();
 const active=current,saved=current?.scroll;
 cm.refresh();refreshView();
 if(saved)requestAnimationFrame(()=>{if(active===current)restoreScroll(saved)});
}
function leave(){rememberPosition();persist();modal.close()}
modal.onclose=()=>{view.hidden=true;scale.setAttribute('aria-expanded','false');document.body.classList.remove('studioOpen');persist()};
function sheet(title){
 menu.dispatchEvent(new Event("reset-view"));
 menu.onkeydown=e=>e.stopPropagation();
 menu.dataset.screen="";
 menu.replaceChildren();const bar=make(menu,'div','','bar');make(bar,'strong',title);
 menu.oncancel=null;btn(bar,'✕',()=>menu.close(),tr('Close'));if(!menu.open)menu.showModal();
}
function confirmAction(title,text,run){
 sheet(title);make(menu,'p',text);
 btn(menu,tr('Cancel'),()=>menu.close());
 btn(menu,tr('Confirm'),()=>{menu.close();run()});
}
function apply(){
 if(cm.getValue()===hostText())return leave();
 review();
}
const picker=make(modal,'input');picker.type='file';picker.multiple=true;picker.hidden=true;picker.accept='.json,.yml,.yaml,.txt,.conf,text/plain';
const unreadable=()=>report(tr('Cannot open UTF-8 text file up to 5 MB.'),true);
picker.onchange=async()=>{
 const files=[...picker.files];picker.value='';let bad=false;
 for(const f of files)try{
   if(f.size>5242880)throw Error();
   const text=new TextDecoder('utf-8',{fatal:true}).decode(await f.arrayBuffer());
   if(text.includes('\0'))throw Error();
   if(await preflight(f.name,text,f.size)){
    if(current)checkpoint(false,tr('Open'));
    add(text,f.name);
   }
 }catch{bad=true}
 if(bad)unreadable();
};
async function save(filename,text){
 if(typeof filename!=='string'){filename=current.name;text=cm.getValue()}
 const name=filename.replace(/[\\/:*?"<>|]/g,'_');
 try{
  if(!builder)return await saveFile(name,text);
  const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
 }catch{failed()}
}
function field(row,title){
 const el=make(row,'input');el.type='text';
 const apply=()=>{el.placeholder=el.ariaLabel=tr(title)};
 if(row===menu)apply();else live(apply);
 return el;
}
const term=field(search,'Find'),replacement=field(search,'Replace with');
const sensitive=check(search,'Aa',false,()=>{}),whole=check(search,tr('Word'),false,()=>{});
function matches(start,back=false){
 const query=term.value;
 const cursor=cm.getSearchCursor(query,start,{caseFold:!sensitive.checked,multiline:false});
 const word=/[\p{L}\p{N}_]/u;
 return ()=>{
  while(cursor.find(back)){
   const a=cursor.from(),b=cursor.to();
   if(whole.checked&&(word.test(cm.getLine(a.line).charAt(a.ch-1))||word.test(cm.getLine(b.line).charAt(b.ch))))continue;
   return {a,b};
  }
 };
}
function find(back=false){
 if(!term.value)return term.focus();
 const hit=matches(cm.getCursor(back?'from':'to'),back)()||matches(back?{line:cm.lastLine(),ch:Infinity}:{line:0,ch:0},back)();
 if(!hit)return report(tr('No matches'),true);
 report();cm.setSelection(hit.a,hit.b);cm.scrollIntoView(hit.a,50);return hit;
}
function replaceOne(){
 if(!term.value)return;
 const hit=matches(cm.getCursor('from'))();
 if(hit&&CodeMirror.cmpPos(hit.a,cm.getCursor('from'))===0&&CodeMirror.cmpPos(hit.b,cm.getCursor('to'))===0)
  cm.replaceSelection(replacement.value,'end');
 find();
}
function replaceAll(){
 if(!term.value)return;
 const next=matches({line:0,ch:0}),hits=[];let h;
 while((h=next())){
   if((hits.length+1)*replacement.value.length>10485760)return report(tr('Replacement too large.'),true);
   if(hits.length>=20000)return report(tr('Refine search (over 20,000 matches).'),true);
   hits.push(h);
 }
 if(!hits.length)return find();
 const value=replacement.value,doc=current,gen=cm.changeGeneration();
 confirmAction(tr('Replace all?'),term.value+' → '+value+' · '+hits.length,()=>{
  if(doc!==current||!cm.isClean(gen))return;
  checkpoint(false,tr('Replace all?'));
  cm.operation(()=>{for(const r of hits.reverse())cm.replaceRange(value,r.a,r.b,'studio-replace')});
  report(tr('Replaced · ')+hits.length);
 });
}
const previousButton=btn(search,'↑',()=>find(true),tr('Previous'));const nextButton=btn(search,'↓',()=>find(),tr('Next'));
const replaceButton=btn(search,'',replaceOne),allButton=btn(search,'',replaceAll);
const closeSearch=btn(search,'✕',()=>{search.hidden=true;cm.focus()});
term.onkeydown=e=>{if(e.key==='Enter')find(e.shiftKey)};
replacement.onkeydown=e=>{if(e.key==='Enter')replaceOne()};
function showSearch(){
 jump.hidden=true;search.hidden=false;
 if(cm.somethingSelected()&&!cm.getSelection().includes('\n'))term.value=cm.getSelection();
 term.focus();term.select();
}
const line=field(jump,'Line');line.type='number';line.min=1;
function go(n,col=0){
 if(!Number.isInteger(n)||n<1||n>cm.lineCount())return report('1 – '+cm.lineCount(),true);
 jump.hidden=true;
 const at={line:n-1,ch:col};
 for(const m of cm.findMarksAt(at))if(m.__isFold)m.clear();
 cm.focus();cm.setCursor(at);cm.scrollIntoView(at,70);
}
const gotoButton=btn(jump,'↵',()=>{report();go(+line.value)});const closeJump=btn(jump,'✕',()=>jump.hidden=true);
line.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go(+line.value)}};
function navigate(){search.hidden=true;jump.hidden=false;line.max=cm.lineCount();line.value=cm.getCursor().line+1;line.focus();line.select()}
/* SAFETY */
/* NAVIGATION */
/* LISTS */
const actions=()=>[
 ['new','＋ '+tr('New'),()=>add(),'Alt+N'],
 ['open',tr('Open'),()=>picker.click(),'Ctrl+O'],
 ['import',tr('From editor'),()=>{if(current)checkpoint(false,tr('From editor'));add(hostText())}],
 ['save',tr('Save as'),save,'Ctrl+S'],
 ['search',tr('Find & replace'),showSearch,'Ctrl+F'],
 ['goto',tr('Go to'),navigate,'Ctrl+G'],
 ['check','✓ '+tr('Validate'),validate,'Ctrl+Enter'],
 ['fold',tr('Fold'),()=>cm.execCommand('foldAll')],
 ['expand',tr('Unfold'),()=>cm.execCommand('unfoldAll')],
 ['undo','↶',()=>cm.undo(),'Ctrl+Z'],['redo','↷',()=>cm.redo(),'Ctrl+Y'],
 ['close',tr('Close tab'),()=>closeDoc(),'Alt+W']
];
const safetyCommands=()=>[
 ...(!privateLink?[['encryption',tr('Encryption'),()=>passwordSheet()]]:[]),
 ['spaces',tr('Workspace'),spaces],
 ['tabActions',tr('Tab actions'),()=>tabActions(current)],
 ['allFind',tr('Search all tabs'),globalFind],
 ['batch',tr('Batch processing'),()=>batchTools()],
 ['templates',tr('Templates'),templateTools],
 ['lists',tr('List tools'),listTools],
 ['outline',tr('Structure'),outline],
 ['marks',tr('Bookmarks'),bookmarks],
 ['map',tr('Minimap'),minimap],
 ['compare',tr('Compare'),()=>review()],
 ['pretty',tr('Format document'),pretty],
 ['checkpoint',tr('Backups'),manager],
 ['rollback',tr('Roll back'),async()=>{await recent().catch(()=>{});if(copies.length)await withText(copies[0],restorePoint);else report(tr('No backup yet'))}],
 ['status',tr('App status'),statusCenter]
];
function actionText(id,title){return id==='undo'?tr('Undo'):id==='redo'?tr('Redo'):title}
function toolbar(){
 tools.hidden=!!prefs.hideTools;
 tools.replaceChildren();
 for(const [id,title,run,k] of actions()){
  if(prefs.hidden.includes(id))continue;
  const b=btn(tools,title,run,actionText(id,title)+(k?' · '+k:''));b.dataset.action=id;
  const path={
   open:'M3 19V5h7l2 3h9v3M3 19l3-8h16l-3 8Z',
   save:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
   search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
   check:'m4 12 5 5L20 6',
   undo:'M9 5 3 11l6 6M3 11h11q7 0 7 8',
   redo:'M15 5l6 6-6 6m6-6H10q-7 0-7 8'
  }[id];
  if(path){
    b.dataset.icon=id;
    b.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>');
  }
 }
}
function options(){
 sheet(tr('Tools'));menu.dataset.screen='options';
 btn(menu,tr('About'),about);
 btn(menu,tr('Backups'),manager);btn(menu,tr('App status'),statusCenter);
 const option=(id,title,run)=>{
  check(menu,title,prefs[id],v=>{prefs[id]=v;settings();run(v)});
 };
 option('auto',tr('Device theme'),on=>{
   if(!on)(builder?choosePalette:setTheme)(themeMemory.saved(),false);
   appearance();
 });
 option('eco',tr('Low resource mode'),appearance);
 if(!privateLink){
  btn(menu,tr('Encryption')+(seal?' · 🔒':''),()=>passwordSheet());
  if(!seal)option('backup',tr('Local backups'),v=>{
   resetUndo();copies=[];if(v)changed();else{clearTimeout(delay);dirty=false;storage.textContent=tr('Backups off')}
  });
  make(menu,'p',seal?tr('Encrypted'):tr('Tabs are stored unencrypted on this device. Closing this window keeps tabs open.'));
  btn(menu,tr('Previous backup'),async()=>{
    try{
     const data=await store('readonly',s=>s.get('previous'));
     if(!data)return make(menu,'p',tr('No backup yet'));
     confirmAction(tr('Open backup in new tabs?'),dateText(data.date),()=>open(data.rows));
    }catch{failed()}
  });
  if(!seal)btn(menu,tr('Clear backups'),()=>confirmAction(tr('Clear backups?'),tr('Tab autosave will be disabled.'),async()=>{
    prefs.backup=false;localSpaces.clear();resetUndo();copies=[];settings();dirty=false;clearTimeout(delay);
    try{await store('readwrite',s=>s.clear());storage.textContent=tr('Backups off')}catch{failed()}
  }));
 }
 make(menu,'h3',tr('Toolbar & shortcuts'));
 make(menu,'p','Ctrl+Shift+F · '+tr('Search all tabs')+' / Ctrl+F2 · ★ / F2 · '+tr('Bookmarks'));
 for(const [id,title,run,k] of actions())check(menu,actionText(id,title)+(k?' · '+k:''),!prefs.hidden.includes(id),v=>{
   prefs.hidden=v?prefs.hidden.filter(x=>x!==id):[...prefs.hidden,id];settings();toolbar();
 });
 option('hideTools',tr('Collapse toolbar'),v=>{tools.hidden=v;cm?.refresh()});
 make(menu,'p','Ctrl+Q · '+tr('Toggle current block'));
}
function about(){
 sheet(tr('About'));menu.dataset.screen='about';
 make(menu,'h3',app+' '+document.querySelector('.appCredit').textContent.split('·')[0]);
 make(menu,'p','© JINXPIL · '+(window.__TAURI_INTERNALS__?tr('Desktop'):location.hostname==='appassets.androidplatform.net'?'Android':'HTML'));
 make(menu,'p',builder?tr('YAML and JSON configuration builder'):tr('INCY and HAPP profile and link editor'));
 make(menu,'h3',tr('Release notes'));
 for(const [version,desc] of [
  ['17.24.0',tr('Encryption')+' · '+tr('Toolbar & shortcuts')],
  ['17.23.0',tr('Batch processing')+' · '+tr('Presets')+' · '+tr('Templates')],
  ['17.22.0',tr('List tools')+' · '+tr('Natural sort')],
  ['17.21.0',tr('Workspace')+' · '+tr('Bookmarks')+' · '+tr('Structure')+' · '+tr('Minimap')],
  ['17.20.1',tr('Tab navigation and AMOLED wake fixes.')],
  ['17.20.0',tr('Compare')+' · '+tr('Backups')+' · '+tr('App status')],
  ['17.19.6',tr('Mobile color palette and updated presets.')],
  ['17.19.5',tr('AMOLED mode and additional desktop architectures.')],
  ['17.19.4',tr('New themes, day and night memory, improved tab closing.')],
  ['17.19.3',tr('Close, reopen, duplicate and find tabs. Compact mobile toolbar.')],
  ['17.19.2',tr('Translations and optional Frutiger Aero theme.')],
  ['17.19.1',tr('Faster clearing, font zoom and compact tab view.')],
  ['17.19.0',tr('Tabs, find and replace, syntax checks, backups and file handling.')],
  ['17.18.0',tr('Comparison, history and portable EXE updates.')],
  ['17.17.5',tr('Automatic interface language selection.')]
 ]){make(menu,'strong','v'+version);make(menu,'p',desc)}
 make(menu,'p','CodeMirror '+CodeMirror.version+' · js-yaml · MIT');
 make(menu,'p','github.com/JINXPIL/flclash-converter');
}
const credit=document.querySelector('.appCredit');
credit.tabIndex=0;credit.role='button';credit.style.cursor='pointer';credit.onclick=about;credit.onkeydown=e=>{if(['Enter',' '].includes(e.key))about()};
const commands=btn(header,'☰',()=>{
 sheet(tr('All commands'));menu.dataset.screen='commands';
 const filter=field(menu,'Find');filter.className='tabFilter';
 const options=()=>[...menu.querySelectorAll(':scope > button')];
 filter.oninput=()=>{
  const text=filter.value.trim().toLowerCase();
  for(const item of options())item.hidden=!item.textContent.toLowerCase().includes(text);
 };
 filter.onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing){e.preventDefault();options().find(b=>!b.hidden)?.click()}
 };
 btn(menu,tr('Tabs')+' · '+docs.length,listTabs);
 if(closed.length)btn(menu,tr('Reopen closed tab'),()=>{menu.close();undoClose()});
 for(const [id,title,run] of [...safetyCommands(),...actions()])if(current||['encryption','templates','spaces','new','open','import','checkpoint','rollback','status'].includes(id))btn(menu,actionText(id,title),()=>{menu.close();run()}).dataset.command=id;
 if(current)btn(menu,tr('Rename'),()=>rename());
},tr('All commands'));
const format=caption(make(header,'select'),'Format');
for(const m of ['JSON','YAML','TXT'])make(format,'option',m);
format.onchange=()=>{
 current.name=current.name.replace(/\.(json|ya?ml|txt)$/i,'.'+format.value.toLowerCase());
 render();current.mode=format.value;cm.setOption('mode',modeFor(format.value));changed();report()};
const settingsButton=btn(header,'⚙',options,tr('Settings'));
const applyButton=btn(header,'',apply);applyButton.className='primary';
const backButton=btn(header,'←',leave,tr('Back'));
toolbar();
// Keep the scale controls outside the scrolling tool strip and the scaled text.
const view=make(modal,'div','','studio-view');view.hidden=true;footer.before(view);
const small=matchMedia('(max-width:600px), (pointer:coarse)');
const scale=btn(footer,'Aa',()=>{view.hidden=!view.hidden;scale.setAttribute('aria-expanded',String(!view.hidden));refreshView()},tr('Zoom & wrap'));
scale.id='studioView';
const focusMode=btn(footer,'⛶',()=>{prefs.focus=!prefs.focus;settings();refreshView()},tr('Toggle panels'));
focusMode.id='studioFocus';
const row=make(view,'div','','studio-scale');
const minus=btn(row,'−',()=>resize(-1),tr('Smaller'));
const range=make(row,'input');range.type='range';range.min=9;range.max=24;range.id='studioFont';
caption(range,'Text size');
const plus=btn(row,'+',()=>resize(1),tr('Larger'));
const reset=btn(row,'100%',()=>{prefs.font=small.matches?13:15;settings();refreshView()},tr('Reset font size'));
const toggles=make(view,'div','','studio-toggles');
const wrapBox=check(toggles,tr('Wrap'),prefs.wrap!==false,v=>{prefs.wrap=v;settings();refreshView()});
wrapBox.id='studioWrap';
const numbersBox=check(toggles,'123',prefs.numbers!==false,v=>{prefs.numbers=v;settings();refreshView()});
caption(numbersBox,'Line numbers');
caption(wrapBox,'Wrap');
const doneButton=btn(toggles,'',()=>scale.click());
let viewFrame;
function resize(step){
 prefs.font=Math.max(9,Math.min(24,+range.value+step));settings();refreshView();
}
range.oninput=()=>{prefs.font=+range.value;refreshView()};
range.onchange=settings;
function refreshView(){
 const size=prefs.font||(small.matches?13:15);
 range.value=size;range.setAttribute('aria-valuetext',size+' px');minus.disabled=size<=9;plus.disabled=size>=24;
 scale.textContent='Aa '+size;reset.textContent=tr('Reset');
 focusMode.setAttribute('aria-pressed',String(!!prefs.focus));
 focusMode.textContent=prefs.focus?'↙':'⛶';
 modal.classList.toggle('reading',!!prefs.focus);
 if(!cm)return;
 cancelAnimationFrame(viewFrame);
 viewFrame=requestAnimationFrame(()=>{
   const scroll=cm.getScrollInfo(),top=cm.lineAtHeight(scroll.top,'local');
   const offset=scroll.top-cm.heightAtLine(top,'local');
   const oldHeight=cm.defaultTextHeight();
   cm.operation(()=>{
     cm.getWrapperElement().style.fontSize=size+'px';
     if(cm.getOption('lineWrapping')!==wrapBox.checked)cm.setOption('lineWrapping',wrapBox.checked);
     if(cm.getOption('lineNumbers')!==numbersBox.checked)cm.setOption('lineNumbers',numbersBox.checked);
     cm.refresh();
   });
   cm.scrollTo(null,cm.heightAtLine(top,'local')+offset*cm.defaultTextHeight()/oldHeight);
 });
}
for(const [node,key] of [[commands,'All commands'],[backButton,'Back'],[settingsButton,'Settings'],
 [previousButton,'Previous'],[nextButton,'Next'],[closeSearch,'Close'],[closeJump,'Close'],[gotoButton,'Go to'],
 [sensitive,'Match case'],[scale,'Zoom & wrap'],[focusMode,'Toggle panels'],[minus,'Smaller'],[plus,'Larger'],[reset,'Reset font size']])caption(node,key);
for(const [node,key] of [[applyButton,'Apply'],[doneButton,'Done'],[replaceButton,'Replace'],[allButton,'All']]){
 caption(node,key);live(()=>node.textContent=tr(key));
}
live(()=>{
 whole.parentElement.lastChild.textContent=tr('Word');
 wrapBox.parentElement.lastChild.textContent=tr('Wrap');
 reset.textContent=tr('Reset');
 credit.title=credit.ariaLabel=tr('About');
 if(!enabled())storage.textContent=tr('Backups off');
});
new MutationObserver(()=>{
 for(const apply of bindings)apply();
 label();toolbar();if(restored)render();
 if(menu.open&&menu.dataset.screen==='tabs')listTabs();
 if(menu.open&&menu.dataset.screen==='options')options();
 if(menu.open&&menu.dataset.screen==='about')about();
}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
small.addEventListener('change',refreshView);
refreshView();


modal.addEventListener('keydown',e=>{
 if(current&&e.key==='F2'){e.preventDefault();if(e.ctrlKey||e.metaKey)toggleMark();else bookmarks();return}
 if(current&&(e.ctrlKey||e.metaKey)&&e.shiftKey&&e.code==='KeyF'){e.preventDefault();globalFind();return}
 if(e.altKey&&e.code==='KeyP'){e.preventDefault();listTabs();return}
 if(current&&e.altKey&&['PageUp','PageDown'].includes(e.key)){
  e.preventDefault();
  select(docs[(docs.indexOf(current)+docs.length+(e.key==='PageUp'?-1:1))%docs.length]);return;
 }
 if(e.altKey&&e.shiftKey&&e.code==='KeyT'){
   e.preventDefault();e.stopPropagation();undoClose();return;
 }
 if(e.repeat&&e.altKey&&['KeyN','KeyW'].includes(e.code)){e.preventDefault();return}
 const mod=e.ctrlKey||e.meta;
 const shortcut=(mod?'Ctrl+':e.altKey?'Alt+':'')+(e.altKey&&/^Key[A-Z]$/.test(e.code)?e.code.slice(3):e.key.length===1?e.key.toUpperCase():e.key);
 const action=actions().find(a=>a[3]===shortcut);
 if(action&&(current||['new','open'].includes(action[0]))){e.preventDefault();e.stopPropagation();action[2]()}
},true);
modal.onkeydown=menu.onkeydown=e=>e.stopPropagation();
async function receive(files){
 if(!Array.isArray(files)||!files.length)return;
 const valid=files.filter(f=>typeof f?.text==='string'&&typeof f.name==='string'&&f.text.length<=5242880&&!f.text.includes('\0'));
 const accepted=[];
 for(const f of valid)if(await preflight(f.name,f.text))accepted.push(f);
 if(accepted.length||!valid.length)await open(accepted);
 if(valid.length!==files.length)unreadable();
}
if(location.hostname==='appassets.androidplatform.net')window.addEventListener('message',e=>{
 if(!e.source&&/^update:(current|ready|error)$/.test(e.data)){checked(e.data.slice(7));return}
 if((e.source&&e.source!==window)||typeof e.data!=='string'||!e.data.startsWith('studio:'))return;
 try{receive(JSON.parse(e.data.slice(7)))}catch{unreadable()}
});
window.addEventListener('studio-files',e=>receive(e.detail));
const bridge=window.__TAURI_INTERNALS__;
// Browser-only handoff. Keep the snapshot in this tab, never in the offline cache.
window.bindWebUpdate=(read,restore,warn)=>{
 if(bridge?.invoke||location.hostname==='appassets.androidplatform.net'||privateLink||
    !(location.protocol==='https:'||location.hostname==='localhost'))return;
 const slot=key+'.reload',page=builder?'index.html':'INCY_Tool.html';
 const version=document.querySelector('.appCredit').textContent.match(/\bv(\d+\.\d+\.\d+)/)?.[1];
 if(!version)return;
 try{
   const raw=sessionStorage.getItem(slot);
   if(raw&&performance.getEntriesByType('navigation')[0]?.type==='reload'){
     const state=JSON.parse(raw);
     if(state.path===location.pathname&&Date.now()-state.date<300000){
       restore(state.workspace);
       if(state.rows){
         ready=Promise.resolve(state);
         launcher.textContent=tr('Tabs')+' · ↺ '+state.rows.length;
       }
     }
   }
   sessionStorage.removeItem(slot);
 }catch{warn();return}
 let last=0,busy=false,offered='';
 async function checkVersion(){
   if(document.hidden||!navigator.onLine||busy||Date.now()-last<300000)return;
   last=Date.now();busy=true;
   try{
     const options={cache:'no-store',referrerPolicy:'no-referrer',redirect:'error'};
     const response=await fetch('./sw.js',options);
     if(!response.ok)return checked('error');
     const next=(await response.text()).match(/cacheName\s*=\s*prefix\s*\+\s*'(\d+\.\d+\.\d+)-/)?.[1];
     if(!next)return checked('error');
     if(next.localeCompare(version,'en',{numeric:true})<=0)return checked('current');
     if(next===offered)return;
     checked('pending');
     // Only offer the update when the corresponding HTML is also live.
     const html=await fetch('./'+page,{...options,cache:'reload'});
     if(!html.ok||!(await html.text()).includes('<title>'+app+' v'+next+' · JINXPIL</title>'))return;
     checked('ready');offered=next;
     const bar=make(document.body,'aside','','webUpdate');
     bar.setAttribute('role','status');
     const label=make(bar,'strong');
     const later=btn(bar,'',()=>bar.remove());
     const apply=btn(bar,'',async()=>{
       try{
         if(seal&&secret){await flushProtected();if(dirty||volatile)throw Error()}
         const state={date:Date.now(),path:location.pathname,workspace:read()};
         if(restored&&!seal){
           state.rows=rowsForSave();state.space=space;
           state.active=docs.indexOf(current);
         }
         sessionStorage.setItem(slot,JSON.stringify(state));
       }catch{warn();return}
       location.reload();
     });
     live(()=>{
       label.textContent=tr('Update available')+' · v'+next;
       later.textContent=later.title=later.ariaLabel=tr('Later');
       apply.textContent=apply.title=apply.ariaLabel=tr('Update now');
     });
   }catch{checked('error');/* Offline or Pages is being rebuilt. Retry when the app returns. */}
   finally{busy=false}
 }
 checkVersion();
 addEventListener('online',()=>{last=0;checkVersion()});
 document.addEventListener('visibilitychange',checkVersion);
 setInterval(checkVersion,30*60*1000);
};

if(bridge?.invoke){
 const fetchDocuments=()=>bridge.invoke('startup_documents').then(receive).catch(()=>{});
 window.addEventListener('documents-ready',fetchDocuments);
 fetchDocuments();
}
})();

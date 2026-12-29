// Checkpoints are separate from rotating tab sessions. Never persist private links.
let copies=[];
const bytes=text=>new Blob([text]).size;
const size=n=>n<1024?n+' B':(n/1024).toFixed(1)+' KiB';
const lines=text=>text?text.split(/\r\n?|\n/).length:0;
const detect=(name,text)=>/\.json$/i.test(name)?'JSON':/\.ya?ml$/i.test(name)?'YAML':/^\s*[{[]/.test(text)?'JSON':/\.txt$/i.test(name)?'TXT':builder?'YAML':'JSON';
const uid=()=>Date.now()+'-'+Math.random().toString(36).slice(2);
function prune(list){
 let count=0,total=0;
 return list.filter(b=>b.pin||((!prefs.days||Date.now()-b.date<prefs.days*86400000)&&++count<=20&&(total+=b.size)<=32*1024*1024));
}
// Keep the index small. Only read a document for preview, export or rollback.
let queue=Promise.resolve(),volatile=false,epoch=0;
function modify(change){
 const ticket=epoch;
 const execute=async()=>{
  if(ticket!==epoch)return;
  if(!enabled()||volatile){
   copies=prune(change(copies));
   if(mainPoint&&!copies.some(x=>x.id===mainPoint.id))hideUndo();
   return;
  }
  let next;
  const beforeId=copies.find(x=>x.id===mainPoint?.id)?.id;
  try{
   await store('readwrite',s=>{
    const request=s.get('points');
    request.onsuccess=()=>{
     const before=request.result||[];
     const list=prune(change(before));
     next=list.map(({text,...meta})=>{
      if(typeof text==='string')s.put(text,'point:'+meta.id);
      return meta;
     });
     const ids=new Set(next.map(b=>b.id));
     for(const b of before)if(!ids.has(b.id))s.delete('point:'+b.id);
     if(list.length!==before.length||list.some((item,i)=>item!==before[i]))s.put(next,'points');
    };
   });
   if(ticket===epoch){
    copies=next;
    if(mainPoint&&!copies.some(x=>x.id===mainPoint.id)&&beforeId===mainPoint.id)hideUndo();
   }
  }catch{
   if(ticket!==epoch)return;
   volatile=true;failed();copies=prune(change(copies));
  }
 };
 queue=queue.then(execute,execute);
 return queue;
}
const recent=()=>modify(list=>list);
async function withText(b,run){
 const ticket=epoch;
 try{
  const text=b.text??await store('readonly',s=>s.get('point:'+b.id));
  if(ticket!==epoch)return;
  if(typeof text!=='string')throw Error();
  run({...b,text});
 }catch{failed();report(tr('No backup yet'),true)}
}
const mainUndo=btn(launcher.parentElement,'',()=>{if(mainPoint)restorePoint(mainPoint)});
let mainPoint=null;
mainUndo.hidden=true;mainUndo.id='mainRollback';
live(()=>mainUndo.textContent=mainUndo.title=mainUndo.ariaLabel='↶ '+tr('Roll back'));
function hideUndo(){mainUndo.hidden=true;mainPoint=null}
function resetUndo(){epoch++;volatile=false;hideUndo()}
function checkpointTab(d){checkpoint(false,tr('Close others'),d)}
function checkpoint(main=false,reason=tr('Backups'),d=current){
 const text=main?hostText():d.doc.getValue();
 const b={id:uid(),date:Date.now(),text,size:bytes(text),main,reason,
  name:main?app:d.name,mode:main?detect('',text):d.mode,
  tab:main?null:d.id,cursor:main?null:d.doc.getCursor()};
 if(main){mainPoint=b;mainUndo.hidden=false}
 modify(list=>[b,...list]);
 return b;
}
function writeMain(text){
 if(builder)restoreOutputText(text);else{saveEdState(host.value);host.value=text;saveEdState(text)}
 host.dispatchEvent(new Event('input',{bubbles:true}));
 if(!builder){linter();refreshLinks()}
}
function restorePoint(b){
 if(!b)return;
 if(b.main){
  checkpoint(true,tr('Restore'));
  writeMain(b.text);
 }else{
  const target=docs.find(d=>d.id===b.tab);
  if(!target)add(b.text,b.name,b.mode,b.cursor,true);
  else{
   select(target);checkpoint(false,tr('Restore'));
   current.mode=format.value=b.mode;cm.setOption('mode',modeFor(b.mode));
   cm.setValue(b.text);cm.setCursor(b.cursor||{line:0,ch:0});render();changed();
  }
 }
 if(menu.open)menu.close();
 report('✓ '+tr('Restore')+' · '+b.name);
}
function metrics(parent,items){
 const grid=make(parent,'div','','metrics');
 for(const [label,value] of items){make(grid,'span',label);make(grid,'b',String(value)).dir='auto'}
}
function manager(){
 sheet(tr('Backups'));menu.dataset.screen='points';
 const row=make(menu,'label',tr('Days to keep')),days=make(row,'select');
 for(const n of [0,1,7,30,90,365])days.add(new Option(n||'∞',n));
 days.value=prefs.days||0;
 days.onchange=()=>confirmAction(tr('Days to keep'),days.selectedOptions[0].text,()=>{prefs.days=+days.value;settings();manager()});
 make(menu,'p',enabled()?tr('20 recent copies · 32 MiB + pinned'):tr('Backups off')+' · '+tr('Memory only'));
 const panel=make(menu,'div');
 const draw=()=>{
  if(!panel.isConnected)return;
  panel.replaceChildren();
  if(volatile)make(panel,'p',tr('⚠ Not saved')+' · '+tr('Memory only'));
  if(!copies.length)make(panel,'p',tr('No backup yet'));
  for(const b of copies){
   const box=make(panel,'section','','point');
   make(box,'strong',b.label||b.name).dir='auto';
   make(box,'p',b.reason+' · '+b.mode+' · '+size(b.size)+' · '+dateText(b.date));
   const edit=patch=>modify(list=>list.map(x=>x.id===b.id?{...x,...patch}:x)).then(draw).catch(()=>make(box,'p',tr('⚠ Not saved')));
   btn(box,b.pin?'★':'☆',()=>edit({pin:!b.pin}),tr('Pin')).setAttribute('aria-pressed',!!b.pin);
   btn(box,tr('Rename'),()=>{
    const input=make(box,'input');input.type='text';input.value=b.label||b.name;input.maxLength=100;
    btn(box,tr('Confirm'),()=>edit({label:input.value.trim()}));input.focus();input.select();
   });
   btn(box,tr('Save as'),()=>withText(b,item=>save(b.label?b.label+'.'+b.mode.toLowerCase():b.main?app+'.'+b.mode.toLowerCase():b.name,item.text)));
   btn(box,tr('Compare'),()=>withText(b,review));
   btn(box,'×',()=>confirmAction(tr('Delete'),b.label||b.name,()=>modify(list=>list.filter(x=>x.id!==b.id)).then(manager).catch(failed)),tr('Delete'));
  }
 };
 recent().then(draw).catch(draw);
}
function inspect(text,mode){
 if(mode==='TXT')return {message:tr('Choose JSON or YAML to validate.')};
 try{
  if(mode==='JSON')JSON.parse(text);else jsyaml.load(text,{schema:jsyaml.JSON_SCHEMA});
  return {message:'✓ '+tr('Valid syntax')};
 }catch(err){
  const msg=err.reason||err.message,json=mode==='JSON';
  let row=err.mark?.line||0,col=err.mark?.column||0;
  if(json){
   const match=msg.match(/position (\d+)/i),lc=msg.match(/line (\d+) column (\d+)/i);
   const prefix=text.slice(0,match?Number(match[1]):text.length).split('\n');
   row=lc?+lc[1]-1:prefix.length-1;col=lc?+lc[2]-1:prefix.at(-1).length;
  }
  const help=json?(/colon|':'/.test(msg)?tr('Put a colon after the key.'):
    /double-quoted|property name/i.test(msg)?tr('Quote keys and remove trailing commas.'):tr('Check commas between values, quotes and matching brackets.')):
    /duplicat/i.test(msg)?tr('Rename the duplicate key.'):tr('Check indentation and spaces after colons.');
  return {error:true,row,col,message:mode+' · '+(row+1)+':'+(col+1)+' · '+help,detail:msg.slice(0,160)};
 }
}
function validate(){
 const r=inspect(cm.getValue(),current.mode);
 if(r.error){r.row=Math.min(cm.lastLine(),r.row);go(r.row+1,r.col)}
 report(r.message,!!r.error,r.detail);
 if(r.error){
  btn(note,tr('Go to'),()=>go(r.row+1,r.col));
  btn(note,tr('Example'),()=>{sheet(tr('Example'));make(menu,'p',r.message);make(menu,'pre',current.mode==='JSON'?'{\n  "a": 1,\n  "b": 2\n}':'items:\n  a: 1\n  b: 2').dir='ltr'});
  btn(note,'×',()=>report(),tr('Close'));
 }
}
function preflight(name,text,n=bytes(text),encoding='UTF-8'){
 const count=lines(text);
 if(n<256*1024&&count<5000)return true;
 const mode=detect(name,text),r=inspect(text,mode);
 return new Promise(resolve=>{
  if(menu.open)return resolve(false);
  sheet(tr('Open'));make(menu,'h3',name).dir='auto';
  metrics(menu,[[tr('Size'),size(n)],[tr('Format'),mode],[tr('Encoding'),encoding],[tr('Lines'),count],[tr('Syntax'),r.message],[tr('Recommended'),tr('Low resource mode')]]);
  let ok=false;
  menu.addEventListener('close',()=>resolve(ok),{once:true});
  btn(menu,tr('Cancel'),()=>menu.close());
  btn(menu,tr('Open'),()=>{ok=true;menu.close()});
 });
}
function changes(a,b){
 const diff=window.compareDocuments(a,b),marks=[new Set(),new Set()];
 let edits=0,plus=0,minus=0;
 function flush(){edits+=Math.min(plus,minus);plus=minus=0}
 for(const [i,j,op] of diff.rows){
  if(op==='-'){marks[0].add(i-1);minus++}
  else if(op==='+'){marks[1].add(j-1);plus++}
  else flush();
 }
 flush();
 return {marks,added:diff.plus-edits,removed:diff.minus-edits,edits,coarse:diff.coarse};
}
function review(point=null){
 const doc=current,original=point&&!point.main?docs.find(d=>d.id===point.tab)?.doc.getValue()??'':hostText();
 const mode=point?.mode||doc.mode,initial=point?point.text:cm.getValue();
 const diff=changes(original,initial),r=inspect(initial,mode);
 sheet(point?tr('Restore'):tr('Apply document?'));
 make(menu,'h3',point?.label||point?.name||doc.name).dir='auto';
 metrics(menu,[[tr('Original'),tr('Lines')+' · '+lines(original)],[tr('Result'),tr('Lines')+' · '+lines(initial)],[tr('Added'),'+'+diff.added],[tr('Removed'),diff.removed?'−'+diff.removed:0],[tr('Changed'),diff.edits],[tr('Syntax'),r.message]]);
 if(r.error)menu.querySelector('.metrics b:last-child').className='invalid';
 if(diff.coarse)make(menu,'p',tr('Approximate counts'));
 if(r.error&&!point)btn(menu,tr('Go to'),()=>{menu.close();validate()});
 const commit=()=>{
  if(point){
   const now=point.main?hostText():docs.find(d=>d.id===point.tab)?.doc.getValue()??'';
   if(now!==original)return review(point);
   return restorePoint(point);
  }
  if(current!==doc||hostText()!==original||cm.getValue()!==initial){menu.close();return report(tr('Text changed. Retry.'),true)}
  checkpoint(true,tr('Apply'));writeMain(initial);menu.close();leave();
 };
 const buttons=make(menu,'div','','reviewButtons');
 btn(buttons,tr('Compare'),()=>splitView(original,initial,point,diff,doc));
 btn(buttons,tr('Cancel'),()=>menu.close());
 btn(buttons,point?tr('Restore'):tr('Apply'),commit).className='accept';
}
function splitView(original,initial,point,diff,doc){
 sheet(tr('Compare'));menu.dataset.screen='split';
 const bar=make(menu,'div','','bar'),body=make(menu,'div','','pair');
 let timer,marks=diff.marks,side=1;
 const panes=[original,initial].map((value,index)=>{
  const panel=make(body,'div');
  make(panel,'strong',index?'+ '+tr('Result'):'− '+tr('Original'));
  const ed=CodeMirror(panel,{value,lineNumbers:true,readOnly:!index||!!point,mode:null,viewportMargin:4});
  ed.on('renderLine',(editor,line,node)=>{
   node.classList.toggle(index?'plus':'minus',marks[index].has(editor.getLineNumber(line)));
  });
  return ed;
 });
 let lock=false;
 panes.forEach((ed,i)=>ed.on('scroll',()=>{
  if(lock)return;
  lock=true;
  const a=ed.getScrollInfo(),other=panes[1-i],b=other.getScrollInfo();
  other.scrollTo(a.left,Math.round(a.top/Math.max(1,a.height-a.clientHeight)*(b.height-b.clientHeight)));
  lock=false;
 }));
 let lastDraft=initial;
 function syncDraft(){
  if(point)return;
  const draft=panes[1].getValue();
  if(draft===lastDraft)return;
  if(current!==doc||cm.getValue()!==lastDraft){
   add(draft,copyName(doc.name),doc.mode,null,true);doc=current;lastDraft=draft;
   return;
  }
  if(lastDraft===initial)checkpoint(false,tr('Compare'));
  cm.setValue(draft);lastDraft=draft;
 }
 panes[1].on('change',()=>{
  clearTimeout(timer);
  timer=setTimeout(()=>{if(body.isConnected){syncDraft();marks=changes(original,panes[1].getValue()).marks;panes.forEach(e=>e.refresh())}},350);
 });
 const toggle=btn(bar,tr('Original'),()=>{
  side=1-side;body.dataset.side=side;toggle.textContent=toggle.ariaLabel=side?tr('Original'):tr('Result');
  panes[side].refresh();
 });
 toggle.className='flip';body.dataset.side=side;
 if(window.ResizeObserver){
  const observer=new ResizeObserver(()=>{for(const ed of panes)if(ed.getWrapperElement().clientWidth)ed.refresh()});
  observer.observe(body);
  const cleanup=()=>{
   observer.disconnect();clearTimeout(timer);
   menu.removeEventListener('close',cleanup);menu.removeEventListener('reset-view',cleanup);
  };
  menu.addEventListener('close',cleanup,{once:true});
  menu.addEventListener('reset-view',cleanup,{once:true});
 }
 const back=btn(bar,tr('Back'),()=>{
  syncDraft();review(point);
 });
 menu.querySelector('button').onclick=()=>back.click();
 menu.oncancel=e=>{e.preventDefault();back.click()};
 const first=Math.min(marks[0].values().next().value??Infinity,marks[1].values().next().value??Infinity);
 for(const ed of panes){ed.refresh();if(Number.isFinite(first))ed.scrollIntoView({line:first,ch:0},60)}
}
function pretty(){
 const text=cm.getValue();
 if(current.mode==='TXT')return validate();
 try{
  const result=current.mode==='JSON'?JSON.stringify(JSON.parse(text),null,2):jsyaml.dump(jsyaml.load(text,{schema:jsyaml.JSON_SCHEMA}),{schema:jsyaml.JSON_SCHEMA,lineWidth:-1});
  if(text===result)return;
  confirmAction(tr('Format document'),current.mode==='YAML'?tr('Formatting removes comments.'):current.name,()=>{
   if(cm.getValue()!==text)return report(tr('Text changed. Retry.'),true);
   checkpoint(false,tr('Format document'));cm.setValue(result);
  });
 }catch{validate()}
}
let update=get('.update',null);
function checked(result){
 update={time:Date.now(),result};
 try{if(!privateLink)localStorage.setItem(key+'.update',JSON.stringify(update))}catch{}
}
async function importFile(file,accept){
 let text;
 try{
  text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer());
  if(text.includes('\0'))throw Error();
 }catch{sheet(tr('Error'));make(menu,'p',tr('Encoding')+' · UTF-8');return}
 if(await preflight(file.name,text,file.size))accept(text);
}
async function statusCenter(){
 sheet(tr('App status'));
 const panel=make(menu,'div');
 let hints={},usage;
 try{hints=await navigator.userAgentData.getHighEntropyValues(['architecture','bitness'])}catch{}
 try{usage=(await navigator.storage.estimate()).usage}catch{}
 await recent().catch(()=>{});
 if(!panel.isConnected)return;
 const ua=navigator.userAgent,os=ua.match(/Android|Windows|iPhone|iPad|Macintosh|Linux|CrOS/i)?.[0]||'—';
 const arch=['arm','x86'].includes(hints.architecture)?hints.architecture+' '+(['32','64'].includes(hints.bitness)?hints.bitness:''):ua.match(/aarch64|arm64|x86_64|Win64/i)?.[0]||'—';
 const states={current:tr('Up to date'),ready:tr('Update available'),pending:tr('Pending'),cancel:tr('Cancel'),error:tr('Error')};
 const items=[[app,credit.textContent.match(/v[\d.]+/)?.[0]||'—'],['OS',os],[tr('Architecture'),arch],[tr('Tabs'),docs.length],[tr('Storage'),usage==null?'—':size(usage)],
  [tr('Autosave'),enabled()?(volatile?tr('⚠ Not saved'):storage.textContent||'—'):tr('Backups off')],[tr('Backups'),copies.length?dateText(copies[0].date):'—'],
  [tr('Update'),update&&Object.hasOwn(states,update.result)?states[update.result]+' · '+dateText(update.time):'—']];
 metrics(panel,items);
 const copy=btn(panel,tr('Copy diagnostics'),async()=>{
  const text=items.map(x=>x.join(' · ')).join('\n');
  try{
   if(window.__TAURI_INTERNALS__?.invoke)await window.__TAURI_INTERNALS__.invoke('clip_write',{text});
   else await navigator.clipboard.writeText(text);
   copy.textContent='✓';
  }catch{const area=make(panel,'textarea');area.value=text;area.readOnly=true;area.select()}
 });
}
window.editorSafety={checked,importFile,before:reason=>checkpoint(true,reason==='↓'?tr('Open'):reason==='{}'?tr('Format document'):tr('Restore')),preflight};

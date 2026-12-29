// The desktop shell maps these two identifiers to fixed GitHub destinations.
if(builder&&window.__TAURI_INTERNALS__?.invoke){
 document.addEventListener('click',async e=>{
  const badge=e.target.closest?.('#rulesVersion,#mihomoVersion');
  if(!badge)return;
  e.preventDefault();
  const rules=badge.id==='rulesVersion';
  try{await window.__TAURI_INTERNALS__.invoke('open_release_page',{rules})}
  catch{
   if(menu.open)return;
   sheet(tr('Open in browser'));
   const url=make(menu,'input');url.type='text';url.className='tabFilter';
   url.value='https://github.com/MetaCubeX/'+(rules?'meta-rules-dat':'mihomo')+'/releases';
   url.readOnly=true;url.focus();url.select();
  }
 },true);
}
const defaultSpace=()=>({id:'default',name:tr('Workspace')+' 1'});
let space=defaultSpace(),localSpaces=new Map(),movingSpace=false;
function rememberPosition(){
 if(!current||!modal.open||!cm.getWrapperElement().clientHeight)return;
 const scroll=cm.getScrollInfo(),line=cm.lineAtHeight(scroll.top,'local');
 current.scroll={top:scroll.top,left:scroll.left,line,offset:scroll.top-cm.heightAtLine(line,'local')};
}
function restoreScroll(saved){
 if(!saved)return;
 const top=Number.isInteger(saved.line)?cm.heightAtLine(Math.min(cm.lastLine(),saved.line),'local')+saved.offset:saved.top;
 cm.scrollTo(saved.left,top);
}
function rowsForSave(){
 rememberPosition();
 return docs.map(d=>({id:d.id,name:d.name,mode:d.mode,text:d.doc.getValue(),edited:!!d.edited,
  cursor:d.doc.getCursor(),scroll:d.scroll,pinned:!!d.pinned,marks:markedLines(d)}));
}
function restoreRows(data){
 for(const r of data.rows){
  add(r.text,r.name,r.mode,r.cursor,r.edited!==false,true);
  const d=docs.at(-1);
  if(r.id)d.id=r.id;
  d.pinned=!!r.pinned;d.scroll=r.scroll;
  for(const n of r.marks||[])if(n>=0&&n<d.doc.lineCount())markLine(d,n);
 }
 if(docs.length)select(docs[data.active]||docs[0]);else emptyWorkspace();
}
async function spaces(){
 sheet(tr('Workspace'));menu.dataset.screen='spaces';
 const box=make(menu,'div','','spaceList');
 const name=field(menu,'Name');name.className='tabFilter';name.maxLength=60;
 let list;
 try{list=enabled()?await store('readonly',s=>s.get('spaces'))||[]:[...localSpaces.values()].map(d=>d.space)}
 catch{make(box,'p',tr('⚠ Not saved'));return}
 if(!box.isConnected)return;
 const others=list.filter(x=>x.id!==space.id);
 make(box,'strong','✓ '+space.name);
 for(const x of others){
  const row=make(box,'div');
  btn(row,x.name,()=>switchSpace(x,others,false));
  btn(row,'×',()=>confirmAction(tr('Delete'),x.name,async()=>{
   try{
    if(enabled())await store('readwrite',s=>{s.delete('space:'+x.id);s.put(others.filter(y=>y.id!==x.id),'spaces')});
    localSpaces.delete(x.id);spaces();
   }catch{failed()}
  }),tr('Delete')+' · '+x.name);
 }
 const unique=()=>name.value.trim()&&![space,...others].some(x=>x.name===name.value.trim());
 const create=btn(menu,tr('New'),()=>switchSpace({name:name.value.trim(),id:uid()},others,true));
 name.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)create.click()};
 const renameSpace=btn(menu,tr('Rename'),()=>{space={...space,name:name.value.trim()};changed();persist();spaces()});
 name.oninput=()=>{create.disabled=renameSpace.disabled=!unique()};name.oninput();
 if(!enabled())make(menu,'p',tr('Memory only'));
}
async function switchSpace(next,others,fresh){
 if(movingSpace)return;
 movingSpace=true;clearTimeout(delay);
 const snapshot={date:Date.now(),rows:rowsForSave(),active:docs.indexOf(current),space};
 let target={space:next,rows:[],active:0};
 modal.inert=true;menu.inert=true;
 try{
  if(enabled()){
   await store('readwrite',s=>{
    const exchange=()=>{
     s.put(snapshot,'space:'+space.id);
     s.put([...others.filter(x=>x.id!==next.id),space],'spaces');
     s.delete('space:'+next.id);s.put(target,'current');
    };
    if(fresh)exchange();
    else{
     const req=s.get('space:'+next.id);
     req.onsuccess=()=>{if(!req.result)return s.transaction.abort();target=req.result;exchange()};
    }
   });
  }else{
   if(!fresh)target=localSpaces.get(next.id);
   localSpaces.set(space.id,snapshot);localSpaces.delete(next.id);
  }
  menu.close();closed.length=0;docs=[];current=null;space=next;
  scale.setAttribute('aria-expanded','false');view.hidden=true;
  search.hidden=jump.hidden=true;
  restoreRows(target);changed();report(space.name);
 }catch{changed();failed();make(menu,'p',tr('⚠ Not saved'))}
 finally{movingSpace=false;modal.inert=false;menu.inert=false}
}
function moveTab(d,index){
 const from=docs.indexOf(d);
 if(from<0||index<0||index>=docs.length||from===index)return;
 docs.splice(from,1);docs.splice(index,0,d);render();changed();
}
function tabActions(d){
 sheet(d.name);menu.dataset.screen='actions';
 const run=fn=>()=>{menu.close();fn()};
 btn(menu,d.pinned?tr('Unpin'):tr('Pin'),run(()=>{d.pinned=!d.pinned;render();changed()}));
 btn(menu,tr('Rename'),()=>rename(d));
 btn(menu,tr('Duplicate tab'),run(()=>add(d.doc.getValue(),copyName(d.name),d.mode,d.doc.getCursor())));
 const index=docs.indexOf(d);
 for(const delta of [-1,1]){
  const i=index+delta;
  btn(menu,delta<0?'←':'→',run(()=>moveTab(d,i)),delta<0?tr('Move left'):tr('Move right')).disabled=!docs[i];
 }
 const others=docs.filter(x=>x!==d&&!x.pinned);
 btn(menu,tr('Close others'),()=>confirmAction(tr('Close others'),others.length+' · '+tr('Export important changes first.'),()=>{
  for(const x of others){
   if(x.edited)checkpointTab(x);
   closed.push({d:x,index:docs.indexOf(x)});
  }
  closed=closed.slice(-5);docs=docs.filter(x=>!others.includes(x));select(d);persist();
 })).disabled=!others.length;
 btn(menu,tr('Close tab'),run(()=>closeDoc(d))).disabled=!!d.pinned;
}
function bindTab(d){
 d.node.oncontextmenu=e=>{e.preventDefault();tabActions(d)};
 let drag=null;
 d.pick.ondragstart=()=>false;
 d.pick.onpointerdown=e=>{
  if(e.button!==0)return;
  drag={id:e.pointerId,x:e.clientX};
  d.pick.setPointerCapture(e.pointerId);
 };
 d.pick.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId||Math.abs(e.clientX-drag.x)<8)return;
  drag.moved=true;
  const edge=tabs.getBoundingClientRect();
  if(e.clientX<edge.left+20)tabs.scrollLeft-=16;
  if(e.clientX>edge.right-20)tabs.scrollLeft+=16;
  const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.docTab');
  if(target!==drag.target){drag.target?.classList.remove('landing');drag.target=target;target?.classList.add('landing')}
 };
 d.pick.onpointercancel=()=>{drag?.target?.classList.remove('landing');drag=null};
 d.pick.onpointerup=()=>{
  const target=drag?.target;
  target?.classList.remove('landing');
  if(drag?.moved){
   const i=docs.findIndex(x=>x.node===target);
   if(i>=0)moveTab(d,i);
  }
 };
 d.pick.onclick=e=>{if(!e.detail||!drag?.moved)select(d);drag=null};
}
function markedLines(d){
 return (d.bookmarks||[]).map(b=>b.find()?.line).filter(Number.isInteger).sort((a,b)=>a-b);
}
function markLine(d,n){
 (d.bookmarks??=[]).push(d.doc.setBookmark({line:n,ch:0},{insertLeft:true}));
}
function toggleMark(){
 const n=cm.getCursor().line;
 const b=current.bookmarks?.find(m=>m.find()?.line===n);
 if(b)b.clear();else markLine(current,n);
 current.bookmarks=current.bookmarks.filter(m=>m.find());
 cm.refresh();changed();report((b?'☆ ':'★ ')+(n+1));
}
function openLine(d,n,ch=0){
 menu.close();if(current!==d)select(d);go(n+1,ch);
}
function bookmarks(){
 sheet(tr('Bookmarks'));
 btn(menu,'★ '+tr('Line')+' '+(cm.getCursor().line+1),()=>{menu.close();toggleMark()});
 for(const d of docs)for(const n of markedLines(d)){
  btn(menu,d.name+' · '+(n+1)+'  '+d.doc.getLine(n).trim().slice(0,55),()=>openLine(d,n)).className='lineHit';
 }
}
function globalFind(){
 sheet(tr('Search all tabs'));
 const input=field(menu,'Find');input.className='tabFilter';
 const results=make(menu,'div');
 let revision=0;
 input.oninput=()=>{
  const query=input.value.toLowerCase(),id=++revision;
  results.replaceChildren();if(!query)return;
  let i=0,n=0,hits=0;
  function scan(){
   if(id!==revision||!results.isConnected||!menu.open)return;
   const until=performance.now()+6;
   while(i<docs.length&&performance.now()<until){
    const d=docs[i],line=n++;
    if(line>=d.doc.lineCount()){i++;n=0;continue}
    const value=d.doc.getLine(line),ch=value.toLowerCase().indexOf(query);
    if(ch<0)continue;
    btn(results,d.name+' · '+(line+1)+'  '+value.slice(Math.max(0,ch-24),ch+65),()=>openLine(d,line,ch)).className='lineHit';
    if(++hits%150===0){
     const more=btn(results,tr('Show more'),()=>{more.remove();scan()});return;
    }
   }
   if(i<docs.length)requestAnimationFrame(scan);
   else if(!hits)make(results,'p',tr('No matches'));
  }
  scan();
 };
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)results.querySelector('button')?.click()};input.focus();
}
function outline(){
 sheet(tr('Structure')+' · '+current.mode);
 const d=current,root=make(menu,'div','','outline');
 if(d.mode==='TXT'){make(root,'p',tr('Choose JSON or YAML to validate.'));return}
 const stack=[{level:-1,body:root}],json=d.mode==='JSON';
 let depth=0,count=0,n=0,scalar=-1,limit=400,tokens;
 function entry(level,name,line,ch){
  while(stack.length>1&&stack.at(-1).level>=level)stack.pop();
  const parent=stack.at(-1);
  if(!parent.body){
   parent.body=make(parent.node,'div');
   parent.fold.hidden=false;parent.fold.onclick=()=>{
    parent.body.hidden=!parent.body.hidden;parent.fold.textContent=parent.body.hidden?'▸':'▾';
   };
  }
  const node=make(parent.body,'section'),row=make(node,'div','','branch');
  const fold=btn(row,'▾',()=>{},tr('Fold'));fold.hidden=true;
  btn(row,name+' · '+(line+1),()=>openLine(d,line,ch));
  stack.push({level,node,fold});count++;
 }
 function batch(){
  if(!menu.open||!root.isConnected)return;
  const until=performance.now()+8;
  while((tokens||n<d.doc.lineCount())&&performance.now()<until){
   if(json){
    // Retain the iterator between frames, including for single-line JSON.
    if(!tokens)tokens=d.doc.getLine(n++).matchAll(/"(?:\\.|[^"\\])*"\s*:?|[{}\[\]]/g);
    const t=tokens.next().value;
    if(!t){tokens=null;continue}
    const token=t[0];
    if(token.endsWith(':'))entry(depth,token.slice(1,token.lastIndexOf('"')),n-1,t.index);
    else if(token==='{'||token==='[')depth++;
    else if(token==='}'||token===']')depth=Math.max(0,depth-1);
   }else{
    const line=n++,text=d.doc.getLine(line);
    if(!text.trim()||text.trimStart().startsWith('#'))continue;
    if(text.search(/\S/)>scalar&&scalar>=0)continue;
    scalar=-1;
    const m=text.match(/^(\s*)(?:-\s+)?("(?:\\.|[^"\\])*"|'[^']*'|[^:#][^:]*?):(?:\s|$)/);
    if(m){entry(m[1].length,m[2],line,m[1].length);if(/:\s*[|>]/.test(text))scalar=m[1].length}
   }
   if(count>=limit&&(tokens||n<d.doc.lineCount())){
    const more=btn(root,tr('Show more'),()=>{more.remove();limit+=400;batch()});return;
   }
  }
  if(tokens||n<d.doc.lineCount())requestAnimationFrame(batch);
  else if(!count)make(root,'p',tr('No matches'));
 }
 batch();
}
function minimap(){
 sheet(tr('Minimap'));
 const canvas=make(menu,'canvas','','codeMap'),lines=cm.lineCount();
 canvas.width=560;canvas.height=840;
 const ctx=canvas.getContext('2d'),colors=getComputedStyle(menu);

 const scroll=cm.getScrollInfo(),start=cm.lineAtHeight(scroll.top,'local'),end=cm.lineAtHeight(scroll.top+scroll.clientHeight,'local');
 const y=n=>n*canvas.height/lines;
 ctx.fillStyle=colors.getPropertyValue('--brand');ctx.globalAlpha=.25;
 ctx.fillRect(0,y(start),560,Math.max(5,y(end-start+1)));ctx.globalAlpha=1;
 ctx.fillStyle=colors.getPropertyValue('--ink');
 for(let i=0;i<Math.min(lines,420);i++){
  const n=Math.floor(i*lines/Math.min(lines,420)),value=cm.getLine(n).slice(0,140);
  for(const w of value.matchAll(/\S+/g))ctx.fillRect(w.index*4,y(n),w[0].length*4,1.5);
 }
 ctx.fillStyle=colors.getPropertyValue('--brand');
 for(const n of markedLines(current))ctx.fillRect(0,y(n),560,3);
 const jump=make(menu,'input');jump.type='range';jump.min=1;jump.max=lines;jump.value=start+1;jump.ariaLabel=tr('Line');
 const target=btn(menu,'',()=>openLine(current,+jump.value-1));
 const preview=()=>target.title=target.ariaLabel=target.textContent=tr('Go to')+' '+jump.value+' · '+cm.getLine(+jump.value-1).slice(0,35);
 jump.oninput=preview;preview();
 canvas.onclick=e=>{
  jump.value=1+Math.floor((e.clientY-canvas.getBoundingClientRect().top)/canvas.clientHeight*lines);
  target.click();
 };
}
const times=make(document.createElement('div'),'div','','inkTimes');
inkIdle.after(times);
function timerSettings(){
 times.hidden=!prefs.inkIdle;times.replaceChildren();
 for(const [key,title,value] of [['dimSeconds',tr('Dim'),dimTime()],['blackSeconds',tr('Black screen'),blackTime()]]){
  const row=make(times,'label',title+' · mm:ss'),select=make(row,'select');
  for(const n of [30,60,90,120,180,300,600,900,1800]){
   if(key==='blackSeconds'?n<=dimTime():n>=blackTime())continue;
   select.add(new Option(Math.floor(n/60)+':'+String(n%60).padStart(2,'0'),n));
  }
  select.value=value;
  select.onchange=()=>{prefs[key]=+select.value;settings();timerSettings();monitorIdle()};
 }
}
live(timerSettings);

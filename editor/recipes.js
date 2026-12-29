const copyPreset=data=>JSON.parse(JSON.stringify(data));
const types={keep:'Keep containing',exclude:'Exclude containing',replace:'Replace',trim:'Trim spaces',empty:'Remove blank lines',unique:'Duplicates',sort:'Natural sort'};
const formats=['TXT','JSON','YAML'];
function validRecipe(r){
 return r&&['original',...formats].includes(r.output)&&Array.isArray(r.steps)&&r.steps.length>0&&r.steps.length<=20&&
  r.steps.every(s=>s&&typeof s.type==='string'&&Object.prototype.hasOwnProperty.call(types,s.type)&&[s.a,s.b].every(v=>typeof v==='string'&&v.length<=100)&&
   (s.type!=='unique'||(['first','last'].includes(s.a)&&['exact','fold','key'].includes(s.b)))&&
   (s.type!=='replace'||s.a)&&(!['keep','exclude'].includes(s.type)||s.a.replaceAll('|','').trim()));
}
function choice(parent,entries,value,title,change){
 const sel=make(parent,'select');sel.ariaLabel=title;
 for(const [id,label] of entries)make(sel,'option',label).value=id;
 sel.value=value;sel.onchange=()=>change(sel.value);
 return sel;
}
function editField(parent,title,value,change,max=100){
 const field=make(parent,'input');field.type='text';field.placeholder=field.ariaLabel=title;
 field.autocomplete='off';field.spellcheck=false;field.maxLength=max;field.value=value;
 field.oninput=()=>change(field.value);
 return field;
}
const memoryLibrary={};
function library(parent,kind,getData,loadData){
 const recipes=kind==='recipes',id=key+'.'+kind;
 const valid=data=>recipes?validRecipe(data):data&&formats.includes(data.mode)&&typeof data.text==='string'&&data.text.length<=200000;
 const group=make(parent,'details','','library');make(group,'summary',recipes?tr('Presets'):tr('Templates'));
 const note=make(group,'small',enabled()?tr('Stored locally, unencrypted'):tr('Memory only'));
 const name=editField(group,tr('Name'),'',()=>{},60);
 const row=make(group,'div','','flowRow'),status=make(group,'small'),items=make(group,'div');
 parent.addEventListener('input',()=>{status.textContent=''});
 parent.addEventListener('click',e=>{if(!group.contains(e.target))status.textContent=''});
 status.role='status';
 function read(){
  const data=enabled()?JSON.parse(localStorage.getItem(id)||'[]'):memoryLibrary[id]||[];
  if(!Array.isArray(data)||data.some(x=>!x||typeof x.name!=='string'||!valid(x.data)))throw Error();
  return data;
 }
 function write(data){
  const json=JSON.stringify(data);
  if(data.length>50||json.length>1000000)throw Error();
  if(enabled())localStorage.setItem(id,json);else memoryLibrary[id]=data;
  render();
 }
 function safe(fn){try{fn()}catch{status.textContent=tr('⚠ Not saved')}}
 function storeItem(){
  const title=name.value.trim(),data=getData();
  if(!title||!valid(data)){status.textContent=tr('Check name and fields');return}
  safe(()=>{
   const all=read(),i=all.findIndex(item=>item.name===title);
   if(i!==-1){
    const confirm=btn(status,tr('Confirm')+' · '+title,()=>safe(()=>{
     const latest=read();
     write([...latest.filter(item=>item.name!==title),{name:title,data}]);
     status.textContent='✓ '+title;
    }));
    status.replaceChildren(confirm);return;
   }
   write([...all,{name:title,data}]);status.textContent='✓ '+title;
  });
 }
 btn(row,tr('Save copy'),storeItem);
 if(recipes){
  btn(row,tr('Export JSON'),()=>{
   const data=getData();
   if(!valid(data)){status.textContent=tr('Check name and fields');return}
   save('list-preset.json',JSON.stringify({version:1,name:name.value.trim(),data},null,2));
  });
  const file=make(group,'input');file.type='file';file.accept='.json';file.hidden=true;
  btn(row,tr('Import JSON'),()=>file.click());
  file.onchange=async()=>{
   const f=file.files[0];file.value='';if(!f)return;
   try{
    if(f.size>65536)throw Error();
    const obj=JSON.parse(await f.text());
    if(obj.version!==1||typeof obj.name!=='string'||obj.name.length>60||!validRecipe(obj.data))throw Error();
    if(!group.isConnected)return;
    name.value=obj.name;
    loadData({output:obj.data.output,steps:obj.data.steps.map(s=>step(s.type,s.a,s.b))});
    status.textContent='✓ '+f.name;
   }catch{status.textContent=tr('Invalid preset')}
  };
 }
 function render(){
  items.replaceChildren();
  for(const item of read()){
   const r=make(items,'div','','flowRow');
   btn(r,item.name,()=>{name.value=item.name;loadData(copyPreset(item.data));status.textContent='';group.open=false});
   if(recipes)btn(r,'▶',()=>{name.value=item.name;group.open=false;loadData(copyPreset(item.data),true)},tr('Preview'));
   btn(r,'×',()=>{
    status.replaceChildren();
    btn(status,tr('Delete')+' · '+item.name,()=>safe(()=>{
     write(read().filter(x=>x.name!==item.name));status.textContent='';
     if(name.value===item.name)name.value='';
    }));
   },tr('Delete'));
  }
 }
 safe(render);
 return {group,name,note};
}
function batchTools(initial,selectedPath){
 sheet(tr('Batch processing'));menu.dataset.screen='batch';
 const root=make(menu,'div','','flow'),runner=jobRunner();
 let config=initial||{steps:[step('trim'),step('empty'),step('unique','first','exact')],output:'original'};
 const sources=docs.map(d=>({d,mode:d.mode,name:d.name,on:d===current,path:d===current?selectedPath:null}));
 let epoch=0;
 function invalidate(){
  epoch++;runner.stop();results.replaceChildren();run.disabled=false;stop.hidden=true;
  const selected=sources.filter(x=>x.on);
  // Approximate UTF-16 copies, intermediate strings, retained results and row metadata.
  let cost=0;
  for(const source of selected){
   if(source.bytes===undefined){
    const doc=source.d.doc;
    source.bytes=doc.lineCount()*160;
    doc.eachLine(line=>{source.bytes+=line.text.length*16});
   }
   cost+=source.bytes;
  }
  estimate.textContent=selected.length+' · '+tr('Estimated memory')+' ≈ '+Math.max(0,Math.ceil(cost/1048576))+' MiB';
  estimate.className=cost>32000000||selected.length>20?'heavy':'';
  if(cost>32000000||selected.length>20)estimate.textContent+=' · '+tr('Large batch');
  run.disabled=!selected.length||selected.length>20;
 }
 const sourceList=make(root,'details');sourceList.open=true;
 make(sourceList,'summary',tr('Tabs')+' · '+sources.length+' (1–20)');
 const all=check(sourceList,tr('All'),sources.length===1,v=>{
  for(const s of sources)s.box.checked=s.on=v;
  invalidate();
 });
 for(const s of sources){
  const block=make(sourceList,'div');
  s.box=check(block,s.name,s.on,v=>{s.on=v;all.checked=sources.every(x=>x.on);invalidate()});
  s.paths=make(block,'div');
 }
 const estimate=make(root,'small');
 library(root,'recipes',()=>copyPreset(config),(data,go)=>{
  config=data;draw();invalidate();if(go&&!run.disabled)run.click();
 });
 const editor=make(root,'div','','steps');
 function draw(){
  editor.replaceChildren();
  config.steps.forEach((s,i)=>{
   const card=make(editor,'div','','flowCard'),head=make(card,'div','','flowRow');
   make(head,'strong',(i+1)+' · '+tr(types[s.type]));
   const move=delta=>{
    config.steps.splice(i,1);if(delta)config.steps.splice(i+delta,0,s);
    draw();invalidate();
   };
   btn(head,'↑',()=>move(-1),tr('Previous')).disabled=i===0;
   btn(head,'↓',()=>move(1),tr('Next')).disabled=i===config.steps.length-1;
   btn(head,'×',()=>move(0),tr('Delete'));
   if(['keep','exclude','replace'].includes(s.type)){
    editField(card,tr('Find'),s.a,v=>{s.a=v;invalidate()});
    if(s.type==='replace')editField(card,tr('Replace with'),s.b,v=>{s.b=v;invalidate()});
    else make(card,'small',tr('Separate with |'));
   }
   if(s.type==='unique'){
    choice(card,[['first',tr('Keep first')],['last',tr('Keep last')]],s.a,tr('Duplicates'),v=>{s.a=v;invalidate()});
    choice(card,[['exact',tr('Exact')],['fold',tr('Ignore case and outer spaces')],['key',tr('Key before =')]],s.b,tr('Match case'),v=>{s.b=v;invalidate()});
   }
  });
  const row=make(editor,'div','','flowRow');
  const pick=choice(row,Object.entries(types).map(([k,v])=>[k,tr(v)]),'keep',tr('Tools'),()=>{});
  btn(row,'＋ '+tr('Add step'),()=>{
   config.steps.push(pick.value==='unique'?step('unique','first','exact'):step(pick.value));
   draw();invalidate();
  }).disabled=config.steps.length>=20;
  const formatRow=make(editor,'div','','flowRow');make(formatRow,'strong',tr('Format'));
  choice(formatRow,[['original',tr('Original')],...formats.map(m=>[m,m])],config.output,tr('Format'),v=>{config.output=v;invalidate()});
 }
 const controls=make(root,'div','','flowRow');
 const stop=btn(controls,tr('Cancel'),invalidate),run=btn(controls,tr('Preview'),preview);
 const results=make(root,'div','','results');
 draw();invalidate();
 async function preview(){
  invalidate();
  const ticket=epoch,selected=sources.filter(s=>s.on),ready=[],reports=[];
  if(!validRecipe(config))return make(results,'p',tr('Check name and fields'));
  run.disabled=true;stop.hidden=false;
  const progress=make(results,'strong');progress.role='status';
  let total=0,reportSize=0;
  for(const [i,s] of selected.entries()){
   progress.textContent=(i+1)+' / '+selected.length+' · '+s.name;
   const section=make(results,'div','','flowCard');make(section,'strong',s.name);
   const fail=reason=>{make(section,'p',reason,'heavy');reports.push({name:s.name,error:reason})};
   if(!docs.includes(s.d)){fail(tr('Text changed. Retry.'));continue}
   const text=s.d.doc.getValue();
   if(text.length>2000000){fail(tr('Select a smaller section'));continue}
   const r=await runner.run({text,mode:s.mode,path:s.path,...config});
   if(!r||ticket!==epoch)return;
   if(r.error){fail(tr(r.error));continue}
   if(r.choices){
    fail(tr('Choose a list'));
    s.paths.replaceChildren();
    choice(s.paths,[['',tr('Choose a list')],...r.choices.map(([path,n])=>[path,path+' · '+n])],'',tr('List tools'),v=>{s.path=v;invalidate()});
    continue;
   }
   total+=r.result.length;reportSize+=r.events.reduce((n,e)=>n+e.before.length+(e.after?.length||0)+100,0);
   if(total>6000000||reportSize>12000000){
    results.replaceChildren();make(results,'p',tr('Large batch'),'heavy');
    run.disabled=false;stop.hidden=true;return;
   }
   const {result,sample,...report}=r;
   reports.push({name:s.name,...report});
   make(section,'p',r.path+' · '+r.before+' → '+r.after+' · '+r.format);
   for(const stat of r.summary)make(section,'small',tr(types[stat.type])+' · '+stat.before+' → '+stat.after+' · Δ '+stat.changed);
   if(r.events.length){
    const details=make(section,'details');make(details,'summary',tr('Report')+' · '+r.events.length);
    let at=0;
    const more=btn(details,tr('Show more'),()=>{
     for(const e of r.events.slice(at,at+30)){
      const line=make(details,'pre','#'+e.item+' · '+tr(types[e.type])+'\n'+e.before.slice(0,400)+' → '+(e.after===null?'×':e.after.slice(0,400)));
      details.insertBefore(line,more);
     }
     at+=30;more.hidden=at>=r.events.length;
    });
    details.ontoggle=()=>{if(details.open&&!at)more.click()};
   }
   if(!result.trim()){make(section,'p',tr('No matches'));continue}
   make(section,'pre',sample);
   const filename=s.name.replace(/\.(json|ya?ml|txt)$/i,'')+'-result.'+r.format.toLowerCase();
   btn(section,'↓ '+filename,()=>save(filename,result));
   ready.push({name:s.name,result,format:r.format});
  }
  progress.textContent=tr('Result')+' · '+ready.length+' / '+selected.length;
  run.disabled=false;stop.hidden=true;
  make(results,'small',tr('Reports include original values'));
  btn(results,tr('Report')+' ↓ JSON',()=>save('report.json',JSON.stringify(reports)));
  if(ready.length){
   btn(results,tr('Export JSON'),()=>save('results.json',JSON.stringify(ready)));
   btn(results,tr('Open result in new tab')+' · '+ready.length,()=>{
    if(selected.some(s=>!docs.includes(s.d)))return invalidate();
    openResults(ready);
   });
  }
  results.scrollIntoView({block:'start'});
 }
}

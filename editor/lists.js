// Reuse the bundled parser offline, including in file:// and Android builds.
const parserSource=document.currentScript.textContent.split('/* yaml-worker-start */')[1].split('/* yaml-worker-end */')[0];
function jobRunner(){
 let cancel=()=>{};
 function stop(){cancel()}
 function cleanup(){
  stop();menu.removeEventListener('reset-view',cleanup);menu.removeEventListener('close',closed);
 }
 function closed(){if(!menu.open)cleanup()}
 menu.addEventListener('reset-view',cleanup);menu.addEventListener('close',closed);
 function run(data){
  stop();
  return new Promise(resolve=>{
   let worker,url,timer;
   function finish(result){
    clearTimeout(timer);worker?.terminate();if(url)URL.revokeObjectURL(url);
    cancel=()=>{};resolve(result);
   }
   cancel=()=>finish(null);
   try{
    url=URL.createObjectURL(new Blob([parserSource,'\n;(',listWorker.toString(),')()'],{type:'text/javascript'}));
    worker=new Worker(url);
    worker.onmessage=e=>finish(e.data);
    worker.onerror=e=>{e.preventDefault();finish({error:'Worker unavailable'})};
    timer=setTimeout(()=>finish({error:'Select a smaller section'}),20000);
    worker.postMessage({...data,locale:lang()});
   }catch{finish({error:'Worker unavailable'})}
  });
 }
 return {run,stop};
}
function openResults(results){
 menu.close();
 for(const {name,result,format} of results){
  const stem=name.replace(/\.(json|ya?ml|txt)$/i,''),ext=format.toLowerCase();
  let n=1;
  while(docs.some(d=>d.name===stem+'-'+n+'.'+ext))n++;
  add(result,stem+'-'+n+'.'+ext,format,undefined,true,true);
 }
 select(docs.at(-results.length));
}
const step=(type,a='',b='')=>({type,a,b});
async function listTools(){
 const source=current,selection=cm.getSelection(),text=selection||cm.getValue(),mode=selection?'TXT':source.mode;
 sheet(tr('List tools'));menu.dataset.screen='lists';
 if(text.length>2000000)return make(menu,'p',tr('Select a smaller section'));
 const runner=jobRunner(),box=make(menu,'div','','listTools');
 const progress=make(box,'small',tr('Pending'));
 const info=await runner.run({text,mode});
 if(!info||!box.isConnected||!menu.open)return;
 if(info.error){
  progress.textContent=tr(info.error);
  if(info.error==='Syntax')btn(box,tr('Validate'),()=>{menu.close();validate()});
  return;
 }
 progress.remove();
 const input=make(box,'select');input.ariaLabel=tr('List tools');
 info.choices.forEach(([path,length])=>{
  make(input,'option',(selection?tr('Selection only'):mode==='TXT'?source.name:path)+' · '+length).value=path;
 });
 function field(title){
  const label=make(box,'label',title),el=make(label,'input');
  el.type='text';el.maxLength=100;el.autocomplete='off';el.spellcheck=false;return el;
 }
 make(box,'small',tr('Separate alternatives with |'));
 const include=field(tr('Keep containing')),exclude=field(tr('Exclude containing'));
 const pair=make(box,'div','','listPair');
 const find=field(tr('Find')),replacement=field(tr('Replace with'));
 pair.append(find.parentNode,replacement.parentNode);
 const unique=check(box,tr('Remove exact duplicates'),false,()=>{});
 const sort=check(box,tr('Natural sort'),false,()=>{});
 const output=make(box,'select');output.ariaLabel=tr('Format');
 for(const m of ['TXT','JSON','YAML'])make(output,'option',m);
 output.value=mode;
 const stats=make(box,'strong');stats.setAttribute('aria-live','polite');
 const sample=make(box,'pre');sample.dir='auto';
 let result,timer;
 const done=btn(box,tr('Open result in new tab'),()=>{
  if(done.disabled||current!==source)return;
  openResults([{...result,name:source.name}]);
 });
 function config(){
  const steps=[step('empty')];
  if(include.value)steps.push(step('keep',include.value));
  if(exclude.value)steps.push(step('exclude',exclude.value));
  if(find.value)steps.push(step('replace',find.value,replacement.value));
  if(unique.checked)steps.push(step('unique','first','exact'));
  if(sort.checked)steps.push(step('sort'));
  return {steps,output:output.value};
 }
 if(!selection)btn(menu,tr('Batch processing'),()=>batchTools(config(),input.value));
 async function update(){
  if(!box.isConnected||!menu.open)return;
  const r=await runner.run({text,mode,path:input.value,...config(),quick:true});
  if(!r)return;
  if(r.error){stats.textContent=tr(r.error);return}
  result=r;
  stats.textContent=r.before+' → '+r.after+' · '+tr('Preview')+' ('+Math.min(8,r.after)+')';
  sample.textContent=r.sample;
  done.disabled=!r.result.trim();
 }
 done.disabled=true;
 box.oninput=()=>{
  runner.stop();done.disabled=true;stats.textContent=tr('Pending');sample.textContent='';
  clearTimeout(timer);timer=setTimeout(update,180);
 };
 update();
}

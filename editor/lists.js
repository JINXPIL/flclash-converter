// Extract lists only. Never rewrite a parent configuration or reorder its routing rules.
function listTools(){
 const source=current, selection=cm.getSelection(), text=selection||cm.getValue();
 sheet(tr('List tools'));menu.dataset.screen='lists';
 if(text.length>2000000)return make(menu,'p',tr('Select a smaller section'));
 const box=make(menu,'div','','listTools');
 const lists=[];
 let limited=false;
 function collect(root){
  const seen=new Set(),queue=[[root,'$']];
  for(let i=0;i<queue.length&&lists.length<200;i++){
   const [obj,path]=queue[i];
   if(!obj||typeof obj!=='object'||seen.has(obj))continue;
   seen.add(obj);
   if(Array.isArray(obj)&&obj.length&&obj.every(v=>typeof v==='string')){
    lists.push({path,rows:obj});continue;
   }
   for(const k of Object.keys(obj)){
    if(queue.length>=30000||path.length>800){limited=true;break}
    if(obj[k]&&typeof obj[k]==='object')queue.push([obj[k],path+'.'+k.slice(0,100)]);
   }
  }
 }
 if(!selection&&source.mode!=='TXT'){
  try{collect(source.mode==='JSON'?JSON.parse(text):jsyaml.load(text,{schema:jsyaml.JSON_SCHEMA}))}
  catch{return btn(box,tr('Validate'),()=>{menu.close();validate()})}
  if(limited||lists.length>=200)return make(box,'p',tr('Select a smaller section'));
  if(!lists.length)return make(box,'p',tr('Select plain lines or open a string list'));
 }else lists.push({path:selection?tr('Selection only'):source.name,rows:text.split('\n').filter(v=>v.trim())});
 if(lists.some(l=>l.rows.length>50000||l.rows.reduce((n,v)=>n+v.length,0)>2000000))return make(box,'p',tr('Select a smaller section'));
 const input=make(box,'select');input.ariaLabel=tr('List tools');
 lists.forEach(({path,rows})=>make(input,'option',path+' · '+rows.length));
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
 for(const mode of ['TXT','JSON','YAML'])make(output,'option',mode);
 output.value=selection?'TXT':source.mode;
 const stats=make(box,'strong');stats.setAttribute('aria-live','polite');
 const sample=make(box,'pre');sample.dir='auto';
 let result='',timer;
 const done=btn(box,tr('Open result in new tab'),()=>{
  if(done.disabled||current!==source)return;
  const stem=source.name.replace(/\.(json|ya?ml|txt)$/i,''),ext=output.value.toLowerCase();
  let n=1;
  while(docs.some(d=>d.name===stem+'-'+n+'.'+ext))n++;
  menu.close();add(result,stem+'-'+n+'.'+ext,output.value,undefined,true);
 });
 const terms=field=>field.value.toLowerCase().split('|').map(s=>s.trim()).filter(Boolean);
 function update(){
  const rows=lists[input.selectedIndex].rows,yes=terms(include),no=terms(exclude);
  const seen=new Set(),out=[];
  let size=0,work=0;
  done.disabled=true;sample.textContent='';
  for(let row of rows){
   const lower=row.toLowerCase();
   if((yes.length&&!yes.some(s=>lower.includes(s)))||no.some(s=>lower.includes(s)))continue;
   if(find.value){
    const from=find.value,to=replacement.value;
    if(to.length>from.length){
     let at=0,growth=0;
     while((at=row.indexOf(from,at))!==-1){
      growth+=to.length-from.length;at+=from.length;
      if(size+growth>2000000){stats.textContent=tr('Select a smaller section');return}
     }
    }
    row=row.replaceAll(from,()=>to);
   }
   work+=row.length;
   if(work>4000000){stats.textContent=tr('Select a smaller section');return}
   if(unique.checked&&seen.has(row))continue;
   if(unique.checked)seen.add(row);
   size+=row.length+1;
   if(size>2000000||out.length>=50000){stats.textContent=tr('Select a smaller section');return}
   out.push(row);
  }
  if(sort.checked)out.sort(new Intl.Collator(lang(),{numeric:true}).compare);
  stats.textContent=rows.length+' → '+out.length+' · '+tr('Preview')+' ('+Math.min(8,out.length)+')';
  if(!out.length)return;
  const mode=output.value;
  if(mode==='TXT'&&out.some(s=>/[\r\n]/.test(s))){stats.textContent=tr('Use JSON or YAML for multiline values');return}
  result=mode==='JSON'?JSON.stringify(out,null,2):mode==='YAML'?jsyaml.dump(out,{schema:jsyaml.JSON_SCHEMA,lineWidth:-1}):out.join('\n');
  if(result.length>2000000){stats.textContent=tr('Select a smaller section');return}
  sample.textContent=out.slice(0,8).map(s=>s.slice(0,240).replace(/\n/g,'↵')).join('\n');
  done.disabled=!result.trim();
 }
 box.oninput=()=>{done.disabled=true;clearTimeout(timer);timer=setTimeout(update,180)};
 menu.addEventListener('reset-view',()=>clearTimeout(timer),{once:true});
 update();
}

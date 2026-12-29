// Self-contained worker. Only data crosses the boundary, never user-provided code.
function listWorker(){
 const limit='Select a smaller section',opts={schema:jsyaml.JSON_SCHEMA,lineWidth:-1};
 const guard=n=>{if(n>2000000)throw limit};
 function read(text,mode){
  guard(text.length);
  if(mode==='TXT')return [{path:'TXT',rows:text.split('\n')}];
  const root=mode==='JSON'?JSON.parse(text):jsyaml.load(text,opts);
  const seen=new Set(),queue=[[root,'$']],lists=[];
  for(let i=0;i<queue.length;i++){
   const [obj,path]=queue[i];
   if(!obj||typeof obj!=='object'||seen.has(obj))continue;
   seen.add(obj);
   if(Array.isArray(obj)&&obj.length&&obj.every(v=>typeof v==='string')){
    if(lists.length>=200)throw limit;
    lists.push({path,rows:obj});continue;
   }
   for(const k of Object.keys(obj)){
    if(!obj[k]||typeof obj[k]!=='object')continue;
    if(queue.length>=30000||path.length+k.length>800)throw limit;
    queue.push([obj[k],path+(/^[\w-]+$/.test(k)?'.'+k:'['+JSON.stringify(k)+']')]);
   }
  }
  if(!lists.length)throw 'Select plain lines or open a string list';
  return lists;
 }
 function process({text,mode,path,steps,output,locale,quick}){
  const lists=read(text,mode),choices=lists.map(l=>[l.path,l.rows.length]);
  if(!steps||(!path&&lists.length>1))return {choices};
  const source=path?lists.find(l=>l.path===path):lists[0];
  if(!source)throw 'Text changed. Retry.';
  const raw=source.rows;
  if(raw.length>50000)throw limit;
  guard(raw.reduce((n,v)=>n+v.length,0));
  let rows=raw.map((v,i)=>({v,i})),events=[],summary=[],budget=0;
  const collator=new Intl.Collator(locale,{numeric:true});
  for(const [index,{type,a,b}] of steps.entries()){
   const before=rows.length;
   let changed=0;
   const note=(r,value)=>{
    changed++;
    if(quick)return;
    budget+=r.v.length+(value?.length||0)+48;
    if(budget>6000000||events.length>=100000)throw limit;
    events.push({step:index+1,type,item:r.i+1,before:r.v,after:value??null});
   };
   if(type==='sort'){
    const previous=rows.slice();
    rows.sort((x,y)=>collator.compare(x.v,y.v));
    changed=rows.reduce((n,r,i)=>n+(r!==previous[i]),0);
   }else if(type==='unique'){
    const seen=new Set();
    if(a==='last')rows.reverse();
    rows=rows.filter(r=>{
     const eq=r.v.indexOf('='),name=eq>0?r.v.slice(0,eq).trim():'';
     const k=b==='fold'?r.v.trim().toLowerCase():b==='key'&&name?'key:'+name:'row:'+r.v;
     if(seen.has(k)){note(r);return false}
     seen.add(k);return true;
    });
    if(a==='last')rows.reverse();
   }else{
    const words=a.toLowerCase().split('|').map(s=>s.trim()).filter(Boolean);
    let size=0;
    rows=rows.filter(r=>{
     let v=r.v;
     if(type==='keep'||type==='exclude'){
      const lower=v.toLowerCase();
      if(words.length&&words.some(w=>lower.includes(w))!==(type==='keep')){note(r);return false}
     }else if(type==='trim')v=v.trim();
     else if(type==='empty'&&!v.trim()){note(r);return false}
     else if(type==='replace'&&a){
      if(b.length>a.length){
       let at=0,n=v.length;
       while((at=v.indexOf(a,at))!==-1){at+=a.length;n+=b.length-a.length;guard(size+n)}
      }
      v=v.replaceAll(a,()=>b);
     }
     size+=v.length;guard(size);
     if(v!==r.v){note(r,v);r.v=v}
     return true;
    });
   }
   summary.push({type,before,after:rows.length,changed});
  }
  const values=rows.map(r=>r.v),format=output==='original'?mode:output;
  if(format==='TXT'&&values.some(s=>/[\r\n]/.test(s)))throw 'Use JSON or YAML for multiline values';
  const result=!values.length?'':format==='JSON'?JSON.stringify(values,null,2):format==='YAML'?jsyaml.dump(values,opts):values.join('\n');
  guard(result.length);
  return {path:source.path,format,result,summary,events,before:raw.length,after:values.length,
   sample:values.slice(0,8).map(s=>s.slice(0,240).replace(/\n/g,'↵')).join('\n')};
 }
 self.onmessage=e=>{
  try{self.postMessage(process(e.data))}
  catch(err){self.postMessage({error:typeof err==='string'?err:'Syntax'})}
 };
}

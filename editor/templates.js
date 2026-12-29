// Templates are explicit local copies. Build typed values, never evaluate expressions.
function templateTools(){
 sheet(tr('Templates'));menu.dataset.screen='templates';
 const root=make(menu,'div','','flow');
 const countNodes=n=>1+n.children.reduce((sum,c)=>sum+countNodes(c),0);
 let mode=current?.mode||'JSON',model=null;
 const libraryUI=library(root,'templates',()=>apply.disabled?null:{mode,text:area.value},data=>{
  mode=fmt.value=data.mode;area.value=data.text;refresh();
 });
 libraryUI.group.open=true;
 const row=make(root,'div','','flowRow');
 const fmt=choice(row,formats.map(v=>[v,v]),mode,tr('Format'),v=>{mode=v;refresh()});
 btn(row,tr('New'),()=>{area.value=mode==='JSON'?'{}':mode==='YAML'?'{}':'';libraryUI.name.value='';refresh()});
 if(current)btn(row,tr('From editor'),()=>{
  if(current.doc.getValue().length>200000){message.textContent=tr('Select a smaller section');return}
  mode=fmt.value=current.mode;area.value=current.doc.getValue();libraryUI.name.value=current.name.slice(0,60);refresh();
 });
 const message=make(root,'small');message.role='status';
 const visual=make(root,'div','','visual');
 const src=make(root,'details');make(src,'summary',tr('Source text'));
 const area=make(src,'textarea');area.ariaLabel=tr('Document editor');area.spellcheck=false;area.maxLength=200000;
 area.value=mode==='TXT'?'':'{}';
 const apply=btn(root,tr('Open result in new tab'),()=>{
  if(apply.disabled)return;
  const result=instantiate();
  if(result.length>2000000){message.textContent=tr('Select a smaller section');return}
  openResults([{name:libraryUI.name.value.trim()||tr('Document ').trim(),format:mode,result}]);
 });
 const params=new Map();
 function instantiate(){
  return mode!=='TXT'?area.value:area.value.replace(/\{\{([^{}\n]{1,60})\}\}/g,(token,k)=>params.get(k)||token);
 }
 function parse(){
  return mode==='JSON'?JSON.parse(area.value):jsyaml.load(area.value,{schema:jsyaml.JSON_SCHEMA});
 }
 const kinds=['string','number','boolean','null','object','array'];
 function toNode(value,name,level,limits){
  if(level>12||++limits.count>250)throw Error();
  const type=value===null?'null':Array.isArray(value)?'array':typeof value;
  if(!kinds.includes(type)||type==='number'&&(!Number.isFinite(value)||(Number.isInteger(value)&&!Number.isSafeInteger(value))))throw Error();
  if(['array','object'].includes(type)&&Object.keys(value).length>250)throw Error();
  const children=['array','object'].includes(type)?Object.entries(value).map(([k,v])=>toNode(v,k,level+1,limits)):[];
  limits.size+=name.length+(type==='string'?value.length:0);
  if(limits.size>200000)throw Error();
  return {type,name,value:children.length?'':String(value),children,open:level<2};
 }
 function toValue(n){
  if(n.type==='array')return n.children.map(toValue);
  if(n.type==='object'){
   const fields=n.children.map(c=>[c.name,toValue(c)]);
   if(new Set(fields.map(([k])=>k)).size!==fields.length)throw Error();
   return Object.fromEntries(fields);
  }
  if(n.type==='null')return null;
  if(n.type==='boolean')return n.value==='true';
  if(n.type==='number'){
   if(!n.value.trim()||!Number.isFinite(Number(n.value))||(Number.isInteger(Number(n.value))&&!Number.isSafeInteger(Number(n.value))))throw Error();
   return Number(n.value);
  }
  return n.value;
 }
 function sync(){
  try{
   const value=toValue(model),text=mode==='JSON'?JSON.stringify(value,null,2):jsyaml.dump(value,{schema:jsyaml.JSON_SCHEMA,lineWidth:-1});
   if(text.length>200000)throw Error();
   area.value=text;apply.disabled=false;message.textContent=tr('Formatting removes comments.');
  }catch{message.textContent=tr('Check name and fields');apply.disabled=true;area.value=''}
 }
 function draw(){
  const total=countNodes(model);
  visual.replaceChildren();
  function item(parent,n,owner,level){
   const el=make(parent,'div','','flowCard'),head=make(el,'div','','flowRow');
   const group=['array','object'].includes(n.type);
   if(group)btn(head,n.open?'▾':'▸',()=>{n.open=!n.open;draw()},tr('Toggle current block'));
   if(owner?.type==='object')editField(head,tr('Name'),n.name,v=>{n.name=v;sync()},1000);
   if(owner?.type==='array')make(head,'strong','#'+(owner.children.indexOf(n)+1));
   choice(head,kinds.map(k=>[k,tr(k)]),n.type,tr('Format'),v=>{
    n.type=v;n.value=v==='number'?'0':v==='boolean'?'false':'';n.children=[];n.open=true;draw();sync();
   });
   if(owner)btn(head,'×',()=>{owner.children.splice(owner.children.indexOf(n),1);draw();sync()},tr('Delete'));
   if(group&&n.open){
    for(const c of n.children)item(el,c,n,level+1);
    const addField=btn(el,'＋ '+tr('New'),()=>{
     let i=n.children.length+1;
     while(n.children.some(c=>c.name==='field'+i))i++;
     n.children.push(toNode('','field'+i,0,{count:0,size:0}));draw();sync();
    });
    addField.disabled=level>=12||total>=250;
   }else if(n.type==='boolean')choice(el,[['true','true'],['false','false']],n.value,'boolean',v=>{n.value=v;sync()});
   else if(n.type==='string'||n.type==='number'){
    const value=make(el,'textarea');value.value=n.value;value.ariaLabel=n.name||n.type;value.rows=2;value.maxLength=200000;
    value.oninput=()=>{n.value=value.value;sync()};
   }
  }
  item(visual,model,null,0);
 }
 function refresh(){
  params.clear();visual.replaceChildren();message.textContent='';apply.disabled=false;
  if(mode==='TXT'){
   src.open=true;message.textContent='{{'+tr('Name')+'}}';
   for(const [,name] of area.value.matchAll(/\{\{([^{}\n]{1,60})\}\}/g)){
    if(params.has(name))continue;
    if(params.size>=100){message.textContent=tr('Select a smaller section');apply.disabled=true;break}
    params.set(name,'');editField(visual,name,'',v=>params.set(name,v),200);
   }
   apply.disabled=apply.disabled||!area.value.trim();return;
  }
  let parsed;
  try{parsed=parse();if(parsed===undefined)throw Error()}
  catch{src.open=true;message.textContent=tr('Syntax');apply.disabled=true;return}
  if(area.value.length>200000){message.textContent=tr('Select a smaller section');apply.disabled=true;return}
  try{model=toNode(parsed,'',0,{count:0,size:0});draw()}
  catch{src.open=true;message.textContent=tr('Select a smaller section')}
 }
 area.oninput=refresh;
 refresh();
}

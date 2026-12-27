// Keep a separate last choice for each brightness, including custom INCY themes.
const extraThemes=/* PALETTES */[];
function palettePair(builder,custom=()=>null){
 const meta=document.querySelector('meta[name="theme-color"]');
 const previousColor=meta?.content;
 const dark=builder?'dark':'default';
 const active=builder?'flclash_net_apptheme':'incy_t';
 const prefix=builder?'flclash_last_':'incy_last_';
 const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 const preset=id=>extraThemes.find(p=>p.id===id);
 const valid=id=>[dark,'aero','light'].includes(id)||preset(id)||(!builder&&(['dracula','cyberpunk'].includes(id)||custom(id)));
 function day(id){
   if(custom(id)){
     const color=custom(id).colors['--bg-card']||custom(id).colors['--bg-body'];
     if(/^#[a-f0-9]{6}$/i.test(color)){
       const [r,g,b]=color.slice(1).match(/../g).map(x=>parseInt(x,16));
       return r*299+g*587+b*114>=150000;
     }
   }
   return ['aero','light'].includes(id)||!!preset(id)?.day;
 }
 const saved=()=>valid(get(active))?get(active):dark;
 function choice(light){
   const id=get(prefix+(light?'light':'dark'));
   return valid(id)&&day(id)===light?id:light?'light':dark;
 }
 function show(id,manual=true){
   const root=document.documentElement;
   const wasInk=root.dataset.skin==='ink';
   if(preset(id))root.dataset.skin=id;else delete root.dataset.skin;
   if(meta)meta.content=id==='ink'?'#000000':previousColor;
   if(wasInk!==(id==='ink'))window.dispatchEvent(new Event('amoled-change'));
   const control=document.querySelector(builder?'[onclick="toggleAppTheme()"]':'#btnThemeToggle');
   if(control)control.textContent=day(id)?'🌙':'☀️';
   if(manual){
     put(active,id);
     put(prefix+(day(id)?'light':'dark'),id);
   }
 }
 return {valid,choice,saved,show,opposite:id=>choice(!day(id))};
}

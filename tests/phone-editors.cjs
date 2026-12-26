const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 for(const file of ['index.html','INCY_Tool.html']){
   const builder=file==='index.html',p=await browser.newPage({locale:'ru',isMobile:true,hasTouch:true,viewport:{width:328,height:690}});
   p.setDefaultTimeout(5000);
   await p.route('https://**',r=>r.abort());
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto(pathToFileURL(file).href);
   const editor=p.locator(builder?'#outputEditor':'#jsonEditor');
   for(const count of [1263,5000]){
    const height=await editor.evaluate((el,n)=>{
      const text=Array.from({length:n},(_,i)=>'  - sample-configuration-'+i+'.example,default').join('\n');
      if(el.isContentEditable)restoreOutputText(text);else el.value=text;
      el.dispatchEvent(new Event('input',{bubbles:true}));
      return el.clientHeight;
    },count);
    await p.waitForFunction(n=>lineNumbers.childElementCount===n,count);
    await editor.evaluate(el=>{el.focus();el.scrollTop=el.scrollHeight;el.scrollIntoView({block:'end'})});
    await p.keyboard.press('Control+a');
    const start=Date.now();
    await p.keyboard.press('Backspace');
    await p.waitForFunction(()=>lineNumbers.childElementCount===1);
    console.log(file,count,'height',height,'clear (ms)',Date.now()-start);
    if(process.env.BASELINE)continue;
    assert(height<=700);
    assert(Date.now()-start<2000,'clearing blocked for two seconds');
    assert.deepEqual(await editor.evaluate(el=>[el.value,el.scrollTop,lineNumbers.scrollTop]),['',0,0]);
    await p.evaluate(()=>window.scrollTo(0,0));
    await p.waitForFunction(()=>scrollY===0);
   }
   if(process.env.BASELINE){await p.close();continue}
   await p.tap('#studioBtn');
   await p.waitForSelector('#studio .CodeMirror');
   const metrics=()=>p.evaluate(()=>{const e=studio.querySelector('.CodeMirror');return [e.clientHeight,e.CodeMirror.defaultCharWidth(),studio.scrollWidth,studio.clientWidth]});
   const before=await metrics();
   await p.tap('#studioView');
   const track=p.locator('#studioFont');
   const bounds=await track.boundingBox();
   const cdp=await p.context().newCDPSession(p);
   const touch=(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x:bounds.x+x*bounds.width,y:bounds.y+bounds.height/2}]});
   await touch('touchStart',0.3);
   for(const x of [0.55,0.9,0.2]){
     await touch('touchMove',x);
     await p.waitForFunction(()=>parseFloat(getComputedStyle(studio.querySelector('.CodeMirror')).fontSize)===Number(studioFont.value));
     assert.deepEqual(await track.boundingBox(),bounds);
     if(x===0.9)assert(Number(await track.inputValue())>=20);
   }
   await touch('touchEnd');
   await track.fill('10');await p.waitForFunction(()=>getComputedStyle(studio.querySelector('.CodeMirror')).fontSize==='10px');
   assert.deepEqual(await track.boundingBox(),bounds);
   assert((await metrics())[1]<before[1]);
   await p.uncheck('#studioWrap');
   await p.tap('#studioView');
   await p.tap('#studioFocus');
   const after=await metrics();
   assert(after[0]>before[0]&&after[2]===after[3]);
   await p.setViewportSize({width:320,height:345});
   assert((await metrics())[0]>200);
   await p.reload();await p.tap('#studioBtn');
   await p.waitForFunction(()=>studio.querySelector('.CodeMirror')?.CodeMirror);
   assert.equal(await p.evaluate(()=>studio.querySelector('.CodeMirror').CodeMirror.getOption('lineWrapping')),false);
   assert.equal(await track.inputValue(),'10');
   assert.deepEqual(errors,[]);
   console.log(file,'phone controls passed');await p.close();
 }
 }finally{await browser.close()}
})();

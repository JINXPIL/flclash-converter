const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const builder of [true,false]){
   const file=builder?'index.html':'INCY_Tool.html';
   const p=await browser.newPage({locale:'ru',isMobile:true,hasTouch:true,viewport:{width:360,height:780}});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   p.setDefaultTimeout(4500);
   await p.route('https://**',r=>r.abort());
   await p.clock.install();
   const open=builder?'[data-i18n=btnTheme]':'#btnThemeBuilder';
   const close=builder?'.themeTop button':'#modalThemeBuilder .modal-header button';
   const skin=id=>builder?'[data-palette='+id+']':'#themesGrid [data-theme='+id+']';
   const black=async selector=>assert.equal(await p.locator(selector).first().evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(0, 0, 0)',selector);
   await p.goto(pathToFileURL(file).href);
   const meta=()=>p.getAttribute('meta[name=theme-color]','content'),original=await meta();
   await p.tap(open);await p.tap(skin('ink'));
   assert.equal(await meta(),'#000000');
   assert(!await p.isChecked('.inkIdle input'));
   await p.check('.inkIdle input');await p.tap(close);
   await p.clock.runFor(500);await p.clock.fastForward(91000);await p.mouse.click(100,150);
   assert(!await p.isVisible('#inkShield'));
   await p.reload();
   await black('body');await black(builder?'.container':'.card');
   await black(builder?'#outputEditor':'#jsonEditor');
   if(process.env.PREVIEW)await p.screenshot({path:'../amoled-'+file+'.png'});
   await p.tap('#studioBtn');
   await black('#studio');await black('#studio .CodeMirror');await black('#studio .CodeMirror-gutters');
   await p.clock.runFor(500);
   const dim=()=>p.evaluate(()=>document.documentElement.classList.contains('inkRest'));
   await p.clock.fastForward(91000);assert(await dim());
   await p.clock.fastForward(91000);await black('#inkShield');
   const target=await p.locator('.tabCount').boundingBox();
   await p.touchscreen.tap(target.x+10,target.y+10);
   assert(!await dim());assert(!await p.isVisible('#studioMenu'));
   await p.clock.fastForward(91000);assert(await dim());
   await p.keyboard.press('Escape');assert(!await dim());assert(await p.isVisible('#studio'));
   await p.tap('.tabCount');await black('#studioMenu');
   await p.clock.fastForward(91000);assert(await dim());
   await p.mouse.move(72,113);assert(!await dim());assert(await p.isVisible('#studioMenu'));
   await p.tap('#studioMenu .bar button');
   await p.clock.fastForward(91000);assert(await dim());
   await p.mouse.wheel(0,200);await p.waitForFunction(()=>!document.documentElement.classList.contains('inkRest'));
   await p.tap('.addTab');assert.equal(await p.locator('.docTab').count(),2);
   for(const [width,height] of [[320,680],[768,1024],[900,390],[1440,900]]){
    await p.setViewportSize({width,height});
    assert(await p.evaluate(()=>studio.scrollWidth<=studio.clientWidth+1&&studio.querySelector('.CodeMirror').clientHeight>80));
   }
   await p.locator('#studio .bar').first().locator('button').last().click();
   await p.click(open);await p.locator('.inkTimes select').first().selectOption('30');
   await p.locator('.inkTimes select').last().selectOption('60');await p.click(close);
   await p.reload();await p.clock.runFor(500);await p.clock.fastForward(31000);assert(await dim());
   await p.clock.fastForward(31000);await black('#inkShield');
   await p.keyboard.press('Escape');await p.click(open);await p.click(skin('light'));await p.click(close);
   await p.clock.fastForward(91000);assert(!await dim());
   assert.equal(await meta(),original);
   assert.deepEqual(errors,[]);console.log(file,'AMOLED passed');await p.close();
  }
 }finally{await browser.close()}
})();

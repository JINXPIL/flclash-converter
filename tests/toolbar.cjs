const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const width of [360,1280]){
   const p=await browser.newPage({locale:'ru',viewport:{width,height:820},isMobile:width<500,hasTouch:width<500});
   p.setDefaultTimeout(5000);
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.route('https://**',r=>r.abort());
   await p.goto(pathToFileURL('INCY_Tool.html').href);
   const click=q=>p.locator(q).first().click();
   await click('#btnThemeBuilder');
   await click('#themesGrid [data-theme='+(width<500?'synth':'lilac')+']');
   await p.evaluate(()=>document.querySelector('#modalThemeBuilder').classList.remove('active'));
   assert.equal(await p.locator('[data-incy-shell]').evaluate(e=>getComputedStyle(e).boxShadow),'none');
   await click('#moreTools');await click('#pinTools');
   await click('#btnWrapToggle');await click('#jsonEditor');
   const dock=p.locator('#extraTools');
   assert(await dock.isVisible());
   assert(await dock.evaluate(e=>e.getBoundingClientRect().bottom<=document.querySelector('.editor-workspace').getBoundingClientRect().top+1));
   await p.reload();await dock.waitFor();
   await click('#moreTools');assert(!await dock.isVisible());
   await p.reload();assert(!await dock.isVisible());
   await click('#moreTools');assert.equal(await p.getAttribute('#pinTools','aria-pressed'),'true');
   await click('#pinTools');await click('#foldTools');assert(!await dock.isVisible());
   await click('#studioBtn');await p.locator('.docTab').first().waitFor();
   await p.evaluate(()=>studio.querySelector('.CodeMirror').CodeMirror.setValue('test'));
   await p.waitForSelector('.docTab.edited');
   assert.equal(await p.locator('.docTab button').first().evaluate(e=>getComputedStyle(e,'::before').content),'""');
   assert.deepEqual(errors,[]);await p.close();console.log(width,'OK');
  }
 }finally{await browser.close()}
})()
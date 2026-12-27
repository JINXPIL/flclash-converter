const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const {presets}=require('../editor/palettes.cjs');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const builder of [true,false]){
   const file=builder?'index.html':'INCY_Tool.html';
   const p=await browser.newPage({locale:'ru',isMobile:true,hasTouch:true,viewport:{width:360,height:780},colorScheme:'dark'});
   p.setDefaultTimeout(4000);
   const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
   await p.route('https://**',r=>r.abort());
   const key=builder?'flclash_net_apptheme':'incy_t';
   const saved=()=>p.evaluate(k=>localStorage.getItem(k),key);
   const open=builder?'[data-i18n=btnTheme]':'#btnThemeBuilder';
   const select=id=>p.tap(builder?'[data-palette='+id+']':'#themesGrid [data-theme='+id+']');
   const toggle=()=>p.tap(builder?'[onclick="toggleAppTheme()"]':'#btnThemeToggle');
   const check=id=>p.waitForFunction(t=>document.documentElement.dataset.skin===t,id);
   await p.goto(pathToFileURL(file).href);
   await p.tap(open);
   for(const {id,colors} of presets){
     await select(id);await check(id);
     assert.equal(await saved(),id);
     assert.equal(await p.evaluate(()=>getComputedStyle(studio).getPropertyValue('--paper').trim()),colors['--bg-input']);
     assert(await p.locator(builder?'#themeModal .modal-content':'#modalThemeBuilder .modal-card').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   }
   await select('aero');await select('evil');
   await p.reload();await check('evil');
   if(process.env.PREVIEW){
    await p.waitForTimeout(500);
    await p.screenshot({path:'../evil-'+file+'.png'});
    await p.tap(open);await p.waitForTimeout(350);
    await p.screenshot({path:'../palette-'+file+'.png'});await p.reload();
   }
   await toggle();assert.equal(await saved(),'aero');
   await p.reload();await toggle();await check('evil');
   await p.tap(open);await select('sakura');await p.reload();await check('sakura');
   await p.tap('#studioBtn');
   await p.locator('#studio .bar').first().locator('button').nth(1).tap();
   await p.locator('#studioMenu input').first().check();
   await check('evil');assert.equal(await saved(),'sakura');
   await p.emulateMedia({colorScheme:'light'});await check('sakura');
   await p.emulateMedia({colorScheme:'dark'});await check('evil');
   await p.reload();await check('evil');assert.equal(await saved(),'sakura');
   await toggle();await check('sakura');
   await p.reload();await check('sakura');
   await p.setViewportSize({width:1280,height:840});
   await p.tap(open);
   if(builder){
     await p.locator('#theme-primary-color').evaluate(e=>{e.value='#126742';e.dispatchEvent(new Event('input'))});
     await p.tap('.themeTop button');await toggle();await check('evil');
     await toggle();await p.reload();await check('sakura');
     assert.equal(await p.inputValue('#theme-primary-color'),'#126742');
   }else{
     await p.fill('#newThemeName','My Sakura');
     await p.tap('[onclick="saveCustomThemeToCollection()"]');
     const custom=await saved();
     assert.match(custom,/^t_/);
     await p.reload();await toggle();await check('evil');await toggle();
     assert.equal(await saved(),custom);
     await p.tap(open);
     await p.tap('[data-del-theme="'+custom+'"]');
     await p.reload();await toggle();
     assert.equal(await saved(),'light');
   }
   assert.deepEqual(errors,[]);console.log(file,'theme pairs passed');await p.close();
  }
 }finally{await browser.close()}
})();

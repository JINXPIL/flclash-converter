const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const dir of ['build-android','build-incy']){
   const context=await browser.newContext({locale:'ru',viewport:{width:360,height:720}});
   await context.route('**/*',route=>{
     const u=new URL(route.request().url());
     if(u.hostname!=='appassets.androidplatform.net'||!/^\/(index\.html|yaml\.js|qr\.js|native\.js)$/.test(u.pathname))return route.abort();
     return route.fulfill({path:dir+'/assets'+u.pathname});
   });
   const url='https://appassets.androidplatform.net/index.html';
   const page=await context.newPage();
   page.setDefaultTimeout(5000);
   await page.goto(url);
   await page.evaluate(()=>window.dispatchEvent(new MessageEvent('message',{data:'studio:'+JSON.stringify([{name:'1.json',text:'{"foo":1}'},{name:'2.yaml',text:'name: test'}])})));
   await page.waitForSelector('#studio .tabs .docTab:nth-child(2)');
   await page.evaluate(()=>document.querySelector('.CodeMirror').CodeMirror.setValue('name: changed'));
   await page.waitForFunction(()=>document.querySelector('#studio .foot span:last-of-type').textContent.includes('✓'));
   const session=await context.newCDPSession(page);
   await Promise.race([session.send('Page.crash').catch(()=>{}),page.waitForEvent('crash')]);
   await page.close().catch(()=>{});
   const reopened=await context.newPage();
   reopened.setDefaultTimeout(5000);
   await reopened.goto(url);
   await reopened.click('#studioBtn');
   await reopened.waitForSelector('#studio .tabs .docTab:nth-child(2)');
   assert.equal(await reopened.evaluate(()=>document.querySelector('.CodeMirror').CodeMirror.getValue()),'name: changed');
   await reopened.keyboard.press('Control+g');
   await reopened.waitForSelector('#studio input[type=number]');
   await reopened.setViewportSize({width:1280,height:800});
   await reopened.locator('#studio .bar').first().locator('button').nth(1).click();
   await reopened.locator('#studioMenu input').nth(3).uncheck();
   assert.equal(await reopened.locator('[data-action=new]').count(),0);
   await context.close();
   console.log(dir,'shared files, renderer crash, recovery and toolbar passed');
  }
 }finally{await browser.close()}
})();

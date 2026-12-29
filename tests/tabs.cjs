const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const file of ['index.html','INCY_Tool.html'])for(const width of [320,1280]){
   const mobile=width===320;
   const page=await browser.newPage({locale:'ru',viewport:{width,height:720},hasTouch:mobile,isMobile:mobile});
   page.setDefaultTimeout(4000);
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.route('https://**',r=>r.abort());
   if(mobile)await page.addInitScript(()=>{localStorage.setItem('flclash_net_apptheme','aero');localStorage.setItem('incy_t','aero')});
   await page.goto(pathToFileURL(file).href);
   const click=async selector=>mobile?page.tap(selector):page.click(selector);
   const read=()=>page.evaluate(()=>studio.querySelector('.CodeMirror').CodeMirror.getValue());
   const tabs=page.locator('.docTab');
   await page.evaluate(()=>window.dispatchEvent(new CustomEvent('studio-files',{detail:[
    {name:'a'.repeat(100)+'.json',text:'{}'},{name:'base.yaml',text:'name: test'},{name:'sample.json',text:'{\n  "name": "Demo",\n  "items": [1, 2, 3]\n}'}
   ]})));
   await tabs.nth(2).waitFor();
   if(process.env.TABS_PREVIEW)await page.screenshot({path:'../tabs-'+width+'-'+file+'.png'});
   const last=await read();
   await click('.tabCount');
   await page.fill('.tabFilter','base');
   assert.equal(await page.locator('.docRow').count(),1);
   await click('.docRow button:last-child');
   assert.equal(await read(),last);
   await click('.reopenTab');
   assert.equal(await read(),'name: test');
   await page.evaluate(()=>studio.querySelector('.CodeMirror').CodeMirror.setValue('edited'));
   await click('.docTab.edited .tabClose');
   await click('#studioMenu button:first-of-type');
   assert.equal(await tabs.count(),3);
   await click('.docTab.edited .tabClose');
   await click('#studioMenu > button:last-child');
   assert.equal(await read(),last);
   await page.keyboard.press('Alt+Shift+t');
   assert.equal(await read(),'edited');
   await click('.addTab');
   assert.equal(await tabs.count(),4);
   await click('.tabCount');
   await click('.docRow:first-child button:first-child');
   assert.equal(await read(),'{}');
   assert(await page.evaluate(()=>[studio,...studio.querySelectorAll('.tabRail,.studio-tools')].every(e=>e.scrollWidth<=e.clientWidth+1)));
   assert(await page.evaluate(()=>{const a=studio.querySelector('.docTab .tabClose').getBoundingClientRect(),b=studio.querySelector('.tabs').getBoundingClientRect();return a.right<=b.right+1}));
   if(!mobile){
    await tabs.first().click({button:'middle'});
    assert.equal(await tabs.count(),3);
    await click('.reopenTab');
   }
   await page.waitForFunction(()=>studio.querySelector('.foot span:last-of-type').textContent.includes('✓'));
   await page.reload();await click('#studioBtn');
   await tabs.nth(3).waitFor();
   assert.equal(await read(),'{}');
   await click('.docTab.edited button:first-child');
   assert.equal(await read(),'edited');
   await click('.tabCount');
   await click('#studioMenu > button:last-child');
   assert.equal(await tabs.count(),5);
   assert.equal(await read(),'edited');
   await click('.tabCount');
   await click('.docRow:last-child button:nth-child(2)');
   await page.fill('#studioMenu input','duplicate.yaml');
   await click('#studioMenu > button:last-child');
   assert.equal(await tabs.last().locator('button').first().textContent(),'duplicate.yaml');
   for(let i=5;i>0;i--){
    await click('.docTab:has([aria-pressed=true]) .tabClose');
    if(await page.isVisible('#studioMenu'))await click('#studioMenu > button:last-child');
   }
   assert.equal(await tabs.count(),0);
   await page.waitForSelector('.emptyTabs');
   assert(!await page.isVisible('#studio .primary'));
   await click('.emptyTabs .recentDocs button');
   assert.equal(await tabs.count(),1);
   await page.evaluate(()=>{const cm=studio.querySelector('.CodeMirror').CodeMirror;cm.replaceRange('x',{line:0,ch:0});cm.undo()});
   assert.equal(await page.locator('.docTab.edited').count(),0);
   await click('.tabClose');
   assert.equal(await tabs.count(),0);
   await page.keyboard.press('Alt+Shift+t');
   assert.equal(await tabs.count(),1);
   await click('.tabClose');
   await click('.emptyTabs > button:first-of-type');
   assert.equal(await tabs.count(),1);
   assert.match(await tabs.first().textContent(),/1\./);
   assert.equal(await read(),'');
   await click('.addTab');
   await page.keyboard.press('Alt+p');
   await page.fill('.tabFilter','#1');
   await page.press('.tabFilter','Enter');
   assert.equal(await tabs.first().locator('button').first().getAttribute('aria-pressed'),'true');
   await page.keyboard.press('Alt+PageDown');
   assert.equal(await tabs.last().locator('button').first().getAttribute('aria-pressed'),'true');
   await click('.docTab:last-child .tabClose');await click('.tabClose');
   await page.waitForFunction(()=>studio.querySelector('.foot span:last-of-type').textContent.includes('✓'));
   await page.reload();await click('#studioBtn');
   await page.waitForSelector('.emptyTabs');assert.equal(await tabs.count(),0);
   assert.deepEqual(errors,[]);
   console.log(file,width,'passed');
   await page.close();
  }
 }finally{await browser.close()}
})();

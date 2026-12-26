const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 for(const file of ['index.html','INCY_Tool.html']){
  const page=await browser.newPage({locale:'ru',viewport:{width:320,height:710},isMobile:true,hasTouch:true});
  page.setDefaultTimeout(4000);
  const errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.log(file,e.message)});
  await page.route('https://**',r=>r.abort());
  const cm=fn=>page.evaluate('('+fn+')(document.querySelector("#studio .CodeMirror").CodeMirror)');
  const click=q=>page.locator(q).click();
  const act=async id=>{
   const target=page.locator('[data-action='+id+']');
   if(await target.isVisible())return target.click();
   await page.locator('#studio .bar').first().locator('button').first().click();
   await click('#studioMenu [data-command='+id+']');
  };
  const confirm=()=>page.locator('#studioMenu button').last().click();
  await page.goto(pathToFileURL(file).href);
  await click('#studioBtn');
  await act('new');
  await page.selectOption('#studio select','JSON');
  await cm(c=>c.setValue('{\n "a":"cat cats Cat",\n "b":12\n}'));
  await act('check');
  assert.match(await page.textContent('#studio .notice'),/✓/);
  await page.waitForSelector('#studio .cm-property');
  await act('fold');assert(await cm(c=>c.getAllMarks().length>0));await act('expand');
  await act('search');
  const fields=page.locator('#studio .wrap input');
  await fields.nth(0).fill('cat');await fields.nth(1).fill('dog');await fields.nth(3).check();
  await page.locator('#studio .wrap button').nth(3).click();await confirm();
  assert.match(await cm(c=>c.getValue()),/dog cats dog/);
  await act('goto');await page.fill('#studio input[type=number]','3');await page.press('#studio input[type=number]','Enter');
  assert.equal(await cm(c=>c.getCursor().line),2);
  await act('new');
  await page.selectOption('#studio select','YAML');
  await cm(c=>c.setValue('key: a\nkey: b'));
  await act('check');assert.match(await page.textContent('#studio .notice'),/2:1/);
  await page.locator('#studio .tabs .docTab button:first-child').nth(1).click();
  await page.waitForFunction(()=>document.querySelector('#studio .foot span:last-of-type').textContent.includes('✓'));
  await page.reload();await click('#studioBtn');
  await page.waitForSelector('#studio .tabs .docTab:nth-child(3)');
  assert.match(await cm(c=>c.getValue()),/dog cats dog/);
  assert(await page.evaluate(()=>studio.scrollWidth<=studio.clientWidth));
  await page.locator('#studio .bar').first().locator('button').nth(1).click();
  await page.locator('#studioMenu input').first().check();
  await page.locator('#studioMenu input').nth(1).check();
  await page.locator('#studioMenu button').first().click();
  await click('#studio .primary');await confirm();
  assert.match(await page.evaluate(()=>document.getElementById('jsonEditor')?.value??readOutputText()),/dog cats dog/);
  await page.evaluate(()=>window.dispatchEvent(new CustomEvent('studio-files',{detail:[{name:'file.json',text:'{"x":true}'}]})));
  await page.waitForSelector('#studio .tabs .docTab:nth-child(4)');
  assert.equal(await cm(c=>c.getValue()),'{"x":true}');
  assert.deepEqual(errors,[]);console.log(file,'passed');await page.close();
 }
 }finally{await browser.close()}
})();

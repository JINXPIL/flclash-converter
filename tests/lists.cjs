const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const file of ['index.html','INCY_Tool.html']){
   const p=await browser.newPage({locale:'ru',viewport:{width:340,height:670}});
   p.setDefaultTimeout(4000);
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.route('https://**',r=>r.abort());
   await p.goto(pathToFileURL(file).href);
   const json=JSON.stringify({other:['a'],items:['Test10','test3','Test2','Test2','test4 skip','other']});
   await p.evaluate(text=>dispatchEvent(new CustomEvent('studio-files',{detail:[
    {name:'items.yaml',text:'words:\n  - hello\n  - world'},
    {name:'items.json',text}
   ]})),json);
   const click=q=>p.locator(q).first().click();
   const open=async()=>{await click('#studio .bar button');await click('[data-command=lists]')};
   const read=()=>p.evaluate(()=>studio.querySelector('.CodeMirror').CodeMirror.getValue());
   await p.locator('.docTab').nth(1).waitFor();
   await open();
   const box=p.locator('.listTools'), fields=box.locator('input[type=text]');
   await box.locator('select').first().selectOption({index:1});
   for(const [i,s] of ['TEST|absent','skip','Test','test'].entries())await fields.nth(i).fill(s);
   await box.locator('input[type=checkbox]').first().check();
   await box.locator('input[type=checkbox]').last().check();
   await box.locator('pre',{hasText:'test10'}).waitFor();
   assert(await p.locator('#studioMenu').evaluate(e=>e.scrollWidth<=e.clientWidth));
   await click('.listTools button');
   assert.deepEqual(JSON.parse(await read()),['test2','test3','test10']);
   await click('.docTab:nth-child(2) button');
   assert.equal(await read(),json);
   await click('.docTab button');await open();
   await box.locator('select').last().selectOption('TXT');await click('.listTools button');
   assert.equal(await read(),'hello\nworld');
   await open();await fields.first().fill('missing');
   assert(await box.locator('button').isDisabled());
   await fields.first().fill('world');await click('.listTools button');
   assert.equal(await read(),'world');
   assert.deepEqual(errors,[]);await p.close();console.log(file,'lists OK');
  }
 }finally{await browser.close()}
})()

const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const file of ['index.html','INCY_Tool.html']){
   const p=await browser.newPage({locale:'ru',viewport:{width:1180,height:720}});
   p.setDefaultTimeout(4500);
   const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
   await p.route('https://**',r=>r.abort());
   const click=q=>p.click(q),act=async id=>{
    if(id==='new')return click('[data-action=new]');
    await p.locator('#studio .bar button').first().click();await click('[data-command='+id+']');
   };
   const last=()=>p.locator('#studioMenu button').last().click();
   const cm=fn=>p.evaluate('('+fn+')(document.querySelector("#studio .CodeMirror").CodeMirror)');
   const host=()=>p.evaluate(()=>document.querySelector('#outputEditor')?readOutputText():document.querySelector('#jsonEditor').value);
   await p.goto(pathToFileURL(file).href);
   const old=await host();
   await click('#studioBtn');await act('new');
   await p.selectOption('#studio select','JSON');
   await cm(c=>c.setValue('{"secret":123}'));
   await act('pretty');await last();
   assert.equal(await cm(c=>c.lineCount()),3);
   await act('rollback');await p.waitForFunction(()=>studio.querySelector('.CodeMirror').CodeMirror.lineCount()===1);
   await click('#studio .primary');
   await p.locator('#studioMenu button',{hasText:'Сравнить'}).click();
   await p.waitForSelector('#studioMenu .plus');
   assert.equal(await p.locator('#studioMenu .CodeMirror:visible').count(),2);
   assert(!await p.isVisible('#studioMenu .flip'));
   await p.setViewportSize({width:340,height:705});
   await click('#studioMenu .flip');assert.equal(await p.locator('#studioMenu .CodeMirror:visible').count(),1);
   await click('#studioMenu .flip');
   await p.locator('#studioMenu .CodeMirror').last().evaluate(n=>n.CodeMirror.setValue('{"secret":456}'));
   await last();await click('#studioMenu .accept');
   assert.equal(await host(),'{"secret":456}');
   await p.setViewportSize({width:1180,height:720});await click('#studioBtn');await act('rollback');
   await p.waitForTimeout(200);assert.equal(await host(),old);
   await act('checkpoint');await p.waitForSelector('.point');
   await click('.point button');await p.waitForSelector('.point button[aria-pressed=true]');
   await p.reload();await click('#studioBtn');await act('checkpoint');
   await p.waitForSelector('.point button[aria-pressed=true]');
   await p.locator('.point button',{hasText:'Сравнить'}).first().click();
   await click('#studioMenu .accept');
   assert.equal(await host(),'{"secret":456}');
   await act('status');await p.waitForSelector('#studioMenu .metrics');
   assert(!/secret|456\}/.test(await p.textContent('#studioMenu')));
   await click('#studioMenu .bar button');
   const before=await cm(c=>c.getValue());
   await p.evaluate(()=>dispatchEvent(new CustomEvent('studio-files',{detail:[{name:'big.yaml',text:'- a\n'.repeat(5100)}]})));
   await p.waitForSelector('#studioMenu .metrics');
   assert.match(await p.textContent('#studioMenu'),/5101/);
   await click('#studioMenu .bar button');
   assert.equal(await cm(c=>c.getValue()),before);
   assert.deepEqual(errors,[]);await p.close();console.log(file,'safety passed');
  }
 }finally{await browser.close()}
})();

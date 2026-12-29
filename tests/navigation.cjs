const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const file of ['index.html','INCY_Tool.html']){
   const p=await browser.newPage({locale:'ru',viewport:{width:1200,height:700}});
   const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
   p.setDefaultTimeout(4000);
   await p.route('https://**',r=>r.abort());
   const click=q=>p.locator(q).first().click();
   const menu=()=>click('#studio .bar button');
   const act=async id=>{await menu();await click('[data-command='+id+']')};
   const close=()=>click('#studioMenu .bar button');
   const tabs=p.locator('.docTab');
   const cm=fn=>p.evaluate('('+fn+')(studio.querySelector(".CodeMirror").CodeMirror)');
   const saved=()=>p.waitForFunction(()=>studio.querySelector('.foot span:last-of-type').textContent.includes('✓'));
   await p.goto(pathToFileURL(file).href);
   await p.evaluate(()=>dispatchEvent(new CustomEvent('studio-files',{detail:[
    {name:'a.yaml',text:'top:\n  secondary: true\n'+Array.from({length:1200},(_,i)=>'item'+i+': 123').join('\n')},
    {name:'b.json',text:'{\n "nested": {\n "needle": 13\n }\n}'}
   ]})));
   await tabs.nth(1).waitFor();
   await act('outline');await p.locator('.branch button',{hasText:'needle'}).click();
   assert.equal(await cm(c=>c.getCursor().line),2);
   await p.keyboard.press('Control+F2');
   await act('marks');await click('.lineHit');
   await act('allFind');await p.fill('.tabFilter','item828');await click('.lineHit');
   assert.equal(await cm(c=>c.getCursor().line),830);
   await act('outline');await p.locator('.branch button',{hasText:'secondary'}).click();
   assert.equal(await cm(c=>c.getCursor().line),1);
   await act('map');await p.locator('.codeMap').click({position:{x:50,y:110}});
   assert(await cm(c=>c.getCursor().line)>10);
   await tabs.first().locator('button').first().click({button:'right'});
   await click('#studioMenu > button');
   assert.match(await tabs.first().textContent(),/★/);
   await click('.tabClose');await close();assert.equal(await tabs.count(),2);
   const src=await tabs.first().boundingBox(),dst=await tabs.last().boundingBox();
   await p.mouse.move(src.x+12,src.y+15);await p.mouse.down();
   await p.mouse.move(dst.x+22,dst.y+15,{steps:10});await p.mouse.up();
   assert.match(await tabs.last().textContent(),/a.yaml/);
   await cm(c=>c.scrollTo(null,3000));await p.waitForTimeout(600);await saved();
   await p.reload();await click('#studioBtn');await tabs.last().waitFor();
   assert.match(await tabs.last().textContent(),/★/);
   assert(Math.abs(await cm(c=>c.getScrollInfo().top)-3000)<30);
   await act('marks');await click('.lineHit');assert.equal(await cm(c=>c.getCursor().line),2);
   await act('spaces');await p.fill('.tabFilter','Other');await click('#studioMenu > button');
   await p.waitForSelector('.emptyTabs');await click('.emptyTabs button');
   await cm(c=>c.setValue('test'));await saved();await p.reload();await click('#studioBtn');
   await tabs.first().waitFor();assert.equal(await cm(c=>c.getValue()),'test');
   await act('spaces');await click('.spaceList button');await tabs.nth(1).waitFor();
   assert.equal(await cm(c=>c.getCursor().line),2);
   await act('tabActions');assert(await p.locator('#studioMenu button',{hasText:'Закрыть остальные'}).isDisabled());await close();
   assert.equal(await tabs.count(),2); // the other document is pinned
   await p.setViewportSize({width:340,height:670});
   await click('.tabCount');await click('.docRow button:nth-child(3)');
   await p.waitForSelector('[data-screen=actions]');
   assert.deepEqual(errors,[]);await p.close();console.log(file,'navigation OK');
  }
  const p=await browser.newPage();await p.route('https://**',r=>r.abort());
  await p.addInitScript(()=>{window.calls=[];window.__TAURI_INTERNALS__={invoke:async(cmd,args)=>{
   if(cmd==='open_release_page'){calls.push(args.rules);if(!args.rules)throw Error('offline')}
   return [];
  }}});
  await p.goto(pathToFileURL('index.html').href);
  await p.click('#rulesVersion a');await p.click('#mihomoVersion a');
  assert.deepEqual(await p.evaluate(()=>calls),[true,false]);
  assert.match(await p.inputValue('#studioMenu input'),/mihomo\/releases/);
  console.log('desktop links OK');
 }finally{await browser.close()}
})();
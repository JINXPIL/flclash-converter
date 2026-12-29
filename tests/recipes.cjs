const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const file of ['index.html','INCY_Tool.html']){
   const p=await browser.newPage({locale:'ru',viewport:{width:360,height:720},hasTouch:true,isMobile:true});
   const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
   p.setDefaultTimeout(10000);
   await p.route('https://**',r=>r.abort());
   const click=q=>p.locator(q).first().click();
   const open=async id=>{await click('#studio .bar button');await click('[data-command='+id+']')};
   const read=()=>p.evaluate(()=>studio.querySelector('.CodeMirror').CodeMirror.getValue());
   const box=p.locator('.flow'),library=box.locator('.library');
   const action=(parent,text)=>parent.getByRole('button',{name:text,exact:true}).first().click();
   const name=library.locator('input[type=text]');
   await p.goto(pathToFileURL(file).href);
   await p.evaluate(()=>dispatchEvent(new CustomEvent('studio-files',{detail:[
    {name:'a.yaml',text:'words:\n  - hello\n  - Hello\n  - abc'},
    {name:'b.json',text:'["a","B"," A "," "]'}
   ]})));
   await p.locator('.docTab').nth(1).waitFor();
   await open('batch');
   await click('.flow input[type=checkbox]');
   const dup=box.locator('.steps .flowCard').last();
   await dup.locator('select').first().selectOption('last');await dup.locator('select').last().selectOption('fold');
   await click('.library summary');await name.fill('Batch 1');await action(library,'Сохранить как');
   await library.getByText('Batch 1',{exact:true}).waitFor();
   const [fileDL]=await Promise.all([p.waitForEvent('download'),action(library,'Экспорт JSON')]);
   const preset=JSON.parse(await fs.readFile(await fileDL.path(),'utf8'));
   assert.equal(preset.data.steps[2].a,'last');assert(!JSON.stringify(preset).includes('hello'));
   const importFile=async obj=>library.locator('input[type=file]').setInputFiles({name:'setup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(obj))});
   await importFile({version:1,name:'bad',data:{output:'TXT',steps:[{type:'eval',a:'',b:''}]}});
   await library.getByText('Некорректный набор обработки').waitFor();
   await importFile({...preset,name:'Imported'});
   await p.waitForFunction(()=>document.querySelector('.library input').value==='Imported');
   await action(box,'Предпросмотр');
   const results=box.locator('.results');
   await results.locator(':scope > button').last().waitFor();
   assert.equal(await results.locator('.flowCard').count(),2);
   assert.equal(await results.locator('pre').last().textContent(),'B\nA');
   await click('.results summary');
   await results.getByText(/#1 · Повторы/).waitFor();
   assert(await p.locator('#studioMenu').evaluate(e=>e.scrollWidth<=e.clientWidth));
   await click('.steps .flowCard:nth-child(2) button');
   assert.equal(await results.locator('button').count(),0);
   await action(box,'Предпросмотр');
   await results.locator(':scope > button').last().click();
   assert.equal(await p.locator('.docTab').count(),4);
   assert.equal(await read(),'- Hello\n- abc\n');
   await open('templates');
   await box.locator(':scope > .flowRow select').selectOption('JSON');
   await action(box.locator(':scope > .flowRow'),'Создать');
   await click('.visual button:last-child');
   await box.locator('.visual input').first().fill('color');
   await box.locator('.visual textarea').fill('blue');
   await name.fill('Colors');await action(library,'Сохранить как');
   await library.getByText('Colors',{exact:true}).waitFor();
   await click('.flow > button:last-child');
   assert.deepEqual(JSON.parse(await read()),{color:'blue'});
   await p.waitForTimeout(600);await p.reload();await click('#studioBtn');await p.locator('.docTab').first().waitFor();
   await open('templates');await action(library,'Colors');await click('.flow > button:last-child');
   assert.deepEqual(JSON.parse(await read()),{color:'blue'});
   await open('batch');await click('.library summary');await action(library,'Batch 1');
   assert.equal(await dup.locator('select').first().inputValue(),'last');
   await click('#studioMenu .bar button');
   await open('templates');
   await box.locator(':scope > .flowRow select').selectOption('TXT');
   await box.locator('details textarea').fill('theme=dark\nlang=en\ntheme={{color}}');
   await box.locator('.visual input').fill('light');
   await click('.flow > button:last-child');
   assert.equal(await read(),'theme=dark\nlang=en\ntheme=light');
   await open('batch');
   await dup.locator('select').first().selectOption('last');await dup.locator('select').last().selectOption('key');
   await action(box,'Предпросмотр');
   await results.locator(':scope > button').last().click();
   assert.equal(await read(),'lang=en\ntheme=light');
   assert.deepEqual(errors,[]);await p.close();console.log(file,'batch and templates OK');
  }
 }finally{await browser.close()}
})()

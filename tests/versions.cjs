// Run from the repository root with Chrome and playwright-core.
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const block=file=>fs.readFileSync(file,'utf8').split('<!-- version-panel -->')[1].split('<!-- /version-panel -->')[0];
assert.equal(block('index.html'),block('INCY_Tool.html'));
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const file of ['index.html','INCY_Tool.html']){
   const builder=file==='index.html';
   const p=await browser.newPage({locale:'ru',isMobile:true,hasTouch:true,viewport:{width:320,height:710}});
   const errors=[];
   p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
   p.setDefaultTimeout(4000);
   await p.route('https://**',r=>r.abort());
   await p.goto(pathToFileURL(file).href);
   const editor=p.locator(builder?'#outputEditor':'#jsonEditor');
   const text=()=>p.evaluate(b=>b?readOutputText():jsonEditor.value,builder);
   const open=async()=>{await p.click('#versionsBtn');await p.waitForFunction(()=>versions.querySelector('select').options.length>0)};
   const save=async()=>{
    await open();
    await p.fill('#vName','same');
    await p.click('#vSave');
    await p.waitForFunction(()=>versions.querySelector('[role=status]').textContent==='Сохранено');
    await p.click('#vClose');
   };
   const first='{\n  "Name": "A"\n}',second='{\n  "Name": "B"\n}';
   await editor.fill(first);await save();
   await editor.fill(second);await save();
   await p.reload();
   await editor.fill(second);
   await open();
   const a=p.locator('.source select').first();
   assert.equal(await a.locator('option').count(),4);
   await a.selectOption('v1');
   assert.equal(await p.locator('.minus').count(),1);
   assert.equal(await p.locator('.plus').count(),1);
   assert(await p.locator('#versions').evaluate(e=>e.scrollWidth<=e.clientWidth+1));

   const restore=async()=>{
    await p.click('#vRestore');
    await p.click('#vConfirm button:first-of-type');
    await p.waitForFunction(()=>versions.querySelector('[role=status]').textContent==='Восстановлено');
   };
   await restore();assert.equal(await text(),first);
   await restore();assert.equal(await text(),second);
   await p.locator('.source input').first().setInputFiles({name:'a.yaml',mimeType:'text/plain',buffer:Buffer.from('abc\n<svg onload=alert(1)>')});
   await p.waitForFunction(()=>versions.querySelector('[role=status]').textContent.includes('a.yaml'));
   assert.equal(await p.locator('.changes svg').count(),0);
   await p.locator('.source select').last().selectOption('paste');
   await p.locator('.source textarea').last().fill('abc\nxyz');
   await p.waitForFunction(()=>versions.querySelectorAll('.plus').length===1);
   assert.equal(await text(),second);
   await p.check('#vAuto');await p.click('#vClose');
   await editor.fill('automatic');
   await p.waitForTimeout(2100);await open();
   assert.equal(await p.locator('#vSummary').textContent(),'Одинаковые тексты');
   await p.uncheck('#vAuto');
   await a.selectOption('v1');
   await p.evaluate(()=>{window.originalDB=indexedDB.open;indexedDB.open=()=>{throw Error('quota')}});
   await p.click('#vRestore');await p.click('#vConfirm button:first-of-type');
   await p.waitForFunction(()=>versions.querySelector('[role=status]').textContent.includes('Не удалось'));
   assert.equal(await text(),'automatic');
   await p.evaluate(()=>indexedDB.open=window.originalDB);
   await p.click('#vClear');await p.click('#vConfirm button:first-of-type');
   await p.waitForFunction(()=>versions.querySelector('select').options.length===2);
   await p.click('#vClose');
   await p.setViewportSize({width:1280,height:800});
   await p.click(builder?'#focusConfig':'#btnToggleFs');
   await open();
   await p.evaluate(async()=>{
    for(let i=0;i<32;i++){
     document.getElementById('vSave').click();
     while(document.getElementById('vSave').disabled)await new Promise(r=>setTimeout(r,5));
    }
   });
   assert.equal(await a.locator('option').count(),32);
   await p.click('#vDelete');
   await p.click('#vConfirm button:first-of-type');
   await p.waitForFunction(()=>versions.querySelector('select').options.length===31);
   assert.equal(await text(),'automatic');
   await p.click('#vClose');
   if(!builder){
    await p.evaluate(()=>localStorage.setItem('incy_history',JSON.stringify([{id:88,name:'Legacy',content:'{}'}])));
    await open();
    await a.selectOption('p88');
    assert(await p.locator('#vDelete').isDisabled());
    await restore();assert.equal(await text(),'{}');
   }
   assert.deepEqual(errors,[]);
   console.log(file,'versions passed');
   await p.close();
  }
 }finally{await browser.close()}
})();

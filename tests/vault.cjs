const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const file of ['index.html','INCY_Tool.html']){
   const p=await browser.newPage({locale:'ru',viewport:{width:360,height:720}});
   p.setDefaultTimeout(6000);
   const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
   await p.route('https://**',r=>r.abort());
   const key=(file==='index.html'?'builder':'incy')+'.studio.1';
   const click=q=>p.locator(q).first().click();
   const action=async id=>{await click('#studio .bar button');await click('[data-command='+id+']')};
   const pass='Example password 345';
   const menu=p.locator('#studioMenu');
   const submit=async password=>{
    await menu.locator('input').first().fill(password);
    await click('#studioMenu > button:last-child');
   };
   const read=()=>p.evaluate(()=>studio.querySelector('.CodeMirror').CodeMirror.getValue());
   const saved=()=>p.waitForFunction(()=>studio.querySelector('.foot span:last-of-type').textContent.includes('✓'));
   const state=()=>p.evaluate(key=>new Promise(resolve=>{
    const req=indexedDB.open(key);
    req.onsuccess=()=>{
     const store=req.result.transaction('sessions').objectStore('sessions');
     const keys=store.getAllKeys(),data=store.getAll();
     data.onsuccess=()=>{
      resolve({encrypted:keys.result.filter(k=>!k.startsWith('_')).every(k=>data.result[keys.result.indexOf(k)]?.body instanceof ArrayBuffer),keys:keys.result,
       raw:JSON.stringify([data.result,localStorage,sessionStorage])});
      req.result.close();
     };
    };
   }),key);
   await p.goto(pathToFileURL(file).href);
   await p.evaluate(key=>{
    localStorage.setItem(key+'.templates',JSON.stringify([{name:'Secret template',data:{mode:'TXT',text:'Sensitive draft'}}]));
    dispatchEvent(new CustomEvent('studio-files',{detail:[{name:'a.txt',text:'Sensitive draft'}]}));
   },key);
   await saved();
   await action('encryption');
   await menu.locator('input').nth(1).fill(pass);
   await submit(pass);
   await menu.waitFor({state:'hidden'});
   const info=await state();
   assert(info.encrypted&&info.keys.includes('current')&&info.keys.includes(key+'.templates'));
   assert(!info.raw.includes('Sensitive draft')&&!info.raw.includes(pass));
   await p.evaluate(()=>studio.querySelector('.CodeMirror').CodeMirror.setValue('Secret edit'));
   await saved();
   await action('templates');await menu.getByText('Secret template',{exact:true}).waitFor();
   await click('#studioMenu .bar button');
   await action('encryption');await click('#studioMenu > button');
   await p.waitForSelector('#studio',{state:'hidden'});
   await click('#studioBtn');await submit('invalid password');
   await menu.locator('.warn').filter({hasText:'Проверьте'}).waitFor();
   await submit(pass);await p.waitForSelector('.docTab');
   assert.equal(await read(),'Secret edit');
   await action('spaces');await menu.locator('.tabFilter').fill('Hidden space');
   await click('#studioMenu > button');await p.waitForSelector('.emptyTabs');
   await action('spaces');await click('.spaceList button');await p.waitForSelector('.docTab');
   assert.equal(await read(),'Secret edit');
   await p.evaluate(()=>dispatchEvent(new CustomEvent('studio-files',{detail:[{name:'added.txt',text:'Sensitive second'}]})));
   await p.locator('.docTab').nth(1).waitFor();
   await action('checkpoint');await p.waitForSelector('#studioMenu .point');
   await click('#studioMenu .bar button');await saved();
   const records=await state();
   assert(records.keys.some(k=>k.startsWith('point:'))&&records.keys.some(k=>k.startsWith('space:')));
   assert(records.encrypted&&!records.raw.includes('Hidden space'));
   await p.reload();await click('#studioBtn');await submit(pass);
   await p.locator('.docTab').nth(1).waitFor();
   await click('.docTab button');assert.equal(await read(),'Secret edit');
   const reloaded=await state();assert(reloaded.encrypted&&!reloaded.raw.includes('Secret edit'));
   await action('encryption');await submit(pass);await menu.waitFor({state:'hidden'});
   assert(!(await state()).encrypted);
   await p.reload();await click('#studioBtn');await p.waitForSelector('.docTab');
   assert.equal(await read(),'Secret edit');
   assert.deepEqual(errors,[]);await p.close();console.log(file,'vault OK');
  }
 }finally{await browser.close()}
})()
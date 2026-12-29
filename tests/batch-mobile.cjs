// Run from the repository root after building both Android apps.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const dir of ['build-android','build-incy']){
   const p=await browser.newPage({locale:'ru',isMobile:true,hasTouch:true,viewport:{width:320,height:680}});
   p.setDefaultTimeout(10000);
   const errors=[];p.on('pageerror',err=>errors.push(err.message));
   await p.route('**/*',r=>{
    const u=new URL(r.request().url());
    if(u.hostname!=='appassets.androidplatform.net'||!/^\/(index\.html|yaml\.js|qr\.js|native\.js)$/.test(u.pathname))return r.abort();
    return r.fulfill({path:dir+'/assets'+u.pathname});
   });
   await p.goto('https://appassets.androidplatform.net/index.html');
   await p.evaluate(()=>{
    const text=Array.from({length:50000},(_,i)=>'word'+(i%25000)).join('\n');
    dispatchEvent(new CustomEvent('studio-files',{detail:[{name:'large.txt',text}]}));
   });
   const click=q=>p.locator(q).first().click();
   await click('#studioMenu > button:last-child');
   await p.locator('.docTab').first().waitFor();
   await click('#studio .bar button');await click('[data-command=batch]');
   const box=p.locator('.flow');
   await box.locator('.steps > .flowRow select').first().selectOption('sort');
   await click('.steps > .flowRow button');
   assert.equal(await box.locator('.steps .flowCard').count(),4);
   await p.evaluate(()=>{
    const [cancel,run]=document.querySelectorAll('.flow > .flowRow button');
    run.click();cancel.click();
   });
   assert.equal(await box.locator('.results').textContent(),'');
   await box.getByRole('button',{name:'Предпросмотр',exact:true}).click();
   await box.locator('.results > button').first().waitFor();
   assert(await box.locator('.results .flowCard > pre').count(),await box.innerText());
   assert.match(await box.locator('.results').textContent(),/50000 → 25000/);
   assert.match(await box.locator('.results .flowCard > pre').first().textContent(),/^word0\nword1\nword2/);
   assert(await p.locator('#studioMenu').evaluate(e=>e.scrollWidth<=e.clientWidth));
   assert.deepEqual(errors,[]);await p.close();console.log(dir,'50k rows, cancel, dedup and numeric sort OK');
  }
 }finally{await browser.close()}
})()

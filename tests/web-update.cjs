// Run from the repository root with Chrome and playwright-core.
const {chromium}=require('playwright-core');
const fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const builder of [true,false]){
   const file=builder?'index.html':'INCY_Tool.html';
   const html=fs.readFileSync(file,'utf8'),sw=fs.readFileSync('sw.js','utf8');
   const version=html.match(/<title>.* v([\d.]+) ·/)[1];
   assert(sw.includes("'"+version+"-"));
   const next=version.replace(/\d+$/,n=>String(+n+1));
   const ctx=await browser.newContext({locale:'ru',serviceWorkers:'block',viewport:{width:320,height:680}});
   let updated=false;
   await ctx.route('**/*',r=>{
     const u=new URL(r.request().url());
     if(u.hostname!=='localhost')return r.abort();
     if(u.pathname==='/sw.js')return r.fulfill({body:sw.replace(version,next)});
     if(u.pathname==='/'+file){
       const body=updated||!r.request().isNavigationRequest()?html.replaceAll(version,next):html;
       return r.fulfill({contentType:'text/html',body});
     }
     return r.abort();
   });
   const p=await ctx.newPage();
   p.setDefaultTimeout(5000);
   p.on('dialog',d=>d.accept());
   p.on('pageerror',e=>console.error(e.message));
   await p.goto('https://localhost/'+file);
   const apply=p.locator('.webUpdate button').last();
   await apply.waitFor();
   assert((await p.innerText('.webUpdate')).includes(next));
   const src=builder?'#input':'#srcInput';
   await p.fill(src,'draft');
   await p.click('#studioBtn');
   await p.evaluate(()=>document.querySelector('#studio .CodeMirror').CodeMirror.setValue('tab draft'));
   await p.press('body','Escape');
   await p.evaluate(()=>{window.original=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw Error('quota')}});
   await apply.click();
   await p.click('.updateNotice button');
   assert.equal(await p.inputValue(src),'draft');
   await p.evaluate(()=>Storage.prototype.setItem=window.original);
   updated=true;
   await Promise.all([p.waitForNavigation(),apply.click()]);
   assert((await p.title()).includes(next));
   assert.equal(await p.inputValue(src),'draft');
   await p.click('#studioBtn');
   await p.waitForFunction(()=>document.querySelector('#studio .CodeMirror')?.CodeMirror.getValue()==='tab draft');
   assert.equal(await p.locator('.webUpdate').count(),0);
   await ctx.close();
   console.log(file,'passed');
  }
 }finally{await browser.close()}
})();

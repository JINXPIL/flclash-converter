const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const file of ['index.html','INCY_Tool.html']){
   const builder=file==='index.html';
   const page=await browser.newPage({locale:'ru',isMobile:true,hasTouch:true,viewport:{width:360,height:740}});
   page.setDefaultTimeout(4000);
   const errors=[];
   page.on('pageerror',err=>errors.push(err.message));
   await page.route('https://**',r=>r.abort());
   await page.goto(pathToFileURL(file).href);
   await page.tap(builder?'[data-i18n=btnTheme]':'#btnThemeBuilder');
   const field=page.locator(builder?'#theme-bg-color':'#cpCbg');
   const original=await field.inputValue();
   await field.tap();
   const panel=page.locator('#mobilePalette');
   await panel.waitFor();
   assert(await panel.evaluate(d=>document.activeElement.tagName!=="INPUT"));
   if(process.env.PREVIEW)await page.screenshot({path:'../palette-'+file+'.png'});
   for(const width of [320,360,412]){
    await page.setViewportSize({width,height:640});
    assert(await panel.evaluate(d=>d.scrollWidth<=d.clientWidth+1&&d.getBoundingClientRect().right<=innerWidth));
   }
   await panel.locator('.swatches button').last().tap();
   await panel.locator('footer button').first().tap();
   assert.equal(await field.inputValue(),original);
   await field.tap();
   const hex=panel.getByLabel('HEX');
   await hex.fill('#xyz');
   const apply=panel.locator('footer button').last();
   assert(await apply.isDisabled());
   await hex.fill('112233');
   await panel.getByLabel('R',{exact:true}).fill('120');
   assert.equal(await hex.inputValue(),'#782233');
   await apply.tap();
   assert.equal(await field.inputValue(),'#782233');
   assert.deepEqual(errors,[]);
   console.log(file,'touch palette passed');
   await page.close();
  }
 }finally{await browser.close()}
})();

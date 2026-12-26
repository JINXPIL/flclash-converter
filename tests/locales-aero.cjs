const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const dict=require('../editor/locales.json');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const file of ['index.html','INCY_Tool.html']){
   const builder=file==='index.html',p=await browser.newPage({locale:'ru',isMobile:true,hasTouch:true,viewport:{width:320,height:710}});
   const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
   p.setDefaultTimeout(4500);
   await p.route('https://**',r=>r.abort());
   const url=pathToFileURL(file).href;
   await p.goto(url);
   const open=builder?'[data-i18n=btnTheme]':'#btnThemeBuilder';
   const palette=builder?'[data-palette=aero]':'#themesGrid [data-theme=aero]';
   const active=()=>p.evaluate(()=>document.documentElement.dataset.theme==='aero'||document.body.classList.contains('theme-aero'));
   assert(!await active());
   await p.tap(open);await p.tap(palette);assert(await active());
   assert(await p.locator(builder?'#themeModal .modal-content':'#modalThemeBuilder .modal-card').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   await p.reload();assert(await active());
   if(process.env.PREVIEW)await p.screenshot({path:'../aero-'+file+'.png'});
   const languages=['ru','es',builder?'zh':'zh-CN','zh-TW','fa','en'];
   for(const [i,lang] of languages.entries()){
    if(builder)await p.selectOption('#langSwitcher',lang);
    else{await p.click('#btnLang');await p.click('#langList [data-lang="'+lang+'"]')}
    const t=k=>dict[k]?.[i]??k;
    await p.waitForFunction(label=>studioBtn.textContent.includes(label),t('Tabs'));
    await p.tap('#studioBtn');
    assert.equal(await p.textContent('#studio .primary'),t('Apply'));
    assert.equal(await p.textContent('#studio [data-action=search]'),t('Find & replace'));
    assert.equal(await p.getAttribute('#studio .wrap input','placeholder'),t('Find'));
    assert.equal(await p.getAttribute('#studioFont','aria-label'),t('Text size'));
    assert.equal(await p.evaluate(()=>getComputedStyle(studio).getPropertyValue('--ink').trim()),'#103958');
    await p.tap('#studioView');
    assert.equal(await p.textContent('#studio .studio-toggles button'),t('Done'));
    assert(await p.locator('#studio .bar').first().evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    await p.tap('#studioView');
    await p.locator('#studio .bar').first().locator('button').nth(1).tap();
    assert((await p.textContent('#studioMenu')).includes(t('Local backups')));
    await p.locator('#studioMenu button').nth(1).tap();
    assert((await p.textContent('#studioMenu')).includes(t('Release notes')));
    await p.locator('#studioMenu button').first().tap();
    await p.locator('#studio .bar').first().locator('button').last().tap();
   }
   await p.tap(open);
   await p.tap(builder?'[data-palette=dark]':'#themesGrid [data-theme=default]');
   assert(!await active());
   await p.reload();assert(!await active());
   assert.deepEqual(errors,[]);console.log(file,'six languages and Aero passed');await p.close();
  }
 }finally{await browser.close()}
})();

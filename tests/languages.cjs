// Run from the repository root with Chrome and playwright-core.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
    const browser=await chromium.launch({channel:'chrome'});
    try{
        for(const builder of [true,false]){
            const file=builder?'index.html':'INCY_Tool.html';
            const p=await browser.newPage({locale:'en-US',viewport:{width:360,height:800}});
            const errors=[];
            p.setDefaultTimeout(3500);
            p.on('pageerror',err=>errors.push(err.message));
            await p.route('https://**',r=>r.abort());
            await p.addInitScript(()=>{
                window.tags=['de-DE','es-MX','ru-RU'];
                Object.defineProperty(navigator,'languages',{get:()=>window.tags});
            });
            await p.goto(pathToFileURL(file).href);
            const lang=async code=>assert.equal(await p.locator('html').getAttribute('lang'),code);
            const change=async tags=>p.evaluate(tags=>{
                window.tags=tags;
                window.dispatchEvent(new Event('languagechange'));
            },tags);
            const choose=async code=>{
                if(builder)await p.selectOption('#langSwitcher',code);
                else{
                    await p.click('#btnLang');
                    await p.click('#langList [data-lang="'+code+'"]');
                }
            };
            await lang('es');
            const editor=p.locator(builder?'#outputEditor':'#jsonEditor');
            await editor.fill('{"Name":"тест"}');
            for(const [input,expected] of [['zh-Hant-HK','zh-TW'],['zh-Hans-TW',builder?'zh-Hans':'zh-CN'],['de','en'],['fa_IR','fa']]){
                await change([input]);
                await lang(expected);
                assert.equal(await p.locator('html').getAttribute('dir'),expected==='fa'?'rtl':'ltr');
            }
            assert.equal(await editor.evaluate(el=>el.value??el.innerText),'{"Name":"тест"}');
            await choose('ru');
            await change(['en']);
            await lang('ru');
            await p.reload();
            await lang('ru');
            await choose('auto');
            await lang('es');
            await p.addInitScript(()=>{
                window.__TAURI_INTERNALS__={invoke:async cmd=>cmd==='preferred_languages'?['ru-RU']:null};
            });
            await p.reload();
            await p.waitForFunction(()=>document.documentElement.lang==='ru');
            assert.deepEqual(errors,[]);
            await p.close();
            console.log(file,'automatic, manual, reload, native and RTL passed');
        }
    }finally{await browser.close()}
})();

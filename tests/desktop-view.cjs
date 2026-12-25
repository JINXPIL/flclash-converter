// Run from the repository root with playwright-core and Chrome installed.
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');

(async()=>{
    const browser=await chromium.launch({channel:'chrome'});
    try {
        for(const file of ['index.html','INCY_Tool.html']){
            const builder=file==='index.html';
            const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:320,height:710},locale:'ru'});
            p.setDefaultTimeout(4000);
            const errors=[];
            p.on('pageerror',e=>errors.push(e.message));
            await p.route('https://**',r=>r.abort());
            await p.addInitScript(()=>{
                window.__TAURI_INTERNALS__={invoke:async cmd=>{
                    if(cmd==='desktop_update')window.checked=true;
                    return 'cancel';
                }};
            });
            await p.goto(pathToFileURL(file).href);
            await p.click('#appUpdate');
            assert(await p.evaluate(()=>window.checked));
            await p.click(builder?'[onclick*="openModal"][onclick*="themeModal"]':'#btnThemeBuilder');
            const panel=p.locator(builder?'#themeModal .modal-content':'#modalThemeBuilder .modal-card');
            await panel.waitFor({state:'visible'});
            assert(await panel.evaluate(e=>e.scrollWidth<=e.clientWidth+1));
            await p.click(builder?'#themeModal .modal-close':'#modalThemeBuilder .modal-header button');
            await p.click('#viewZoom');
            await p.check('#desktopSite');
            await p.click('#viewDone');
            for(const [width,height] of [[320,710],[710,320]]){
                await p.setViewportSize({width,height});
                await p.waitForFunction(()=>document.querySelector('.container').clientWidth>=1000 &&
                    document.documentElement.scrollWidth<=innerWidth+1 &&
                    document.querySelector('.container').getBoundingClientRect().width>=innerWidth-11);
            }
            await p.click('#viewZoom');
            await p.uncheck('#desktopSite');
            await p.evaluate(()=>{
                document.getElementById('uiRange').value=80;
                document.getElementById('fontRange').value=10;
                document.getElementById('uiRange').dispatchEvent(new Event('input'));
            });
            await p.click('#viewDone');
            await p.reload();
            assert.equal(await p.locator('#viewZoom').textContent(),'80%');
            await p.click(builder?'#focusConfig':'#btnToggleFs');
            await p.waitForFunction(()=>Math.abs(document.querySelector('.deskEditor').getBoundingClientRect().height-innerHeight)<2);
            assert.equal(await p.locator(builder?'#outputEditor':'#jsonEditor').evaluate(el=>getComputedStyle(el).fontSize),'10px');
            assert.deepEqual(errors,[]);
            await p.close();
            console.log(file,'passed');
        }
    } finally {await browser.close()}
})();

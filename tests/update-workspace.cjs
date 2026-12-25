// From the repo root, with playwright-core and Chrome installed.
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');

(async()=>{
    const browser=await chromium.launch({channel:'chrome'});
    try {
        for(const builder of [true,false]){
            const file=builder?'index.html':'INCY_Tool.html';
            const ctx=await browser.newContext({viewport:{width:1920,height:1080},locale:'ru'});
            await ctx.route('https://**',r=>r.abort());
            const errors=[];
            ctx.on('weberror',e=>errors.push(e.error().message));
            ctx.setDefaultTimeout(3000);
            await ctx.addInitScript(()=>{
                window.alert=()=>{throw Error('plugin:dialog|message not allowed by ACL')};
                window.__TAURI_INTERNALS__={invoke:async cmd=>{
                    if(cmd==='launch_update'){
                        window.launches=(window.launches||0)+1;
                        return 'closing';
                    }
                    if(cmd!=='desktop_update')return;
                    if(window.statusCode==='quota-after-download'){
                        Storage.prototype.setItem=()=>{throw Error('quota')};
                        return 'prepared';
                    }
                    window.calls=(window.calls||0)+1;
                    if(window.statusCode==='offline')throw Error('offline');
                    return window.statusCode||'current';
                }};
            });
            let p=await ctx.newPage();
            await p.goto(pathToFileURL(file).href);
            assert.match(await p.locator('.appCredit').innerText(),/v\d+\.\d+\.\d+ · JINXPIL/);
            const text=builder?'user: test\n\nfinal':'{}';
            const editor=builder?'#outputEditor':'#jsonEditor';
            const source=builder?'#input':'#srcInput';
            if(!builder){
                await p.click('#pcMode');
                await p.click('#deskRail [data-tab="3"]');
                await p.evaluate(()=>{uiRange.value=130;uiRange.dispatchEvent(new Event('input'))});
                const widths=await p.locator('.format-tabs').evaluate(e=>[e.clientWidth,...[...e.children].map(c=>c.offsetWidth)]);
                assert(Math.max(...widths.slice(1))-Math.min(...widths.slice(1))<=1);
                assert(widths.slice(1).reduce((a,b)=>a+b)>widths[0]*0.9);
                await p.click('#btnProtoCustom');
                await p.click('#pcMode');
            }
            await p.locator(source).evaluate(e=>e.value='local text');
            await p.locator(editor).fill(text);
            if(builder){
                await p.setViewportSize({width:320,height:710});
                await p.click('#pcMode');
                await p.click('#deskRail [data-tab="1"]');
                assert.equal(await p.evaluate(()=>readOutputText()),text);
            }
            for(const result of ['current','pending','ready','offline','cancel']){
                await p.evaluate(r=>window.statusCode=r,result);
                await p.click('#appUpdate');
                if(result!=='cancel')await p.click('.updateNotice button');
            }
            assert.equal(await p.evaluate(()=>window.calls),5);
            assert.equal(await p.evaluate(()=>window.launches),undefined);
            await p.evaluate(()=>window.statusCode='prepared');
            await p.click('#appUpdate');
            await p.waitForFunction(()=>window.launches===1);
            await p.evaluate(()=>window.statusCode='quota-after-download');
            await p.click('#appUpdate');
            await p.click('.updateNotice button');
            assert.equal(await p.evaluate(()=>window.launches),1);
            await p.close();
            p=await ctx.newPage();
            await p.goto(pathToFileURL(file).href);
            assert.equal(await p.evaluate(b=>b?readOutputText():document.getElementById('jsonEditor').value,builder),text);
            assert.equal(await p.inputValue(source),'local text');
            if(!builder)assert(await p.locator('#btnProtoCustom.active').count());
            await p.evaluate(()=>{Storage.prototype.setItem=()=>{throw Error('quota')}});
            await p.click('#appUpdate');
            assert.equal(await p.evaluate(()=>window.calls),undefined);
            assert(await p.locator('.updateNotice').isVisible());
            assert.deepEqual(errors,[]);
            await ctx.close();
            console.log(file,'passed');
        }
    }finally{await browser.close()}
})();

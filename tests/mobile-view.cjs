// Run from the repository root after building both Android apps.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');

(async()=>{
    const browser=await chromium.launch({channel:'chrome'});
    try {
        for(const dir of ['build-android','build-incy']){
            const builder=dir==='build-android';
            const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:800},locale:'ru'});
            p.setDefaultTimeout(4000);
            const errors=[];
            p.on('pageerror',err=>errors.push(err.message));
            await p.route('**/*',r=>{
                const u=new URL(r.request().url());
                if(u.hostname!=='appassets.androidplatform.net'||!/^\/(index\.html|yaml\.js|qr\.js|native\.js)$/.test(u.pathname))return r.abort();
                return r.fulfill({path:dir+'/assets'+u.pathname});
            });
            await p.goto('https://appassets.androidplatform.net/index.html');
            await p.evaluate(()=>{
                const chan=new MessageChannel();
                window.requests=[];
                window.testPort=chan.port1;
                testPort.onmessage=({data})=>{
                    if(!data.startsWith('ui:clip:'))return;
                    requests.push(data);
                    const id=data.split(':')[2];
                    testPort.postMessage('clip:'+id+':ok:'+(data.endsWith(':read')?'{"Name":"Тест: ✓"}':''));
                };
                window.postMessage('files',location.origin,[chan.port2]);
            });
            await p.waitForFunction(()=>window.mobileClip);
            for(const [tags,expected] of [['de-DE,fa-IR','fa'],['ru-RU','ru']]){
                await p.evaluate(list=>window.postMessage('ui:languages:'+list,location.origin),tags);
                await p.waitForFunction(lang=>document.documentElement.lang===lang,expected);
            }
            assert.deepEqual(await p.evaluate(()=>requests),[]);
            const paste=builder?'.paste-btn':'#btnPaste';
            await p.locator(paste).first().evaluate(button=>button.click());
            assert.deepEqual(await p.evaluate(()=>requests),[]);
            await p.tap(paste);
            await p.waitForFunction(id=>document.getElementById(id).value.includes('Тест: ✓'),builder?'input':'jsonEditor');
            if(builder)await p.evaluate(()=>copyToClipboard('Test: 123','OK'));
            else await p.click('#btnCopyResult');
            await p.waitForFunction(()=>requests.some(r=>r.includes(':write:')));
            await p.tap('#viewZoom');
            await p.check('#desktopSite');
            await p.tap('#viewDone');
            await p.click(builder?'#focusConfig':'#btnToggleFs');
            await p.click('.editorZoom');
            const cdp=await p.context().newCDPSession(p);
            const rect=await p.locator('#uiRange').boundingBox();
            const touch=(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x:rect.x+x*rect.width,y:rect.y+rect.height/2}]});
            const scale=()=>p.evaluate(()=>document.documentElement.style.getPropertyValue('--ui-scale'));
            let previous=await scale();
            await touch('touchStart',0.05);
            for(let i=3;i<=9;i+=2){
                await touch('touchMove',i/10);
                assert.deepEqual(await p.locator('#uiRange').boundingBox(),rect);
                await p.waitForFunction(old=>document.documentElement.style.getPropertyValue('--ui-scale')!==old,previous);
                previous=await scale();
                assert.equal(Number(previous),await p.evaluate(()=>Number(uiRange.value)/100));
            }
            await touch('touchEnd');
            await p.waitForFunction(()=>Number(uiRange.value)>100);
            assert.equal(Number(await scale()),await p.evaluate(()=>Number(uiRange.value)/100));
            assert(await p.evaluate(()=>innerWidth===360 && viewPanel.getBoundingClientRect().right<=360));
            await p.tap('#viewReset');
            await p.tap('#viewDone');
            await p.click(builder?'#focusConfig':'#btnToggleFs');
            await p.setViewportSize({width:1366,height:768});
            await p.click('#pcMode');
            await p.click('#viewZoom');
            const track=await p.locator('#fontRange').boundingBox();
            await p.mouse.move(track.x+30,track.y+20);
            await p.mouse.down();
            for(const x of [0.2,0.4,0.7,0.9]){
                await p.mouse.move(track.x+x*track.width,track.y+20);
                assert.deepEqual(await p.locator('#fontRange').boundingBox(),track);
                await p.waitForFunction(()=>document.documentElement.style.getPropertyValue('--editor-font')===fontRange.value+'px');
            }
            await p.mouse.up();
            const px=await p.evaluate(()=>Number(fontRange.value));
            await p.click('#fontRange + button');
            assert.equal(await p.evaluate(()=>Number(fontRange.value)),px+1);
            assert.notEqual(await p.evaluate(()=>document.documentElement.style.getPropertyValue('--editor-font')),'13px');
            await p.click('#viewDone');
            const editor=builder?'#outputEditor':'#jsonEditor';
            const doc=Array.from({length:5000},(_,i)=>'  '+i+',').join('\n');
            await p.click('#deskRail [data-tab="0"]');
            await p.locator(editor).evaluate((el,text)=>{
                if(el.isContentEditable)el.innerText=text;else el.value=text;
                el.dispatchEvent(new Event('input',{bubbles:true}));
            },doc);
            await p.waitForFunction(()=>lineNumbers.childElementCount===5000);
            await p.waitForTimeout(650);
            await p.evaluate(()=>{
                window.churn=window.writes=0;
                new MutationObserver(list=>{for(const r of list)churn+=r.removedNodes.length}).observe(lineNumbers,{childList:true});
                const write=Storage.prototype.setItem;
                Storage.prototype.setItem=function(...args){writes++;return write.apply(this,args)};
            });
            for(let i=0;i<12;i++)await p.click('#deskRail [data-tab="'+(1+i%3)+'"]');
            await p.waitForTimeout(600);
            const counts=await p.evaluate(()=>[churn,writes]);
            console.log(dir,'removed rows, storage writes',counts);
            assert.deepEqual(counts,[0,0]);
            await p.click('#deskRail [data-tab="0"]');
            await p.locator(editor).press('End');
            await p.keyboard.type('x');
            await p.waitForTimeout(180);
            assert.equal(await p.evaluate(()=>churn),0);
            assert.deepEqual(errors,[]);
            await p.close();
        }
    } finally {await browser.close()}
})();

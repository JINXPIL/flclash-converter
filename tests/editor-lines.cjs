// Run from the repository root with playwright-core and Chrome installed.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');

(async () => {
    const browser = await chromium.launch({ channel: 'chrome' });
    try {
        const page = await browser.newPage({
            isMobile: true, hasTouch: true, locale: 'ru',
            viewport: { width: 320, height: 710 }
        });
        await page.route('https://**', route => route.abort());
        await page.goto(pathToFileURL('index.html').href);
        const editor = page.locator('#outputEditor');
        const check = async text => {
            const count = text.split('\n').length;
            await page.evaluate(() => new Promise(resolve =>
                requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
            assert.deepEqual(await page.locator('#lineNumbers').evaluate(g=>
                Array.from(g.childNodes,n=>n.textContent)),Array.from({length:count},(_,i)=>String(i+1)));
            assert.equal((await page.locator('#linesCounterBadge').innerText()).split(' ').pop(), String(count));
            assert.equal(await page.evaluate(() => readOutputText()), text);
        };
        await check('');
        await page.click('#focusConfig');
        await editor.click();
        await page.keyboard.type('a');
        await page.keyboard.press('Enter');
        await check('a\n');
        await page.keyboard.type('b');
        await check('a\nb');
        await page.keyboard.press('Control+a');
        await page.keyboard.press('Backspace');
        await check('');
        await page.keyboard.press('Enter');
        await check('\n');
        await page.keyboard.press('Enter');
        await check('\n\n');
        await page.reload();
        await check('\n\n');
        await editor.focus();
        await page.keyboard.press('Control+a');
        const long = 'a'.repeat(1000);
        await page.keyboard.insertText(long);
        await check(long);
        await page.click('#wrapLines');
        await check(long);
        console.log('Editor line count, clearing, draft reload and wrapping passed');
    } finally {
        await browser.close();
    }
})();

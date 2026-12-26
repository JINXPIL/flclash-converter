const {publish}=require('../.github/check-pages.cjs');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
 for(const stale of [null,'','index.html','INCY_Tool.html','sw.js']){
   let builds=0,waits=0;
   const request=async url=>{
     const file=url.pathname.split('/').pop();
     return new Response(!waits&&file===stale?'old':fs.readFileSync(file||'index.html'));
   };
   await publish(request,(...args)=>{
     assert.deepEqual(args,['pages/builds','--method','POST']);
     builds++;
   },async()=>{waits++},'main');
   assert.equal(builds,Number(stale!==null));
   assert.equal(waits,builds);
 }
 console.log('Pages checks passed');
})();

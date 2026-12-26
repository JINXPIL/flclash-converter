const {readFileSync}=require('node:fs');
const {execFileSync}=require('node:child_process');
const {setTimeout:wait}=require('node:timers/promises');
const site='https://jinxpil.github.io/flclash-converter/';
const files=['','index.html','INCY_Tool.html','sw.js'];
const expected=files.map(file=>readFileSync(file||'index.html'));

async function current(request,attempt){
 const results=await Promise.all(files.map(async(file,i)=>{
   const url=new URL(file,site);
   url.searchParams.set('verify',process.env.GITHUB_RUN_ID+'-'+attempt);
   try{
     const response=await request(url,{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(8000)});
     const ok=response.ok&&expected[i].equals(Buffer.from(await response.arrayBuffer()));
     console.log(url.pathname,ok?'verified':'stale or unavailable');
     return ok;
   }catch(err){console.warn(url.pathname,err.message);return false}
 }));
 return results.every(Boolean);
}

async function publish(request,api,sleep,sha){
 if(await current(request,0))return;
 // A branch deployment may already be running. Never change the Pages source.
 try{api('pages/builds','--method','POST')}
 catch{console.warn('::warning::Could not request an additional Pages build. Checking the automatic deployment.')}
 for(let n=1;n<=30;n++){
   await sleep(20000);
   if(await current(request,n))return;
   let latest;
   try{latest=api('commits/main','--jq','.sha')}catch{continue}
   if(latest!==sha){console.log('Superseded by '+latest);return}
 }
 throw Error('Pages is stale. Check Settings > Pages (main, root) and pages-build-deployment.');
}
if(require.main===module){
 const run=(cmd,...args)=>execFileSync(cmd,args,{encoding:'utf8',timeout:15000}).trim();
 const api=(path,...args)=>run('gh','api','repos/'+process.env.GITHUB_REPOSITORY+'/'+path,...args);
 publish(fetch,api,wait,run('git','rev-parse','HEAD')).catch(e=>{console.error(e);process.exitCode=1});
}
module.exports={publish};

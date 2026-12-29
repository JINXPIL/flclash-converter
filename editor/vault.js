// The studio owns this database. Main-form drafts, version history and downloaded files are separate.
let seal=null,secret=null,serial=Promise.resolve(),sealedLibraries={},pendingLibrary=false;
const libraryKeys=[key+'.templates',key+'.recipes'];
const utf8=new TextEncoder();
const locked=()=>!!seal&&!secret;
const nonce=n=>crypto.getRandomValues(new Uint8Array(n));
async function derive(password,salt){
 const base=await crypto.subtle.importKey('raw',utf8.encode(password),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},base,
  {name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
function cipher(id,iv){return {name:'AES-GCM',iv,additionalData:utf8.encode(key+'/1/'+id)}}
async function encryptRecord(k,id,data){
 const iv=nonce(12);
 return {iv,body:await crypto.subtle.encrypt(cipher(id,iv),k,utf8.encode(JSON.stringify(data)))};
}
async function decryptRecord(k,id,record){
 if(record===undefined)return;
 const bytes=await crypto.subtle.decrypt(cipher(id,record.iv),k,record.body);
 return JSON.parse(new TextDecoder().decode(bytes));
}
function serialize(task){
 const result=serial.then(task);
 serial=result.catch(()=>{});
 return result;
}
// Crypto operations run outside IndexedDB transactions. Reject stale writes from other windows.
async function commitRecords(version,entries,remove=[],clear=false){
 await rawStore('readwrite',s=>{
  const rev=s.get('_revision');
  rev.onsuccess=()=>{
   if(rev.result!==version)return s.transaction.abort();
   if(clear)s.clear();
   for(const id of remove)s.delete(id);
   for(const [id,value] of entries)s.put(value,id);
   s.put(uid(),'_revision');
  };
 });
}
async function readRecords(ids){
 const values=new Map();
 await rawStore('readonly',s=>{
  for(const id of ids){
   const req=s.get(id);req.onsuccess=()=>values.set(id,req.result);
  }
 });
 return values;
}
function store(mode,work){
 return serialize(async()=>{
  if(locked())throw Error('Locked');
  if(!seal){
   let result;
   await rawStore(mode,s=>{
    const gate=s.get('_vault');
    gate.onsuccess=()=>{
     if(gate.result)return s.transaction.abort();
     result=work(s);
     if(mode==='readwrite')s.put(uid(),'_revision');
    };
   });
   return result?.result;
  }
  // Existing studio transactions read at most one record, then write their changes together.
  const puts=new Map(),deletes=[],reads=[];
  const request=work({
   get(id){const req={id};reads.push(req);return req},
   put(value,id){puts.set(id,value)},delete(id){deletes.push(id)},
   transaction:{abort(){throw Error('Missing document')}}
  });
  const records=await readRecords(['_revision','_vault',...reads.map(r=>r.id)]);
  if(records.get('_vault')?.id!==seal.id)throw Error('Changed vault');
  for(const req of reads){
   req.result=await decryptRecord(secret,req.id,records.get(req.id));
   req.onsuccess?.();
  }
  if(puts.size||deletes.length){
   const encrypted=[];
   for(const [id,value] of puts)encrypted.push([id,await encryptRecord(secret,id,value)]);
   await commitRecords(records.get('_revision'),encrypted,deletes);
  }
  return request?.result;
 });
}
function readLibrary(id){
 if(!enabled())return memoryLibrary[id]||[];
 if(seal)return sealedLibraries[id]||[];
 return JSON.parse(localStorage.getItem(id)||'[]');
}
async function writeLibrary(id,data){
 if(!enabled()){memoryLibrary[id]=data;return}
 if(seal){
  pendingLibrary=true;
  try{
   await store('readwrite',s=>s.put(data,id));
   sealedLibraries[id]=data;
  }finally{pendingLibrary=false}
 }else{
  await serialize(async()=>{
   if(seal||await rawStore('readonly',s=>s.get('_vault')))throw Error('Locked');
   localStorage.setItem(id,JSON.stringify(data));
  });
 }
}
async function changeProtection(password){
 const old=seal,salt=nonce(16),k=old?await unlockKey(password):await derive(password,salt);
 const header=old?null:{id:uid(),version:1,salt,check:await encryptRecord(k,'check',key)};
 const snapshot=await readRecords(['_revision','_vault']);
 if(snapshot.get('_vault')?.id!==old?.id)throw Error('Stale');
 const ids=await rawStore('readonly',s=>s.getAllKeys());
 const entries=[],libraries={};
 for(const id of ids){
  if(id==='_revision'||id==='_vault'||libraryKeys.includes(id))continue;
  const data=await rawStore('readonly',s=>s.get(id));
  entries.push([id,old?await decryptRecord(k,id,data):await encryptRecord(k,id,data)]);
 }
 for(const id of libraryKeys){
  const value=old?sealedLibraries[id]||[]:readLibrary(id);
  libraries[id]=value;
  if(!old)entries.push([id,await encryptRecord(k,id,value)]);
 }
 if(header)entries.push(['_vault',header]);
 // Do not leave an unencrypted library if the IDB commit fails.
 const undo=new Map();
 try{
  if(old)for(const id of libraryKeys){
   undo.set(id,localStorage.getItem(id));
   localStorage.setItem(id,JSON.stringify(libraries[id]));
  }
  await commitRecords(snapshot.get('_revision'),entries,[],true);
 }catch(e){
  for(const [id,value] of undo)if(value===null)localStorage.removeItem(id);else localStorage.setItem(id,value);
  throw e;
 }
 seal=header;secret=header?k:null;sealedLibraries=header?libraries:{};
 if(header){
  for(const id of libraryKeys)localStorage.removeItem(id);
  sessionStorage.removeItem(key+'.reload');
 }
 storage.textContent=(header?'🔒 ':'')+'✓ '+dateText(Date.now(),true);
}
async function unlockKey(password){
 if(seal.version!==1)throw Error('Version');
 const k=await derive(password,seal.salt);
 if(await decryptRecord(k,'check',seal.check)!==key)throw Error('Password');
 return k;
}
function passwordSheet(incoming){
 sheet(tr('Encryption'));menu.dataset.screen='lock';
 if(!window.crypto?.subtle||!window.indexedDB)return make(menu,'p',tr('Encryption unavailable'));
 const unlocking=locked(),creating=!seal;
 if(!unlocking&&!enabled())return make(menu,'p',tr('Local backups')+' · '+tr('Backups off'));
 make(menu,'p',tr('Encryption scope'));
 if(creating)make(menu,'p',tr('Keep your password'),'warn');
 if(!creating&&!unlocking){
  btn(menu,tr('Lock now'),async()=>{
   menu.inert=modal.inert=true;menu.oncancel=e=>e.preventDefault();
   try{
    await flushProtected();
    if(dirty||volatile||pendingLibrary)throw Error();
    clearTimeout(delay);dirty=false;secret=null;sealedLibraries={};
    resetUndo();copies=[];closed=[];docs=[];space=defaultSpace();localSpaces.clear();
    restored=false;ready=Promise.resolve(null);emptyWorkspace();
    term.value=replacement.value='';menu.replaceChildren();menu.close();modal.close();
   }catch{failed();msg.textContent=tr('⚠ Not saved')}
   finally{menu.inert=modal.inert=false;menu.oncancel=null}
  });
  make(menu,'p',tr('Disable encryption'));
 }
 function passwordField(title){
  const el=make(menu,'input');el.type='password';el.autocomplete=creating?'new-password':'current-password';
  el.placeholder=el.ariaLabel=title;el.maxLength=256;return el;
 }
 const pass=passwordField(tr('Password')),repeat=creating?passwordField(tr('Repeat password')):null;
 if(creating)pass.placeholder=tr('Password')+' · 12+';
 const msg=make(menu,'p','','warn');msg.role='alert';
 const go=btn(menu,tr(unlocking?'Unlock':creating?'Enable encryption':'Disable encryption'),async()=>{
  if(creating&&(pass.value.length<12||pass.value!==repeat.value)){msg.textContent=tr('Password requirements');return}
  if(!pass.value){pass.focus();return}
  const password=pass.value;
  pass.value='';if(repeat)repeat.value='';
  go.disabled=true;menu.inert=modal.inert=true;menu.oncancel=e=>e.preventDefault();
  msg.textContent=tr('Pending');
  try{
   if(unlocking){
    const k=await unlockKey(password),libs={};
    const values=await readRecords([...libraryKeys,'current']);
    for(const id of libraryKeys)libs[id]=await decryptRecord(k,id,values.get(id))||[];
    const data=await decryptRecord(k,'current',values.get('current'));
    secret=k;sealedLibraries=libs;ready=Promise.resolve(data);
    storage.textContent='🔒';
    volatile=false;menu.close();await open(incoming);
   }else{
    await flushProtected();
    if(dirty||volatile||pendingLibrary)throw Error();
    await serialize(()=>changeProtection(password));
    menu.close();report(seal?tr('Encrypted'):tr('Encryption off'));
   }
  }catch{msg.textContent=tr(creating?'⚠ Not saved':'Cannot unlock')}
  finally{go.disabled=false;menu.inert=modal.inert=false;menu.oncancel=null}
 });
 (repeat||pass).onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)go.click()};
 menu.addEventListener('close',()=>{pass.value='';if(repeat)repeat.value=''},{once:true});
 if(unlocking)pass.focus();
}
async function flushProtected(){
 changed();persist();await queue;await serial;
}

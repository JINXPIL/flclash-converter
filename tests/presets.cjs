// Run from the repository root after installing editor dependencies.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const yaml=require('../editor/node_modules/js-yaml');
const read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n');
const decode=(path,prefix)=>{
 const text=read(path).trim();
 assert(text.startsWith(prefix),path);
 return JSON.parse(Buffer.from(text.slice(prefix.length),'base64').toString('utf8'));
};
const base=JSON.parse(read('HAPP/DEFAULT.json'));
for(const app of ['HAPP','INCY']){
 const data=JSON.parse(read(app+'/DEFAULT.json'));
 assert.deepEqual(data,base);
 assert.deepEqual(decode(app+'/'+app+'_INSTALL.DEEPLINK',app.toLowerCase()+'://routing/onadd/'),data);
 assert(data.DirectSites.includes('domain:funpay.com'));
 const sites=[...data.DirectSites,...data.ProxySites,...data.BlockSites];
 assert.equal(new Set(sites).size,sites.length,'duplicate or conflicting site entry');
}
assert.equal(read('HAPP_INSTALL.DEEPLINK'),read('HAPP/HAPP_INSTALL.DEEPLINK'));
const throne=decode('Throne/Throne_INSTALL.DEEPLINK','throne://route/');
assert(throne.rules.find(r=>r.outbound==='direct').domain.includes('funpay.com'));
const rules=yaml.load(read('MIHOMO/ULTIMATE.yml')).rules;
const html=read('index.html');
const embedded=html.split('id="tpl-crimea-rules">')[1].split('</script>')[0];
assert.deepEqual(yaml.load(embedded).rules,rules);
assert.equal(rules[0],'DOMAIN-SUFFIX,funpay.com,DIRECT');
assert(html.includes('rules:\\n  - DOMAIN-SUFFIX,funpay.com,DIRECT\\n'));
const inline=yaml.load(read('MIHOMO/routing.yaml'));
assert.deepEqual(inline,yaml.load(read('tests/rules/mihomo-rules-v5.yaml')));
assert(inline['rule-providers']['direct-domains'].payload.includes('+.funpay.com'));
assert(inline.rules.includes('RULE-SET,direct-domains,DIRECT'));
for(const list of [rules,inline.rules]){
 assert.equal(list.length,new Set(list).size);
 assert.equal(list.findIndex(r=>r.startsWith('MATCH,')),list.length-1);
}
console.log('JSON, deep links, YAML and embedded templates passed');

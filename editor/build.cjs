// npm ci --ignore-scripts && node build.cjs
const fs=require('fs'),path=require('path');
process.chdir(__dirname);
const read=file=>fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n').trim();
const cm=file=>read('node_modules/codemirror/'+file);
(async()=>{
 const {css:palettes,presets}=require('./palettes.cjs');
 const head=['<!-- theme-presets -->','<script>',read('themes.js').replace('/* PALETTES */[]',()=>JSON.stringify(presets)),'</script>','<!-- /theme-presets -->'].join('\n');
 const css=cm('lib/codemirror.css')+'\n'+cm('addon/fold/foldgutter.css')+'\n'+read('studio.css')+'\n'+read('aero.css')+palettes+read('themes.css')+'\n'+read('amoled.css')+'\n'+read('color-picker.css')+read('safety.css')+read('navigation.css')+'\n'+read('flow.css');
 const sources=['lib/codemirror','mode/javascript/javascript','mode/yaml/yaml','addon/search/searchcursor','addon/fold/foldcode','addon/fold/brace-fold','addon/fold/indent-fold','addon/fold/foldgutter'];
 const vendor=await require('terser').minify(sources.map(p=>cm(p+'.js')).join(';\n'),{format:{max_line_len:3000}});
 const licenses=cm('LICENSE')+'\n'+read('node_modules/js-yaml/LICENSE');
 const start='<!-- document-studio -->',end='<!-- /document-studio -->';
 const words=JSON.parse(read('locales.json'));
 for(const [key,row] of Object.entries(words))if(row.length!==5||row.some(v=>!v.trim()))throw Error(key);
 const studio=read('studio.js').replace('/* VAULT */',()=>read('vault.js')).replace('/* LISTS */',()=>['list-worker.js','lists.js','recipes.js','templates.js'].map(read).join('\n')).replace('/* NAVIGATION */',()=>read('navigation.js')).replace('/* SAFETY */',()=>read('safety.js')).replace('/* MOBILE_PALETTE */',()=>read('color-picker.js')).replace('/* STUDIO_LOCALES */{}',()=>JSON.stringify(words));
 for(const [,key] of studio.matchAll(/\btr\('([^']+)'\)/g))if(!Object.hasOwn(words,key))throw Error('Missing translation: '+key);
 const js=vendor.code+';\n'+'/* yaml-worker-start */'+read('node_modules/js-yaml/dist/js-yaml.min.js')+'/* yaml-worker-end */'+';\n'+studio;
 const block=[start,'<style>',css.replace(/[ \t]+$/gm,''),'</style>','<script>','/*',licenses,'*/',js.replace(/<\/script/gi,'<\\/script'),'</script>',end].join('\n');
 for(const name of ['../index.html','../INCY_Tool.html']){
   const html=read(name).replace(/<!-- theme-presets -->[\s\S]*?<!-- \/theme-presets -->\n?/,'').replace('</head>',()=>head+'\n</head>');
   const next=html.includes(start)?html.split(start)[0]+block+html.split(end)[1]:html.replace('</body>',()=>block+'\n</body>');
   fs.writeFileSync(name,next+'\n');
 }
})();

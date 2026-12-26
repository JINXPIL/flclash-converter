// npm ci --ignore-scripts && node build.cjs
const fs=require('fs'),path=require('path');
process.chdir(__dirname);
const read=file=>fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n').trim();
const cm=file=>read('node_modules/codemirror/'+file);
(async()=>{
 const css=cm('lib/codemirror.css')+'\n'+cm('addon/fold/foldgutter.css')+'\n'+read('studio.css');
 const sources=['lib/codemirror','mode/javascript/javascript','mode/yaml/yaml','addon/search/searchcursor','addon/fold/foldcode','addon/fold/brace-fold','addon/fold/indent-fold','addon/fold/foldgutter'];
 const vendor=await require('terser').minify(sources.map(p=>cm(p+'.js')).join(';\n'),{format:{max_line_len:3000}});
 const licenses=cm('LICENSE')+'\n'+read('node_modules/js-yaml/LICENSE');
 const start='<!-- document-studio -->',end='<!-- /document-studio -->';
 const js=vendor.code+';\n'+read('node_modules/js-yaml/dist/js-yaml.min.js')+';\n'+read('studio.js');
 const block=[start,'<style>',css.replace(/[ \t]+$/gm,''),'</style>','<script>','/*',licenses,'*/',js.replace(/<\/script/gi,'<\\/script'),'</script>',end].join('\n');
 for(const name of ['../index.html','../INCY_Tool.html']){
   const html=read(name);
   const next=html.includes(start)?html.split(start)[0]+block+html.split(end)[1]:html.replace('</body>',()=>block+'\n</body>');
   fs.writeFileSync(name,next+'\n');
 }
})();

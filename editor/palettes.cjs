// id, name, day, backdrop, card, input, border, ink, muted, accent, secondary, success
const rows=[
 ['evil','Frutiger Aero Evil',0,'09020e 200e23 110916 814059 ffe8ee e0abc1 ff829b e5a3ff 70ead6'],
 ['aurora','Aurora',0,'041d26 0e3039 071e2b 317577 d9fff7 98c5c6 56f6d2 c2a6ff 9fffa0'],
 ['synth','Synthwave',0,'180b36 2b174d 160e2b 73549f f7edff c9afe2 61eaff ff89cd 8bfad7'],
 ['ink','AMOLED',0,'000000 080808 000000 454545 f4f4f4 b6b6b6 9acbff ffc983 84ecb2'],
 ['ember','Ember',0,'1b100d 30211b 1c130f 78523b fff0db d9bba1 ffb66e ff9491 c1e88b'],
 ['forest','Deep Forest',0,'071811 132c23 0b1c16 436954 effbe3 b3c9b9 b8ea80 ffce83 77ecc4'],
 ['sakura','Sakura',1,'ffe2ef fff6fa fffbfc d8a3b8 49253a 80536c 982356 6b429b 176842'],
 ['lagoon','Lagoon',1,'a2e8e3 e2fbf8 f6fffe 72b8b8 103a42 37676c 005f78 7d4421 076041'],
 ['paper','Sepia',1,'e8d8b8 faf0d9 fff9ed c1ae89 392c1c 6b5b40 754021 753258 355f28'],
 ['lilac','Lavender',1,'e2dafa f5f1ff fdfbff b8a7de 302348 65547b 5b339c 902559 146750']
];
const presets=[];
let css='';
for(const [id,name,day,hex] of rows){
 const [bg,card,input,edge,ink,muted,blue,pink,green]=hex.split(' ').map(c=>'#'+c);
 const red=day?'#ab2145':'#ff9199';
 const colors={'--bg-body':bg,'--bg-card':card,'--bg-input':input,'--border-gray':edge,'--text-main':ink,'--text-muted':muted,'--accent-blue':blue,'--accent-green':green,'--code-color':blue,'--line-num-bg':card,'--line-num-color':muted};
 presets.push({id,name,day:!!day,c:blue,colors});
 const vars=obj=>Object.entries(obj).map(([k,v])=>k+':'+v).join(';');
 css+=`
html[data-theme=${id}]{--bg-color:${bg};--container-bg:${card};--input-bg:${input};--border-color:${edge};--text-color:${ink};--text-muted:${muted};--primary-color:${blue};--accent-color:${pink};--success-color:${green};--danger-color:${red}}
body.theme-${id}{${vars(colors)};--header-text:${ink};--red-text:${red}}
html[data-skin=${id}] :is(#studio,#studioMenu){--paper:${input};--raised:${card};--line:${edge};--ink:${ink};--muted:${muted};--brand:${blue};--good:${green};--warn:${red};--key:${pink};--string:${green};--num:${blue}}
html[data-skin=${id}]{--glow:${blue};--halo:${pink};--surface:${card};--edge:${edge};--letters:${ink};color-scheme:${day?'light':'dark'}}
#themeModal button[data-palette=${id}],#themesGrid button[data-theme=${id}]{background:linear-gradient(120deg,${input},${card} 73%,${edge});color:${ink};border:1px solid ${edge};box-shadow:inset 0 -3px ${blue}}
`;
}
module.exports={css,presets};

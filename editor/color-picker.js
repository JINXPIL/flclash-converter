// Touch WebViews can wrap the native color dialog labels one letter per line.
document.addEventListener('click', event => {
 const field = event.target;
 if (!field.matches?.('#themeModal input[type=color], #modalThemeBuilder input[type=color]') ||
     !matchMedia('(pointer: coarse), (max-width: 700px)').matches || !window.HTMLDialogElement?.prototype.showModal) return;
 event.preventDefault();
 const dialog = document.createElement('dialog');
 dialog.dir = lang()==="fa" ? "rtl" : "ltr";
 dialog.id = 'mobilePalette';
 const title = field.parentElement.querySelector('span,label')?.textContent.trim() || tr('Color');
 dialog.setAttribute('aria-label',title);
 dialog.innerHTML = '<strong tabindex="-1" autofocus></strong><div class="sample"><i></i><input aria-label="HEX" dir="ltr" maxlength="7" spellcheck="false" placeholder="#RRGGBB"></div><div class="swatches"></div><div class="channels" dir="ltr"></div><footer><button type="button"></button><button type="button"></button></footer>';
 dialog.querySelector('strong').textContent = title;
 const hex = dialog.querySelector('input'), preview = dialog.querySelector('i');
 const [cancel,apply] = dialog.querySelectorAll('footer button');
 cancel.textContent = tr('Cancel');
 apply.textContent = tr('Apply');
 const channels = ['R','G','B'].map(channel => {
  const label = document.createElement('label');
  label.innerHTML = channel+' <input type="range" min="0" max="255"><output></output>';
  dialog.querySelector('.channels').append(label);
  const input = label.querySelector('input');
  input.setAttribute('aria-label',channel);
  input.oninput = () => select('#'+channels.map(c=>Number(c.value).toString(16).padStart(2,'0')).join(''));
  return input;
 });
 function select(value,typing=false){
  const valid = /^#?[a-f0-9]{6}$/i.test(value);
  apply.disabled = !valid;
  hex.setAttribute('aria-invalid',String(!valid));
  if(!valid)return;
  const color = '#'+value.slice(-6).toUpperCase();
  if(!typing)hex.value = color;
  preview.style.backgroundColor = color;
  channels.forEach((c,i)=>{
   c.value=parseInt(color.slice(1+i*2,3+i*2),16);
   c.nextElementSibling.textContent=c.value;
  });
 }
 for(const color of new Set([field.value,'#000000','#ffffff','#475569','#60a5fa','#22d3ee','#34d399','#fbbf24','#fb7185','#c084fc'])){
  const button = document.createElement('button');
  button.type='button';
  button.style.setProperty('--swatch',color);
  button.setAttribute('aria-label',color);
  button.onclick=()=>select(color);
  dialog.querySelector('.swatches').append(button);
 }
 hex.oninput=()=>select(hex.value,true);
 hex.onfocus=()=>hex.select();
 hex.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();apply.click()}};
 cancel.onclick=()=>dialog.close();
 apply.onclick=()=>{
  field.value='#'+hex.value.slice(-6);
  dialog.close();
  field.dispatchEvent(new Event('input',{bubbles:true}));
  field.dispatchEvent(new Event('change',{bubbles:true}));
 };
 dialog.onclose=()=>dialog.remove();
 document.body.append(dialog);
 select(field.value);
 dialog.showModal();
},true);

import {escapeHtml as e,safeColor} from '../lib/utils.js';
import {removeLightBackground,artworkBounds} from '../lib/art-processing.js';
export const artwork={front:null,back:null,view:'front',editing:'front',model:null,colors:{}};
const names={front:'Frente',back:'Costas'};
const assets={Normal:1,Oversized:2,Feminina:3};
const colorNames={'#eeeae1':'Branca','#15191c':'Preta','#088cc9':'Azul','#213b55':'Azul-marinho','#8b3040':'Vinho','#78806d':'Verde','#b8a58e':'Bege','#b77b85':'Rosa'};
const fallback={id:'preview-normal',category:'Normal',name:'Camiseta normal',colors:['#eeeae1','#15191c','#088cc9']};
const modelsFor=products=>products.filter(p=>assets[p.category]);
const currentModel=products=>modelsFor(products).find(p=>p.id===artwork.model)||modelsFor(products)[0]||fallback;
const sideLabel=side=>side==='back'?'das costas':'da frente';
function rangeControl(side,key,title,min,max,value){return `<label class="art-range-field"><span>${title}<output data-art-value="${key}-${side}">${value}%</output></span><input type="range" data-art-${key}="${side}" min="${min}" max="${max}" value="${value}" aria-label="${title} ${sideLabel(side)}"><span class="art-range-ends" aria-hidden="true"><small>${key==='scale'?'Menor':'Suave'}</small><small>${key==='scale'?'Maior':'Intenso'}</small></span></label>`;}
export function artPanel(products=[]){
 const models=modelsFor(products),options=models.length?models:[fallback],selected=currentModel(products);
 return `<section class="art-studio" aria-labelledby="art-title"><div class="art-studio-heading"><div><span class="eyebrow">EXPERIMENTE SUA ESTAMPA</span><h2 id="art-title">Sua arte na camiseta.</h2></div><p>Ajuste sua arte e acompanhe o resultado aqui, na hora. Frente e costas podem ter estampas diferentes.</p></div><div class="art-workspace"><div class="art-live-preview"><div class="art-preview-toolbar"><label for="art-model">Modelo</label><select id="art-model" data-art-model>${options.map(p=>`<option value="${e(p.id)}" ${selected.id===p.id?'selected':''}>${e(p.name)}</option>`).join('')}</select><span class="art-live-badge">PRÉVIA AO VIVO</span></div><div class="art-studio-garment" data-studio-garment></div><div class="art-preview-bottom"><div class="art-studio-colors" role="group" aria-label="Cor da camiseta" data-studio-colors></div><div class="art-view-controls" role="group" aria-label="Lado da camiseta">${[['front','Frente'],['back','Costas'],['both','Comparar']].map(([v,label])=>`<button type="button" data-art-view="${v}" aria-pressed="${artwork.view===v}">${label}</button>`).join('')}</div></div></div><div class="art-editor"><div class="art-edit-tabs" role="group" aria-label="Escolha a arte para editar">${Object.entries(names).map(([s,n])=>`<button type="button" data-art-edit="${s}" aria-pressed="${artwork.editing===s}">Editar ${n.toLowerCase()}<span data-art-indicator="${s}" aria-hidden="true"></span></button>`).join('')}</div><div class="art-uploads">${Object.entries(names).map(([side])=>`<fieldset class="art-upload" data-side="${side}" ${artwork.editing!==side?'hidden':''}><legend>Arte ${sideLabel(side)}</legend><label class="art-file-label"><span>＋ Escolher imagem</span><input type="file" data-art-file="${side}" accept="image/png,image/jpeg,image/webp" aria-label="Arte ${sideLabel(side)}"></label><p class="art-file-name" data-art-name="${side}">PNG, JPG ou WebP · até 5 MB</p><div class="art-options" data-art-options="${side}" hidden><div class="art-source-row"><img class="art-thumbnail" data-art-thumb="${side}" alt="Arte ${sideLabel(side)}"><div><strong>Sua estampa</strong><small>O quadriculado indica transparência.</small></div><button type="button" class="art-clear" data-art-clear="${side}" aria-label="Remover arte ${sideLabel(side)}">Remover</button></div>${rangeControl(side,'scale','Tamanho da estampa',20,110,75)}<label class="art-position-label">Posição da estampa<select data-art-position="${side}" aria-label="Posição da arte ${sideLabel(side)}"><option value="center">Centralizada</option><option value="high">Parte superior</option>${side==='front'?'<option value="chest">Peito esquerdo</option>':''}</select></label><div class="art-cutout"><label class="art-check"><input type="checkbox" data-art-remove="${side}" checked><span>Remover fundo branco<small>Também funciona com cinza-claro.</small></span></label><div class="art-cutout-settings" data-art-cutout="${side}">${rangeControl(side,'threshold','Sensibilidade do recorte',5,110,30)}<label class="art-check art-check-detail"><input type="checkbox" data-art-inner="${side}"><span>Remover branco dentro do desenho também</span></label><p>Deixe desmarcado para preservar detalhes brancos da arte.</p></div></div></div></fieldset>`).join('')}</div><p class="art-feedback" role="status" aria-live="polite"></p><p class="art-help">A prévia acompanha seus ajustes. Fundos coloridos ou fotos podem precisar de recorte prévio.</p></div></div><p class="art-disclaimer">Prévia ilustrativa: escala, posição, cor e acabamento serão confirmados com a JN. Suas imagens ficam neste navegador até atualizar ou fechar esta página.</p></section>`;
}
export function artSummary(){
 const active=Object.entries(names).filter(([s])=>artwork[s]);
 if(!active.length)return '';
 return `<div class="art-quote-summary"><h3>Sua arte do catálogo</h3><div class="art-summary-grid">${active.map(([s,n])=>`<div><img src="${artwork[s].url}" alt="Arte para ${n.toLowerCase()}"><strong>${n}</strong><span>${e(artwork[s].name)}</span><a class="button secondary" href="${artwork[s].sourceUrl}" download="${e(artwork[s].name)}">Baixar original</a></div>`).join('')}</div><p>As artes foram mantidas para sua referência. Baixe os originais em resolução completa e anexe-os na conversa do WhatsApp junto com o pedido.</p><a class="text-link" href="#catalogo">Ajustar prévia</a></div>`;
}
export function artDescription(){return Object.entries(names).filter(([s])=>artwork[s]).map(([s,n])=>`${n}: ${artwork[s].name} (${({center:'centralizada',high:'parte superior',chest:'peito esquerdo'})[artwork[s].position]}, tamanho ilustrativo ${artwork[s].scale}%)`).join('; ');}
function processArt(item){
 const {width,height,data}=item.original;
 const pixels=item.remove?removeLightBackground(data,width,height,item.threshold,{all:item.inner}):new Uint8ClampedArray(data);
 const bounds=artworkBounds(pixels,width,height);
 if(!bounds)throw new Error('O recorte removeu toda a imagem. Reduza a sensibilidade ou desative a remoção do fundo.');
 let removed=0;for(let i=3;i<data.length;i+=4)if(pixels[i]<data[i])removed++;
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 canvas.getContext('2d').putImageData(new ImageData(pixels,width,height),0,0);
 const cropped=document.createElement('canvas');cropped.width=bounds.width;cropped.height=bounds.height;
 cropped.getContext('2d').drawImage(canvas,bounds.left,bounds.top,bounds.width,bounds.height,0,0,bounds.width,bounds.height);
 item.url=cropped.toDataURL('image/png');item.removedPixels=removed;
}
function garmentMarkup(p,sides){
 const n=assets[p.category],color=artwork.colors[p.id]||p.colors[0];
 return `<div class="preview-sides ${sides.length===2?'is-both':''}">${sides.map(side=>{
  const item=artwork[side],img=`/assets/images/${side==='back'?'shirt-back-'+n+'.png':'shirt-'+n+'.webp'}`;
  return `<div class="preview-side"><span class="preview-side-name">${names[side]}</span><div class="preview-garment" role="img" aria-label="${e(p.name)}, ${names[side].toLowerCase()}, ${item?'com sua arte':'sem estampa'}" style="--preview-color:${safeColor(color)};--preview-shirt:url('${img}')"><div class="preview-fabric"><img src="${img}" alt="" width="520" height="520"></div>${item?`<div class="preview-placement placement-${item.position}" style="--art-scale:${item.scale/100}"><img src="${item.url}" alt=""></div>`:''}</div><span class="preview-side-note">${item?'Sua arte aplicada':'Envie uma arte para este lado'}</span></div>`;
 }).join('')}</div>`;
}
export function refreshArtCards(root,products){
 const sides=artwork.view==='both'?['front','back']:[artwork.view];
 root.querySelectorAll('#catalog-grid .product-card').forEach(card=>{
  const p=products.find(p=>p.id===card.dataset.product);if(!p||!assets[p.category])return;
  const area=card.querySelector('.product-art'),color=artwork.colors[p.id]||p.colors[0];
  area.classList.add('custom-art');area.innerHTML=garmentMarkup(p,sides);
  card.querySelectorAll('[data-color]').forEach(b=>{b.classList.toggle('selected',b.dataset.color===color);b.setAttribute('aria-pressed',String(b.dataset.color===color));});
 });
 const stage=root.querySelector('[data-studio-garment]');
 if(stage)stage.innerHTML=garmentMarkup(currentModel(products),sides);
}
export function bindArtPreview(root,products){
 let alive=true,frame=0;const versions={front:0,back:0},pending=new Map();
 const feedback=root.querySelector('.art-feedback'),listen=(selector,event,fn)=>root.querySelectorAll(selector).forEach(el=>el.addEventListener(event,fn));
 function sync(){
  for(const side of Object.keys(names)){
   const item=artwork[side];root.querySelector(`[data-side="${side}"]`).hidden=artwork.editing!==side;
   root.querySelector(`[data-art-options="${side}"]`).hidden=!item;
   root.querySelector(`[data-art-name="${side}"]`).textContent=item?item.name:'PNG, JPG ou WebP · até 5 MB';
   root.querySelector(`[data-art-indicator="${side}"]`).classList.toggle('has-art',!!item);
   if(item){
    root.querySelector(`[data-art-thumb="${side}"]`).src=item.url;
    root.querySelector(`[data-art-remove="${side}"]`).checked=item.remove;
    root.querySelector(`[data-art-cutout="${side}"]`).hidden=!item.remove;
    root.querySelector(`[data-art-inner="${side}"]`).checked=!!item.inner;
    root.querySelector(`[data-art-threshold="${side}"]`).value=255-item.threshold;
    root.querySelector(`[data-art-scale="${side}"]`).value=item.scale;
    root.querySelector(`[data-art-position="${side}"]`).value=item.position;
   }
  }
  root.querySelectorAll('[data-art-scale],[data-art-threshold]').forEach(input=>{
   const key=input.hasAttribute('data-art-scale')?'scale':'threshold',side=input.dataset[key==='scale'?'artScale':'artThreshold'];
   root.querySelector(`[data-art-value="${key}-${side}"]`).value=input.value+(key==='scale'?'%':'');
   input.style.setProperty('--range-fill',`${(Number(input.value)-Number(input.min))/(Number(input.max)-Number(input.min))*100}%`);
  });
  root.querySelectorAll('[data-art-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.artView===artwork.view)));
  root.querySelectorAll('[data-art-edit]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.artEdit===artwork.editing)));
  const p=currentModel(products),color=artwork.colors[p.id]||p.colors[0];
  root.querySelector('[data-art-model]').value=p.id;
  root.querySelector('[data-studio-colors]').innerHTML=`<span>Cor</span>${p.colors.map(c=>`<button type="button" class="studio-color" data-art-color="${safeColor(c)}" style="--swatch:${safeColor(c)}" aria-label="Cor ${e(colorNames[c]||c)}" aria-pressed="${c===color}"></button>`).join('')}`;
  refreshArtCards(root,products);
 }
 listen('[data-art-file]','change',async event=>{
  const input=event.currentTarget,side=input.dataset.artFile,file=input.files[0],version=++versions[side];if(!file)return;
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>5*1024*1024){feedback.textContent='Escolha PNG, JPG ou WebP de até 5 MB.';input.value='';return;}
  feedback.textContent='Preparando sua arte…';input.disabled=true;
  let bitmap;
  try{
   bitmap=await createImageBitmap(file);
   if(bitmap.width*bitmap.height>30000000)throw new Error('A imagem é muito grande. Exporte uma versão de até 30 megapixels.');
   if(!alive||version!==versions[side])return;
   const ratio=Math.min(1,1024/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*ratio));canvas.height=Math.max(1,Math.round(bitmap.height*ratio));
   const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
   const original=ctx.getImageData(0,0,canvas.width,canvas.height);
   const item={name:file.name,original,remove:true,inner:false,threshold:225,scale:75,position:'center'};
   let message='Arte aplicada. Ajuste o tamanho acompanhando a camiseta na prévia.';
   try{processArt(item);}catch{item.remove=false;processArt(item);message='Arte aplicada sem recorte. Ative a remoção com uma sensibilidade menor se necessário.';}
   if(artwork[side]?.sourceUrl)URL.revokeObjectURL(artwork[side].sourceUrl);
   item.sourceUrl=URL.createObjectURL(file);artwork[side]=item;artwork.editing=side;artwork.view=side;sync();feedback.textContent=message;
  }catch(err){if(alive)feedback.textContent=err.message||'Não foi possível ler a imagem. Tente outro arquivo.';}
  finally{bitmap?.close();if(alive){input.disabled=false;input.value='';}}
 });
 listen('[data-art-clear]','click',event=>{const s=event.currentTarget.dataset.artClear;++versions[s];pending.delete(s);if(artwork[s]?.sourceUrl)URL.revokeObjectURL(artwork[s].sourceUrl);artwork[s]=null;sync();feedback.textContent='Arte removida deste lado.';});
 listen('[data-art-view]','click',event=>{artwork.view=event.currentTarget.dataset.artView;if(artwork.view!=='both')artwork.editing=artwork.view;sync();});
 listen('[data-art-edit]','click',event=>{artwork.editing=event.currentTarget.dataset.artEdit;if(artwork.view!=='both')artwork.view=artwork.editing;sync();});
 listen('[data-art-model]','change',event=>{artwork.model=event.currentTarget.value;sync();});
 for(const [attr,key,eventName] of [['remove','remove','change'],['inner','inner','change'],['threshold','threshold','input'],['scale','scale','input'],['position','position','change']]){
  listen(`[data-art-${attr}]`,eventName,event=>{
   const control=event.currentTarget,side=control.dataset['art'+attr[0].toUpperCase()+attr.slice(1)],item=artwork[side];if(!item)return;
   const next=key==='remove'||key==='inner'?control.checked:key==='position'?control.value:key==='threshold'?255-Number(control.value):Number(control.value);
   if(key==='scale'||key==='position'){item[key]=next;sync();return;}
   const changes=pending.get(side)||{};changes[key]=next;pending.set(side,changes);
   cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
    if(!alive)return;
    for(const [s,values] of pending){const art=artwork[s];if(!art)continue;const previous={remove:art.remove,inner:art.inner,threshold:art.threshold};Object.assign(art,values);
     try{processArt(art);feedback.textContent=art.remove?(art.removedPixels?'Fundo claro removido. Confira o recorte na prévia.':'Nenhum fundo claro encontrado neste ajuste. Aumente a sensibilidade se ainda houver fundo branco.'):'Imagem original, sem remoção do fundo.';}
     catch(err){Object.assign(art,previous);feedback.textContent=err.message;}
    }
    pending.clear();sync();
   });
  });
 }
 const colors=root.querySelector('[data-studio-colors]');
 colors.addEventListener('click',event=>{const b=event.target.closest('[data-art-color]');if(!b)return;artwork.colors[currentModel(products).id]=b.dataset.artColor;sync();});
 const grid=root.querySelector('#catalog-grid');
 const onColor=event=>{const b=event.target.closest('[data-color]');if(!b)return;artwork.colors[b.closest('[data-product]').dataset.product]=b.dataset.color;sync();};
 grid.addEventListener('click',onColor);
 sync();return ()=>{alive=false;cancelAnimationFrame(frame);grid.removeEventListener('click',onColor);};
}

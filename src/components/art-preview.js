import {escapeHtml as e,safeColor} from '../lib/utils.js';
import {removeLightBackground,artworkBounds} from '../lib/art-processing.js';
export const artwork={front:null,back:null,view:'front',colors:{}};
const names={front:'Frente',back:'Costas'};
const assets={Normal:1,Oversized:2,Feminina:3};
export function artPanel(){return `<section class="art-studio" aria-labelledby="art-title"><div class="art-studio-heading"><div><span class="eyebrow">EXPERIMENTE SUA ESTAMPA</span><h2 id="art-title">Sua arte na camiseta.</h2></div><p>Envie uma arte para cada lado. Veja o resultado nos modelos abaixo e escolha sua cor.</p></div><div class="art-uploads">${Object.entries(names).map(([side,name])=>`<fieldset class="art-upload" data-side="${side}"><legend>Arte ${side==='back'?'das costas':'da frente'}</legend><label class="art-file-label">Escolher imagem<input type="file" data-art-file="${side}" accept="image/png,image/jpeg,image/webp" aria-label="Arte ${side==='back'?'das costas':'da frente'}"></label><p class="art-file-name" data-art-name="${side}">Nenhuma arte selecionada</p><div class="art-options" data-art-options="${side}" hidden><img class="art-thumbnail" data-art-thumb="${side}" alt="Arte ${side==='back'?'das costas':'da frente'}"><label class="art-check"><input type="checkbox" data-art-remove="${side}" checked> Remover fundo branco/claro</label><label>Sensibilidade <input type="range" data-art-threshold="${side}" min="5" max="50" value="20" aria-label="Sensibilidade do recorte ${side==='back'?'das costas':'da frente'}"></label><label>Tamanho da estampa <input type="range" data-art-scale="${side}" min="35" max="100" value="75" aria-label="Tamanho da arte ${side==='back'?'das costas':'da frente'}"></label><label>Posição<select data-art-position="${side}" aria-label="Posição da arte ${side==='back'?'das costas':'da frente'}"><option value="center">Centralizada</option><option value="high">Parte superior</option>${side==='front'?'<option value="chest">Peito esquerdo</option>':''}</select></label><button type="button" class="button secondary" data-art-clear="${side}">Remover arte</button></div></fieldset>`).join('')}</div><p class="art-help">PNG, JPG ou WebP · até 5 MB por lado. PNG transparente mantém o recorte. O tratamento remove fundos claros ligados às bordas; fotos e fundos coloridos podem precisar de recorte prévio. Desmarque a opção para manter o original.</p><div class="art-view-controls" role="group" aria-label="Lado da camiseta">${[['front','Frente'],['back','Costas'],['both','Os dois']].map(([v,label])=>`<button type="button" class="filter" data-art-view="${v}" aria-pressed="${artwork.view===v}">${label}</button>`).join('')}</div><button type="button" class="button art-jump">Ver prévia nos modelos ↓</button><p class="art-feedback" role="status" aria-live="polite"></p><p class="art-disclaimer">Prévia ilustrativa: escala, posição, cor e acabamento serão confirmados com a JN. Suas imagens ficam neste navegador até atualizar ou fechar esta página.</p></section>`;}
export function artSummary(){
 const active=Object.entries(names).filter(([s])=>artwork[s]);
 if(!active.length)return '';
 return `<div class="art-quote-summary"><h3>Sua arte do catálogo</h3><div class="art-summary-grid">${active.map(([s,n])=>`<div><img src="${artwork[s].url}" alt="Arte para ${n.toLowerCase()}"><strong>${n}</strong><span>${e(artwork[s].name)}</span><a class="button secondary" href="${artwork[s].sourceUrl}" download="${e(artwork[s].name)}">Baixar original</a></div>`).join('')}</div><p>As artes foram mantidas para sua referência. Baixe os originais em resolução completa e anexe-os na conversa do WhatsApp junto com o pedido.</p><a class="text-link" href="#catalogo">Ajustar prévia</a></div>`;
}
export function artDescription(){return Object.entries(names).filter(([s])=>artwork[s]).map(([s,n])=>`${n}: ${artwork[s].name} (${({center:'centralizada',high:'parte superior',chest:'peito esquerdo'})[artwork[s].position]}, tamanho ilustrativo ${artwork[s].scale}%)`).join('; ');}
function processArt(item){
 const {width,height,data}=item.original;
 const pixels=item.remove?removeLightBackground(data,width,height,item.threshold):new Uint8ClampedArray(data);
 const bounds=artworkBounds(pixels,width,height);
 if(!bounds)throw new Error('O recorte deixou a imagem vazia. Desmarque a remoção do fundo ou reduza a sensibilidade.');
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 canvas.getContext('2d').putImageData(new ImageData(pixels,width,height),0,0);
 const cropped=document.createElement('canvas');cropped.width=bounds.width;cropped.height=bounds.height;
 cropped.getContext('2d').drawImage(canvas,bounds.left,bounds.top,bounds.width,bounds.height,0,0,bounds.width,bounds.height);
 item.url=cropped.toDataURL('image/png');
}
export function refreshArtCards(root,products){
 root.querySelectorAll('#catalog-grid .product-card').forEach(card=>{
  const p=products.find(p=>p.id===card.dataset.product);if(!p)return;
  const n=assets[p.category];if(!n)return;
  const area=card.querySelector('.product-art'),color=artwork.colors[p.id]||p.colors[0];
  const sides=artwork.view==='both'?['front','back']:[artwork.view];
  area.classList.add('custom-art');area.innerHTML=`<div class="preview-sides ${sides.length===2?'is-both':''}">${sides.map(side=>{
   const item=artwork[side],img=`/assets/images/${side==='back'?'shirt-back-'+n+'.png':'shirt-'+n+'.webp'}`;
   return `<div class="preview-side"><span class="preview-side-name">${names[side]}</span><div class="preview-garment" role="img" aria-label="${e(p.name)}, ${names[side].toLowerCase()}, ${item?'com sua arte':'sem estampa'}" style="--preview-color:${safeColor(color)};--preview-shirt:url('${img}')"><div class="preview-fabric"><img src="${img}" alt="" width="520" height="520"></div>${item?`<div class="preview-placement placement-${item.position}" style="--art-scale:${item.scale/100}"><img src="${item.url}" alt=""></div>`:''}</div><span class="preview-side-note">${item?'Sua arte aplicada':'Sem arte neste lado'}</span></div>`;
  }).join('')}</div>`;
  card.querySelectorAll('[data-color]').forEach(b=>{b.classList.toggle('selected',b.dataset.color===color);b.setAttribute('aria-pressed',String(b.dataset.color===color));});
 });
}
export function bindArtPreview(root,products){
 let alive=true;const versions={front:0,back:0};
 const feedback=root.querySelector('.art-feedback');
 root.querySelector('.art-jump').addEventListener('click',()=>root.querySelector('#catalog-grid').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}));
 function sync(){
  for(const side of Object.keys(names)){
   const item=artwork[side];root.querySelector(`[data-art-options="${side}"]`).hidden=!item;
   root.querySelector(`[data-art-name="${side}"]`).textContent=item?item.name:'Nenhuma arte selecionada';
   if(item){root.querySelector(`[data-art-thumb="${side}"]`).src=item.url;root.querySelector(`[data-art-remove="${side}"]`).checked=item.remove;root.querySelector(`[data-art-threshold="${side}"]`).value=255-item.threshold;root.querySelector(`[data-art-scale="${side}"]`).value=item.scale;root.querySelector(`[data-art-position="${side}"]`).value=item.position;}
  }
  root.querySelectorAll('[data-art-view]').forEach(b=>{const selected=b.dataset.artView===artwork.view;b.setAttribute('aria-pressed',String(selected));b.classList.toggle('active',selected);});
  refreshArtCards(root,products);
 }
 root.querySelectorAll('[data-art-file]').forEach(input=>input.addEventListener('change',async()=>{
  const side=input.dataset.artFile,file=input.files[0],version=++versions[side];if(!file)return;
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
   let transparent=false;for(let i=3;i<original.data.length;i+=4)if(original.data[i]<250){transparent=true;break;}
   const item={name:file.name,original,remove:!transparent,threshold:235,scale:75,position:'center'};
   let message='Arte aplicada aos modelos abaixo.';
   try{processArt(item);}catch{item.remove=false;processArt(item);message='Arte aplicada sem recorte. Ajuste a remoção do fundo se necessário.';}
   if(artwork[side]?.sourceUrl)URL.revokeObjectURL(artwork[side].sourceUrl);
   item.sourceUrl=URL.createObjectURL(file);
   artwork[side]=item;artwork.view=artwork.front&&artwork.back?'both':side;sync();feedback.textContent=message;
  }catch(err){if(alive)feedback.textContent=err.message||'Não foi possível ler a imagem. Tente outro arquivo.';}
  finally{bitmap?.close();if(alive){input.disabled=false;input.value='';}}
 }));
 root.querySelectorAll('[data-art-clear]').forEach(b=>b.addEventListener('click',()=>{const s=b.dataset.artClear;++versions[s];if(artwork[s]?.sourceUrl)URL.revokeObjectURL(artwork[s].sourceUrl);artwork[s]=null;sync();feedback.textContent='Arte removida deste lado.';}));
 root.querySelectorAll('[data-art-view]').forEach(b=>b.addEventListener('click',()=>{artwork.view=b.dataset.artView;sync();}));
 for(const [attr,key,event] of [['remove','remove','change'],['threshold','threshold','change'],['scale','scale','input'],['position','position','change']]){
  root.querySelectorAll(`[data-art-${attr}]`).forEach(control=>control.addEventListener(event,()=>{
   const item=artwork[control.dataset['art'+attr[0].toUpperCase()+attr.slice(1)]];if(!item)return;
   const previous=item[key];item[key]=key==='remove'?control.checked:key==='position'?control.value:key==='threshold'?255-Number(control.value):Number(control.value);
   try{if(key==='remove'||key==='threshold')processArt(item);feedback.textContent='Prévia atualizada.';}catch(err){item[key]=previous;feedback.textContent=err.message;}
   sync();
  }));
 }
 const onColor=event=>{const b=event.target.closest('[data-color]');if(!b)return;artwork.colors[b.closest('[data-product]').dataset.product]=b.dataset.color;refreshArtCards(root,products);};
 root.querySelector('#catalog-grid').addEventListener('click',onColor);
 sync();return ()=>{alive=false;};
}

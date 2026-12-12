import {artSummary,artDescription} from '../components/art-preview.js';
import { brand } from '../lib/config.js';
import { collectQuantities, quoteText, whatsappUrl } from '../lib/utils.js';
import { arrow } from '../components/shared.js';
export function quote(selected) {
 return `<section class="container quote-layout"><aside class="quote-intro"><span class="eyebrow">VAMOS CRIAR JUNTOS</span><h1>Da sua ideia<br>à <em>camiseta.</em></h1><p>Conte o que você tem em mente. Vamos cuidar de cada ponto com você.</p><div class="quote-benefits"><p><b>01</b> Escolha modelos e tamanhos</p><p><b>02</b> Conte sobre a sua arte</p><p><b>03</b> Converse com a nossa equipe</p></div><div class="quote-tag"><span>✳</span><div><b>Feito do seu jeito.</b><p>Pedidos a partir de 10 peças.<br>Você pode combinar os modelos.</p></div></div></aside><form id="quote-form" class="quote-form"><fieldset><legend><span>01</span> Vamos nos conhecer</legend><div class="form-grid"><label>Seu nome<input name="name" autocomplete="name" required maxlength="100" placeholder="Como podemos chamar você?"></label><label>WhatsApp<input name="phone" type="tel" autocomplete="tel" required maxlength="22" placeholder="(75) 99999-9999"></label><label class="full">Empresa ou marca <small>(opcional)</small><input name="company" autocomplete="organization" maxlength="120" placeholder="Nome da sua empresa"></label></div></fieldset><fieldset><legend><span>02</span> A base da sua ideia</legend><p class="field-help">Informe a quantidade por modelo e tamanho.</p><div class="table-scroll"><table class="size-table"><thead><tr><th scope="col">Tamanho</th>${brand.models.map(m=>`<th scope="col" class="${m===selected?'highlight':''}">${m}</th>`).join('')}</tr></thead><tbody>${brand.sizes.map(s=>`<tr><th scope="row">${s}</th>${brand.models.map(m=>s==='PP'&&m==='Oversized'?'<td><span title="Oversized disponível do P ao XG">—</span></td>':`<td><input type="number" min="0" max="9999" step="1" inputmode="numeric" placeholder="0" aria-label="${m} ${s}" data-model="${m}" data-size="${s}"></td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="quantity-summary"><span>Mínimo de 10 peças</span><strong aria-live="polite" id="total">0 peças</strong></div><label>Cor das camisetas<input name="color" maxlength="120" placeholder="Ex.: preto, branco, azul-marinho"></label></fieldset><fieldset><legend><span>03</span> Agora, dê o seu toque</legend>${artSummary()}<label>Cores da estampa<input name="print" maxlength="120" placeholder="Ex.: logo branco / estampa com 2 cores"></label><label class="upload-field">Referências da sua ideia <small>(opcional)</small><span>↥ Escolher imagens</span><input id="art-files" type="file" accept="image/png,image/jpeg,image/webp" multiple><small>Até 6 imagens · JPG, PNG ou WebP · até 5 MB cada</small></label><div class="art-previews" id="art-previews"></div><p class="field-help">As imagens ficam só nesta página. Depois de abrir o WhatsApp, anexe os arquivos na conversa.</p><label>Conte mais sobre o seu projeto<textarea name="details" rows="3" maxlength="1500" placeholder="Posição da estampa, prazo desejado, referências…"></textarea></label></fieldset><p class="form-error" id="quote-error" role="alert" hidden></p><button class="button submit-button" type="submit">Continuar pelo WhatsApp ${arrow}</button><p class="privacy-note">Ao continuar, seus dados serão incluídos em uma mensagem no WhatsApp. Envie a mensagem para solicitar seu orçamento; este formulário não envia o pedido automaticamente.</p><div id="quote-result" class="form-result" role="status" hidden></div></form></section>`;
}
export function bindQuote(root) {
 const form=root.querySelector('#quote-form'), error=root.querySelector('#quote-error'), fileInput=root.querySelector('#art-files');
 const previews=root.querySelector('#art-previews');
 let urls=[], files=[];
 const clean=()=>{urls.forEach(u=>URL.revokeObjectURL(u));urls=[];};
 form.addEventListener('input',()=>{const total=[...form.querySelectorAll('[data-model]')].reduce((n,i)=>n+Math.max(0,Number(i.value)||0),0);root.querySelector('#total').textContent=total+' peças';});
 fileInput.addEventListener('change',()=>{
  clean(); previews.replaceChildren(); files=[];error.hidden=true;
  const incoming=[...fileInput.files];
  if(incoming.length>6 || incoming.some(f=>!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>5*1024*1024)){
   error.textContent='Selecione até 6 imagens JPG, PNG ou WebP de no máximo 5 MB cada.';error.hidden=false;fileInput.value='';return;
  }
  files=incoming;
  files.forEach(f=>{const url=URL.createObjectURL(f);urls.push(url);const img=new Image();img.src=url;img.alt=f.name;previews.append(img);});
 });
 form.addEventListener('submit',event=>{
  event.preventDefault();error.hidden=true;
  try {
   const data=Object.fromEntries(new FormData(form));data.name=data.name.trim();
   if(!data.name) throw new Error('Preencha seu nome.');
   if(data.phone.replace(/\D/g,'').length<10) throw new Error('Informe o WhatsApp com DDD.');
   const quantities=collectQuantities([...form.querySelectorAll('[data-model]')].map(i=>({model:i.dataset.model,size:i.dataset.size,quantity:i.value||0})));
   const art=artDescription();
   if(art)data.details=[data.details,'Arte do catálogo: '+art].filter(Boolean).join('\n');
   const link=whatsappUrl(quoteText(data,quantities,files.length>0||Boolean(art)));
   window.open(link,'_blank','noopener,noreferrer');
   const result=root.querySelector('#quote-result');result.replaceChildren();result.hidden=false;
   const p=document.createElement('p');p.textContent='Mensagem preparada. No WhatsApp, confira os dados e toque em enviar.';result.append(p);
   const a=document.createElement('a');a.href=link;a.target='_blank';a.rel='noopener noreferrer';a.className='text-link';a.textContent='Abrir a mensagem no WhatsApp ↗';result.append(a);
   if(files.length||art){const note=document.createElement('p');note.textContent='Lembre-se de anexar as imagens na conversa.';result.append(note);}
  }catch(err){error.textContent=err.message;error.hidden=false;error.scrollIntoView({block:'center',behavior:'smooth'});}
 });
 return clean;
}

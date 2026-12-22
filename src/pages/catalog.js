import {artPanel,bindArtPreview,refreshArtCards} from '../components/art-preview.js';
import { productCard, bindSwatches, cta } from '../components/shared.js';
export function catalog(products) {
 return `<section class="page-intro container"><span class="eyebrow">CATÁLOGO / JN CONFECÇÕES</span><h1>Sua identidade.<br><em>Seu modelo.</em></h1><p>A base para a sua próxima ideia. Escolha o caimento e deixe o resto com a gente.</p></section><section class="container catalog-section">${artPanel(products)}<div class="catalog-toolbar"><div class="filters" role="group" aria-label="Filtrar modelos">${['Todos','Normal','Oversized','Feminina'].map((c,i)=>`<button data-filter="${c}" class="filter ${i?'':'active'}" aria-pressed="${!i}">${c}</button>`).join('')}</div><span class="catalog-count" aria-live="polite">${products.length} modelos</span></div><div class="product-grid" id="catalog-grid">${products.map(productCard).join('')}</div><div class="catalog-note"><span>✳</span><p>Seu projeto, suas cores. As imagens são ilustrativas; confirme cores, tecidos e acabamento no orçamento.</p><span>10 PEÇAS / PEDIDO MÍNIMO</span></div></section>${cta()}`;
}
export function bindCatalog(root, products) {
 bindSwatches(root);
 const cleanup=bindArtPreview(root,products);
 root.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  const filtered=products.filter(p=>button.dataset.filter==='Todos'||p.category===button.dataset.filter);
  root.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  root.querySelector('#catalog-grid').innerHTML=filtered.map(productCard).join('');
  root.querySelector('.catalog-count').textContent=filtered.length+' modelo'+(filtered.length===1?'':'s');
  bindSwatches(root.querySelector('#catalog-grid'));
  refreshArtCards(root,products);
 }));
 return cleanup;
}

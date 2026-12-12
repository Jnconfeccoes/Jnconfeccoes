import { escapeHtml as e, safeImage, safeColor, whatsappUrl } from '../lib/utils.js';
export const arrow = '<span aria-hidden="true">↗</span>';
export function header(page) {
  return `<header class="site-header"><div class="container header-inner"><a class="brand" href="#inicio" aria-label="JN Confecções, início"><img src="/assets/images/logo.jpg" alt="" width="46" height="46"><span>JN <b>confecções</b><small>SERIGRAFIA & CONFECÇÕES</small></span></a><button class="menu-toggle" aria-expanded="false" aria-controls="navigation" aria-label="Abrir menu">☰</button><nav id="navigation" aria-label="Menu principal">${[['inicio','Início'],['catalogo','Catálogo'],['portfolio','Portfólio'],['orcamento','Orçamento'],['contato','Contato']].map(([id,label])=>`<a href="#${id}" ${page===id?'aria-current="page"':''}>${label}</a>`).join('')}</nav><a class="button small header-cta" href="#orcamento">Pedir orçamento ${arrow}</a></div></header>`;
}
export function footer() {
 return `<footer class="site-footer"><div class="container footer-main"><a class="brand" href="#inicio"><img src="/assets/images/logo.jpg" alt="" width="44" height="44"><span>JN <b>confecções</b><small>SUA IDEIA, NOSSA COSTURA.</small></span></a><p>Cada marca tem uma história.<br>A gente ajuda a vestir a sua.</p><a href="${whatsappUrl()}" target="_blank" rel="noopener noreferrer">Vamos conversar ${arrow}</a></div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} JN Confecções · Serigrafia & Confecções</span><a href="#admin">Painel local</a><span>Feito com cuidado. Ponto a ponto.</span></div></footer>`;
}
export function cta() {
 return `<section class="container cta-section"><div class="cta-banner"><span class="eyebrow">DA SUA IDEIA PARA O MUNDO</span><h2>Vamos dar forma<br>à sua <em>ideia?</em></h2><a class="button light" href="#orcamento">Pedir meu orçamento ${arrow}</a><span class="cta-stitch" aria-hidden="true"></span></div></section>`;
}
export function shirt(product, {color, label='SUA MARCA', variant=''}={}) {
 if(product.imageType==='photo') return `<div class="product-photo ${variant}"><img src="${e(safeImage(product.image))}" alt="${e(product.name)}" width="520" height="520" loading="lazy"></div>`;
 const tint = safeColor(color || product.colors[0]);
 return `<div class="shirt-mockup ${variant}" style="--shirt-color:${tint};--shirt-image:url('${e(safeImage(product.image))}')" role="img" aria-label="${e(product.name)} em ${tint}, imagem ilustrativa"><div class="shirt-surface"><img src="${e(safeImage(product.image))}" alt="" width="520" height="520"></div><span class="shirt-print">${e(label)}</span></div>`;
}
export function productCard(p, index=0) {
 return `<article class="product-card" data-product="${e(p.id)}"><div class="product-art"><span class="product-code">JN / 0${index+1}</span><span class="product-badge">PINTURA SILK</span>${shirt(p)}<span class="art-caption">SUA ARTE AQUI. DO SEU JEITO.</span></div><div class="product-info"><div class="product-heading"><h3>${e(p.name)}</h3><span>${arrow}</span></div><p>${e(p.fabric)} · ${e(p.sizes[0])} ao XG</p><div class="swatches" aria-label="Cores de exemplo">${p.colors.map((c,i)=>`<button class="swatch ${i?'':'selected'}" style="--swatch:${safeColor(c)}" data-color="${safeColor(c)}" aria-label="Ver cor ${e(c)}" aria-pressed="${!i}"></button>`).join('')}<span>Escolha sua cor</span></div><div class="product-bottom"><small>A partir de ${p.minimum} peças</small><a href="#orcamento?modelo=${encodeURIComponent(p.category)}">Personalizar ${arrow}</a></div></div></article>`;
}
export function bindSwatches(root) {
 root.querySelectorAll('[data-color]').forEach(b=>b.addEventListener('click',()=>{
  const card=b.closest('[data-product]'); card.querySelector('.shirt-mockup')?.style.setProperty('--shirt-color',b.dataset.color);
  card.querySelectorAll('[data-color]').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b));});
 }));
}

import { escapeHtml as e, safeImage, safeColor, whatsappUrl } from '../lib/utils.js';
import { brand } from '../lib/config.js';
export function emailLink(){
 return `<a class="button email-button" href="mailto:${e(brand.email)}" aria-label="Enviar e-mail para ${e(brand.email)}"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg><span>Enviar e-mail<small>${e(brand.email)}</small></span></a>`;
}
export function instagramLink(){
 return `<a class="button instagram-button" href="${e(brand.instagram)}" target="_blank" rel="noopener noreferrer" aria-label="Instagram da JN: @jn_fardamento075 (abre em nova aba)"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>@jn_fardamento075</a>`;
}
export const whatsappIcon = '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M27 15.5a11.5 11.5 0 0 1-17 10.1L4 27l1.5-5.8A11.5 11.5 0 1 1 27 15.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M11 9.5c-.7 0-1.7 1.3-1.7 2.5 0 4.3 6 10 10 10 1.4 0 3-1.4 3-2.2 0-.5-3.2-2.3-3.6-2.1l-1.5 1.4c-2.2-.8-4.2-2.8-5-4.8l1.2-1.5c.2-.5-1.8-3.3-2.4-3.3Z" fill="currentColor"/></svg>';
export const arrow = '<span aria-hidden="true">↗</span>';
export function shirtDoodles() {
 return '<div class="shirt-doodles" aria-hidden="true"><img class="doodle-blue" src="/assets/images/decor/camiseta-azul.png" alt="" width="1312" height="1199" loading="lazy"><img class="doodle-white" src="/assets/images/decor/camiseta-branca.png" alt="" width="1312" height="1199" loading="lazy"></div>';
}
export function header(page) {
  return `<header class="site-header"><div class="container header-inner"><a class="brand" href="#inicio" aria-label="JN Confecções, início"><img src="/assets/images/logo.jpg" alt="" width="46" height="46"><span>JN <b>confecções</b><small>SERIGRAFIA & CONFECÇÕES</small></span></a><button class="menu-toggle" aria-expanded="false" aria-controls="navigation" aria-label="Abrir menu">☰</button><nav id="navigation" aria-label="Menu principal">${[['inicio','Início'],['catalogo','Catálogo'],['portfolio','Portfólio'],['orcamento','Orçamento'],['contato','Contato']].map(([id,label])=>`<a href="#${id}" ${page===id?'aria-current="page"':''}>${label}</a>`).join('')}</nav><button class="theme-toggle" type="button" aria-label="Ativar tema claro" aria-pressed="false">☀</button><a class="button small header-cta" href="#orcamento">Pedir orçamento ${arrow}</a></div></header>`;
}
export function footer() {
 return `<footer id="contato" class="site-footer" aria-labelledby="contact-title"><div class="container footer-needle" aria-hidden="true"><img src="/assets/images/decor/agulha-linha.png" alt="" width="1942" height="809" loading="lazy"></div><div class="container contact-footer"><div class="contact-copy"><a class="brand" href="#inicio"><img src="/assets/images/logo.jpg" alt="" width="44" height="44"><span>JN <b>confecções</b><small>SUA IDEIA, NOSSA COSTURA.</small></span></a><span class="eyebrow">VAMOS CONVERSAR?</span><h2 id="contact-title">Sua próxima ideia<br>começa <em>aqui.</em></h2><p>Conte o que você tem em mente.<br>A gente ajuda a transformar em camiseta.</p></div><div class="contact-channels" aria-label="Canais de contato"><div><span class="contact-channel-label">01 / FALE COM A GENTE</span><a class="button whatsapp-button" href="${whatsappUrl()}" target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp (abre em nova aba)">${whatsappIcon} Conversar pelo WhatsApp <span class="contact-arrow" aria-hidden="true">↗</span></a></div><div><span class="contact-channel-label">02 / ACOMPANHE OS PROJETOS</span>${instagramLink()}</div><div><span class="contact-channel-label">03 / PREFERE E-MAIL?</span>${emailLink()}</div></div></div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} JN Confecções · Serigrafia & Confecções</span><span>Feito com cuidado. Ponto a ponto.</span></div></footer><a class="whatsapp-float" href="${whatsappUrl()}" target="_blank" rel="noopener noreferrer" aria-label="Conversar com a JN pelo WhatsApp (abre em nova aba)">${whatsappIcon}<span>Fale com a JN</span></a>`;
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
 return `<article class="product-card" data-product="${e(p.id)}"><div class="product-art"><span class="product-code">JN / 0${index+1}</span><span class="product-badge">PINTURA SILK</span>${shirt(p)}<span class="art-caption">SUA ARTE AQUI. DO SEU JEITO.</span></div><div class="product-info"><div class="product-heading"><h3>${e(p.name)}</h3><span>${arrow}</span></div><p>${e(p.fabric)} · ${e(p.sizes[0])} ao XG</p><div class="swatches" aria-label="Cores de exemplo">${p.colors.map((c,i)=>`<button class="swatch ${i?'':'selected'}" style="--swatch:${safeColor(c)}" data-color="${safeColor(c)}" aria-label="Ver cor ${e(c)}" aria-pressed="${!i}"></button>`).join('')}<span>Escolha sua cor</span></div><div class="product-bottom"><small>A partir de ${p.minimum} peças</small><a class="button product-link" href="#orcamento?modelo=${encodeURIComponent(p.category)}" aria-label="Personalizar ${e(p.name)}">Personalizar ${arrow}</a></div></div></article>`;
}
export function bindSwatches(root) {
 root.querySelectorAll('[data-color]').forEach(b=>b.addEventListener('click',()=>{
  const card=b.closest('[data-product]'); card.querySelector('.shirt-mockup')?.style.setProperty('--shirt-color',b.dataset.color);
  card.querySelectorAll('[data-color]').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b));});
 }));
}

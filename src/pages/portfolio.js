import { cta, arrow } from '../components/shared.js';
import { reviewWall } from '../components/review-wall.js';
const projects=[
 {id:'semeadores',name:'Semeadores e Jardineiros',category:'Identidade de grupo',description:'Amarelo e uma estampa cheia de cor. Identificação no peito e arte em destaque nas costas.'},
 {id:'terceirao',name:'Terceirão 2026',category:'Turmas e formaturas',description:'Colégio Ágape. Uma identidade para a turma, com estampa verde e personalização nas costas.'},
 {id:'encontro',name:'Encontro dos Vencedores',category:'Eventos e encontros',description:'Uma mensagem para vestir juntos. Estampas em vinho e dourado na frente e nas costas.'},
];
export function portfolio() {
 return `${reviewWall()}<section class="container portfolio-projects" aria-labelledby="projects-title"><div class="section-title"><div><span class="eyebrow">DA IDEIA À PEÇA PRONTA</span><h2 id="projects-title">Projetos que ganham <em>forma.</em></h2></div><p>Passe o mouse ou toque na camiseta<br> para conhecer a frente e as costas.</p></div><div class="portfolio-grid">${projects.map((p,i)=>`<article class="portfolio-card"><div class="portfolio-image portfolio-garment" data-garment><span class="product-code">PROJETO / 0${i+1}</span><button class="portfolio-flip" type="button" data-project-name="${p.name}" aria-label="Ver costas: ${p.name}" aria-pressed="false"><img class="portfolio-front" src="/assets/images/projects/${p.id}-frente.png" alt="Frente da camiseta ${p.name}" width="1254" height="1254" loading="lazy"><img class="portfolio-back" src="/assets/images/projects/${p.id}-costas.png" alt="Costas da camiseta ${p.name}" aria-hidden="true" width="1254" height="1254" loading="lazy"></button><span class="portfolio-side" aria-hidden="true">Frente <span>↔</span> Costas</span></div><div class="portfolio-project-copy"><span class="eyebrow">${p.category}</span><h2>${p.name}</h2><p>${p.description}</p><a class="text-link" href="#orcamento">Criar meu projeto ${arrow}</a></div></article>`).join('')}</div><p class="portfolio-photo-note">Imagens tratadas a partir das fotos dos projetos para padronizar a apresentação.</p></section>${cta()}`;
}
export function bindPortfolio(root) {
 const cleanups=[];
 root.querySelectorAll('[data-garment]').forEach(card=>{
  const button=card.querySelector('.portfolio-flip');
  let pinned=false,hover=false;
  const sync=()=>{
   const back=pinned||hover;
   card.classList.toggle('show-back',back);
   button.setAttribute('aria-pressed',String(back));
   button.setAttribute('aria-label',`Ver ${back?'frente':'costas'}: ${button.dataset.projectName}`);
   card.querySelector('.portfolio-front').setAttribute('aria-hidden',String(back));
   card.querySelector('.portfolio-back').setAttribute('aria-hidden',String(!back));
  };
  const enter=e=>{if(e.pointerType==='mouse'){hover=true;sync();}};
  const leave=e=>{if(e.type==='pointerleave'&&e.pointerType!=='mouse')return;hover=false;pinned=false;sync();};
  const click=e=>{if(e.detail>0&&hover){hover=false;pinned=false;}else{pinned=!pinned;}sync();};
  button.addEventListener('pointerenter',enter);
  button.addEventListener('pointerleave',leave);
  button.addEventListener('click',click);
  button.addEventListener('blur',leave);
  cleanups.push(()=>{button.removeEventListener('pointerenter',enter);button.removeEventListener('pointerleave',leave);button.removeEventListener('click',click);button.removeEventListener('blur',leave);});
 });
 return ()=>cleanups.forEach(fn=>fn());
}

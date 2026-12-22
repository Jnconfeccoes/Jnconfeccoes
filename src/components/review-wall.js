import { instagramLink } from './shared.js';
import { escapeHtml as e } from '../lib/utils.js';

const projects = [
 {id:'mulheres-privilegiadas',name:'Mulheres Privilegiadas',category:'Grupos e encontros',text:'Camiseta rosa com ilustração em vinho, flores e a identidade do encontro em destaque.'},
 {id:'divas-do-asfalto',name:'Divas do asfalto',category:'Equipes de corrida',text:'Camiseta preta com arte de corrida em rosa, branco e laranja para identificar o grupo.'},
 {id:'reacende-a-chama',name:'Reacende a chama',category:'Eventos e encontros',text:'Sobre o tecido marrom, a chama em vermelho e amarelo acompanha a mensagem em branco.'},
 {id:'terceirao-2025',name:'Terceirão 2025',category:'Turmas e formaturas',text:'Camiseta clara com estampa marrom nas costas, ampulheta e nome personalizado junto à barra.'},
 {id:'taurus',name:'Taurus Gym Fitness',category:'Uniformes e marcas',text:'Identidade da academia em azul e branco, aplicada na frente da camiseta preta.'},
 {id:'festival-consumidor',name:'Festival do consumidor · Jubiabá',category:'Campanhas e empresas',text:'Camiseta de campanha com lettering colorido e a marca Jubiabá em branco sobre o preto.'},
 {id:'minimos-detalhes',name:'Nos mínimos detalhes',category:'Projetos personalizados',text:'Camiseta branca com respingos em rosa e tipografia preta integrada ao desenho de um pincel.'},
 {id:'meu-amigo',name:'Meu amigo Espírito Santo',category:'Grupos e encontros',text:'Azul-claro com arte colorida nas costas: ilustrações lúdicas, arco-íris e a mensagem do projeto.'},
];

function card(item) {
 return `<article class="review-card"><div class="review-photo review-project-photo"><img src="/assets/images/reviews/${item.id}.png" alt="Camiseta do projeto ${e(item.name)}, imagem tratada a partir da foto original" width="1254" height="1254" loading="lazy" decoding="async"><span>${e(item.category)}</span></div><div class="review-copy"><span class="review-demo">PROJETO JN</span><p class="review-description">${e(item.text)}</p><p class="review-project-name">${e(item.name)}</p></div></article>`;
}

export function reviewWall() {
 const columns=[0,1,2].map(i=>{
  const cards=projects.filter((_,index)=>index%3===i).map(card).join('');
  return `<div class="review-lane"><div class="review-track"><div class="review-group">${cards}</div><div class="review-group review-duplicate" aria-hidden="true" inert>${cards}</div></div></div>`;
 }).join('');
 return `<section class="container review-section portfolio-opening" aria-labelledby="review-title"><div class="review-heading"><div><span class="eyebrow">PORTFÓLIO / JN CONFECÇÕES</span><h1 id="review-title">Quem veste,<br><em>conta a história.</em></h1></div><div class="portfolio-instagram"><span class="eyebrow">ACOMPANHE A JN DE PERTO</span><p>Mais peças, bastidores e novidades<br> no Instagram da loja.</p>${instagramLink()}</div></div><div id="review-wall" class="review-stage"><div class="review-perspective">${columns}</div></div><p class="review-notice">Fotos de projetos da JN, tratadas para apresentação.</p><p class="review-hint">Passe o mouse sobre uma coluna para ler com calma.</p></section>`;
}

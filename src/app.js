import { header, footer, shirtDoodles } from './components/shared.js';
import { home, bindHome } from './pages/home.js';
import { catalog, bindCatalog } from './pages/catalog.js';
import { portfolio, bindPortfolio } from './pages/portfolio.js';
import { playIntro } from './components/intro.js';

import { quote, bindQuote } from './pages/quote.js';

import { loadCatalog } from './lib/store.js';
const root=document.querySelector('#app');
let cleanup, products, contactObserver;
let theme='dark';
try { theme=localStorage.getItem('jn-theme')==='light'?'light':'dark'; } catch {}
document.documentElement.dataset.theme=theme;
const titles={inicio:'Sua ideia, nossa costura.',catalogo:'Catálogo de modelos',portfolio:'Ideias para a sua marca',orcamento:'Peça seu orçamento',contato:'Fale com a JN'};
function route(){
 cleanup?.();cleanup=null;
 contactObserver?.disconnect();
 const [path,query='']=(location.hash.slice(1)||'inicio').split('?');
 const page=Object.hasOwn(titles,path)?path:'inicio',params=new URLSearchParams(query);
 let content;
 if(page==='catalogo')content=catalog(products);
 else if(page==='portfolio')content=portfolio(products);
 else if(page==='orcamento')content=quote(params.get('modelo'));

 else content=home(products);
 document.title=titles[page]+' | JN Confecções';
 root.innerHTML=header(page)+`<main id="conteudo" tabindex="-1">${content}</main>`+footer();
 const floatingContact=root.querySelector('.whatsapp-float');
 contactObserver=new IntersectionObserver(([entry])=>{floatingContact.hidden=entry.isIntersecting;},{threshold:0});
 contactObserver.observe(root.querySelector('#contato'));
 root.querySelectorAll('.page-intro, .catalog-preview .section-title').forEach(el=>{el.classList.add('with-doodles');el.insertAdjacentHTML('beforeend',shirtDoodles());});
 const themeButton=root.querySelector('.theme-toggle');
 const syncTheme=()=>{themeButton.textContent=theme==='dark'?'☀':'☾';themeButton.setAttribute('aria-label',theme==='dark'?'Ativar tema claro':'Ativar tema escuro');themeButton.setAttribute('aria-pressed',String(theme==='light'));document.documentElement.dataset.theme=theme;};
 syncTheme();
 themeButton.onclick=()=>{theme=theme==='dark'?'light':'dark';syncTheme();try{localStorage.setItem('jn-theme',theme);}catch{}};
 const menu=root.querySelector('.menu-toggle'),nav=root.querySelector('#navigation');
 menu.onclick=()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');nav.classList.toggle('open',open);};
 nav.onclick=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');};
 if(page==='catalogo')cleanup=bindCatalog(root,products);
 else if(page==='portfolio')cleanup=bindPortfolio(root);

 else if(page==='orcamento')cleanup=bindQuote(root);

 else if(page==='inicio'||page==='contato')bindHome(root);
 if(page==='contato')requestAnimationFrame(()=>root.querySelector('#contato').scrollIntoView());
 else window.scrollTo(0,0);
}
try{products=await loadCatalog();route();addEventListener('hashchange',route);playIntro();}
catch{root.innerHTML='<main class="noscript"><h1>JN Confecções</h1><p>Não foi possível carregar o catálogo agora.</p><a href="https://wa.me/5575982124491">Falar com a JN pelo WhatsApp</a></main>';}

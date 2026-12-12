import { header, footer, shirtDoodles } from './components/shared.js';
import { home, bindHome } from './pages/home.js';
import { catalog, bindCatalog } from './pages/catalog.js';
import { portfolio } from './pages/portfolio.js';
import { quote, bindQuote } from './pages/quote.js';
import { admin, bindAdmin } from './pages/admin.js';
import { loadCatalog, readStore } from './lib/store.js';
const root=document.querySelector('#app');
let cleanup, products;
let theme='dark';
try { theme=localStorage.getItem('jn-theme')==='light'?'light':'dark'; } catch {}
document.documentElement.dataset.theme=theme;
const titles={inicio:'Sua ideia, nossa costura.',catalogo:'Catálogo de modelos',portfolio:'Ideias para a sua marca',orcamento:'Peça seu orçamento',admin:'Estúdio local',contato:'Fale com a JN'};
function route(){
 cleanup?.();cleanup=null;
 const [path,query='']=(location.hash.slice(1)||'inicio').split('?');
 const page=Object.hasOwn(titles,path)?path:'inicio',params=new URLSearchParams(query);
 let content;
 const preview=page==='catalogo'&&params.get('preview')==='1';
 const shown=preview?(readStore().products??products):products;
 if(page==='catalogo')content=catalog(shown);
 else if(page==='portfolio')content=portfolio(products);
 else if(page==='orcamento')content=quote(params.get('modelo'));
 else if(page==='admin')content=admin();
 else content=home(products);
 document.title=titles[page]+' | JN Confecções';
 root.innerHTML=header(page)+`<main id="conteudo" tabindex="-1">${preview?'<div class="preview-banner">PRÉVIA LOCAL · As alterações não estão publicadas. <a href="#admin">Voltar ao painel</a></div>':''}${content}</main>`+footer();
 root.querySelectorAll('.page-intro, .catalog-preview .section-title').forEach(el=>{el.classList.add('with-doodles');el.insertAdjacentHTML('beforeend',shirtDoodles());});
 const themeButton=root.querySelector('.theme-toggle');
 const syncTheme=()=>{themeButton.textContent=theme==='dark'?'☀':'☾';themeButton.setAttribute('aria-label',theme==='dark'?'Ativar tema claro':'Ativar tema escuro');themeButton.setAttribute('aria-pressed',String(theme==='light'));document.documentElement.dataset.theme=theme;};
 syncTheme();
 themeButton.onclick=()=>{theme=theme==='dark'?'light':'dark';syncTheme();try{localStorage.setItem('jn-theme',theme);}catch{}};
 const menu=root.querySelector('.menu-toggle'),nav=root.querySelector('#navigation');
 menu.onclick=()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');nav.classList.toggle('open',open);};
 nav.onclick=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');};
 if(page==='catalogo')cleanup=bindCatalog(root,shown);
 else if(page==='orcamento')cleanup=bindQuote(root);
 else if(page==='admin')bindAdmin(root,products);
 else if(page==='inicio'||page==='contato')bindHome(root);
 if(page==='contato')requestAnimationFrame(()=>root.querySelector('#contato').scrollIntoView());
 else window.scrollTo(0,0);
}
try{products=await loadCatalog();route();addEventListener('hashchange',route);}
catch{root.innerHTML='<main class="noscript"><h1>JN Confecções</h1><p>Não foi possível carregar o catálogo agora.</p><a href="https://wa.me/5575982124491">Falar com a JN pelo WhatsApp</a></main>';}

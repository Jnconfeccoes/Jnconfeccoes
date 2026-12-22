const seenKey='jn-intro-seen-v1';
let activeIntro;

export function shouldShowIntro({seen=false,reduced=false,page='inicio',force=false}={}) {
 return !reduced && page!=='admin' && (force||!seen);
}

export function playIntro() {
 if(activeIntro)return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const page=(location.hash.slice(1)||'inicio').split('?')[0];
 let seen=false;
 try{seen=sessionStorage.getItem(seenKey)==='1';}catch{}
 if(!shouldShowIntro({seen,reduced:motion.matches,page,force:new URLSearchParams(location.search).get('abertura')==='1'}))return;
 const overlay=document.createElement('div');
 overlay.className='brand-intro';
 overlay.setAttribute('role','dialog');
 overlay.setAttribute('aria-modal','true');
 overlay.setAttribute('aria-label','Abertura da JN Confecções');
 overlay.innerHTML=`<button type="button" class="intro-skip">Pular abertura <span aria-hidden="true">↗</span></button><div class="intro-composition"><span class="intro-eyebrow">CADA IDEIA COMEÇA COM UM FIO.</span><div class="intro-art" aria-hidden="true"><svg viewBox="0 0 520 400" fill="none"><defs><path id="intro-thread-path" d="M25 280 C100 340 135 245 80 230 C20 210 70 340 140 280 L140 120 Q140 80 180 80 H340 Q380 80 380 120 V280 Q380 320 340 320 H180 Q140 320 140 280"/><mask id="intro-thread-mask"><path d="M25 280 C100 340 135 245 80 230 C20 210 70 340 140 280 L140 120 Q140 80 180 80 H340 Q380 80 380 120 V280 Q380 320 340 320 H180 Q140 320 140 280" class="intro-draw" pathLength="1" stroke="white" stroke-width="12"/></mask><linearGradient id="intro-metal" x1="-60" x2="0" y1="-4" y2="4" gradientUnits="userSpaceOnUse"><stop stop-color="#8198a9"/><stop offset=".45" stop-color="#fff"/><stop offset=".7" stop-color="#b8cad5"/><stop offset="1" stop-color="#eff8ff"/></linearGradient></defs><g class="intro-thread" mask="url(#intro-thread-mask)"><use href="#intro-thread-path" stroke="#079fd6" stroke-width="4" stroke-linecap="round"/><use href="#intro-thread-path" stroke="#9deaff" stroke-width="1.5" stroke-dasharray="3 6"/></g><g class="intro-needle"><g><path d="M0 0 L-55 -3 Q-68 0 -55 3 Z" fill="url(#intro-metal)" stroke="#b4c9d5" stroke-width=".5"/><ellipse cx="-55" cy="0" rx="5" ry="1.1" fill="#16384b"/><animateMotion dur="1.65s" begin=".15s" fill="freeze" rotate="auto"><mpath href="#intro-thread-path"/></animateMotion></g></g></svg><div class="intro-logo"><img src="/assets/images/logo.jpg" width="700" height="742" alt=""></div></div><div class="intro-wordmark"><strong>JN <span>Confecções</span></strong><p>Sua ideia, nossa costura.</p></div></div>`;
 const root=document.querySelector('#app');
 const previousFocus=document.activeElement;
 const wasInert=root.inert;
 root.inert=true;
 document.body.append(overlay);
 document.body.classList.add('intro-open');
 const skip=overlay.querySelector('.intro-skip');
 let timer;
 const finish=()=>{
  clearTimeout(timer);
  overlay.remove();
  root.inert=wasInert;
  document.body.classList.remove('intro-open');
  document.removeEventListener('keydown',onKey);
  window.removeEventListener('hashchange',finish);
  motion.removeEventListener('change',onMotion);
  try{sessionStorage.setItem(seenKey,'1');}catch{}
  if(previousFocus?.isConnected&&previousFocus!==document.body)previousFocus.focus({preventScroll:true});
  activeIntro=null;
 };
 const onKey=event=>{
  if(event.key==='Escape')finish();
  else if(event.key==='Tab'){event.preventDefault();skip.focus();}
 };
 const onMotion=()=>{if(motion.matches)finish();};
 activeIntro=finish;
 skip.addEventListener('click',finish,{once:true});
 overlay.querySelector('img').addEventListener('error',finish,{once:true});
 document.addEventListener('keydown',onKey);
 window.addEventListener('hashchange',finish,{once:true});
 motion.addEventListener('change',onMotion);
 skip.focus({preventScroll:true});
 timer=setTimeout(finish,3300);
}

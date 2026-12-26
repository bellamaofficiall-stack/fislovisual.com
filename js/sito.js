/* Steve: parti comuni del sito Fislo */
{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],fermo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const radice=document.documentElement,b=$('.apri'),testa=$('.testa');
const menu=v=>{radice.classList.toggle('aperto',v);b.setAttribute('aria-expanded',v);b.textContent=v?'Chiudi':'Menu'};
b.onclick=()=>menu(!radice.classList.contains('aperto'));$$('#menu a').forEach(a=>a.addEventListener('click',()=>menu(false)));addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
let prima=0;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-prima)<4)return;testa.classList.toggle('via',y>prima&&y>200);prima=y},{passive:true});
$$('img[data-riserva]').forEach(i=>{const f=()=>{i.onerror=null;i.src=i.dataset.riserva};i.onerror=f;if(i.complete&&!i.naturalWidth&&i.currentSrc)f()});
/* scotch del logo */
const app=$('.adesivo');if(app){const t=app;let n=0;const pulisci=()=>app.classList.remove('dondola','staccata');t.onpointerenter=()=>{if(!app.classList.contains('staccata')&&performance.now()>1700)app.classList.add('dondola')};t.onclick=()=>{pulisci();void app.offsetWidth;app.classList.add('staccata');clearTimeout(n);n=setTimeout(pulisci,1750)};app.addEventListener('animationend',e=>e.target===app&&app.classList.remove('dondola'))}
/* strisce dei clienti: seguono la velocita' di chi scorre, si fermano fuori schermo */
const stri=$$('.corre');if(stri.length&&!fermo){const an=stri.map(e=>e.getAnimations()[0]).filter(Boolean);let y=scrollY,k=1,on=false;const giro=()=>{if(!on)return;const d=Math.abs(scrollY-y);y=scrollY;k+=(1+Math.min(7,d*.12)-k)*.09;an.forEach(a=>a.playbackRate=k);requestAnimationFrame(giro)};new IntersectionObserver(l=>{const v=l[0].isIntersecting;an.forEach(a=>v?a.play():a.pause());if(v&&!on){on=true;y=scrollY;giro()}on=v}).observe($('.strisce'))}
/* numeri che salgono */
const vede=(els,f,o={threshold:.4})=>{const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);f(x.target)}}),o);els.forEach(e=>io.observe(e))};
const anima=(ms,f)=>{const t0=performance.now(),g=t=>{const u=Math.min(1,(t-t0)/ms);f(1-Math.pow(1-u,4));u<1&&requestAnimationFrame(g)};requestAnimationFrame(g)};
if(!fermo)vede($$('[data-conta]'),e=>{const v=+e.dataset.conta;anima(1600,u=>e.textContent=String(Math.round(v*u)).replace(/\B(?=(\d{3})+$)/g,'.'))});
/* barra ferma al 17% */
$$('.libro').forEach(l=>{const c=$('[data-perc]',l),bar=$('.carica i',l),es=$('.esito',l),sp=$('[data-spingi]',l);const metti=p=>{bar.style.setProperty('--p',p/100);c.textContent=Math.round(p)};
if(!fermo){metti(0);vede([l],()=>anima(1500,u=>metti(17*u)),{threshold:.25})}
const frasi=['Quasi. Torna a 17.','Niente da fare, la vita non si carica.','Al 18% c’è un altro libro. Forse.'];let k=0,occ=false;
sp.onclick=()=>{if(occ)return;occ=true;const fine=()=>{metti(17);es.textContent=frasi[k++%frasi.length];occ=false};if(fermo)return fine();anima(900,u=>metti(17+.9*u));setTimeout(()=>{c.textContent='18'},950);setTimeout(()=>{anima(260,u=>metti(18-u));setTimeout(fine,280)},1350)}});
/* filtri portfolio */
$$('.filtri button').forEach(x=>x.onclick=()=>{$$('.filtri button').forEach(y=>y.setAttribute('aria-pressed',y===x));const fa=()=>$$('.archivio .video').forEach(v=>v.hidden=!!x.dataset.filtro&&v.dataset.tipo!==x.dataset.filtro);document.startViewTransition&&!fermo?document.startViewTransition(fa):fa()});
/* vetrina: la categoria che stai guardando */
const rep=$$('.reparti a');if(rep.length){const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting)rep.forEach(a=>{const q=a.hash==='#'+x.target.id;q?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current');if(q){const p=a.parentElement;p.scrollTo({left:a.offsetLeft-p.clientWidth/2+a.clientWidth/2,behavior:fermo?'auto':'smooth'})}})}),{rootMargin:'-30% 0px -60%'});rep.forEach(a=>io.observe($(a.hash)))}
/* contatti: prepara l'email nel programma di posta */
const f=$('form[data-a]');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f),az=d.get('azienda').trim();location.href=`mailto:${f.dataset.a}?subject=${encodeURIComponent('Progetto di '+d.get('nome').trim()+(az?', '+az:''))}&body=${encodeURIComponent(d.get('messaggio'))}`;$('.esito',f).textContent='Si apre il tuo programma di posta: controlla e invia da lì. Se non succede niente, scrivi a '+f.dataset.a+'.'};
/* vortice Bel Lama: disegnato una volta sola, poi gira col CSS */
const C={c:'#3db7cd',c2:'#36a0b5',cs:'#2c8296',r:'#f53537',rs:'#c52526',g:'#f7ba37',a:'#f79233',l:'#fcf5eb'};
$$('canvas.vortice').forEach(cv=>{const c=cv.getContext('2d'),W=cv.width,R=W*.72;const gr=c.createRadialGradient(W/2,W/2,0,W/2,W/2,R);gr.addColorStop(0,C.c);gr.addColorStop(1,C.c2);c.fillStyle=gr;c.beginPath();c.arc(W/2,W/2,W/2,0,7);c.fill();c.clip();c.translate(W/2,W/2);
const lama=(th,gi,w0,col,r0,r1=1.5,coda)=>{const A=[],B=[];for(let i=0;i<=50;i++){const u=i/50,r=R*(r0+(r1-r0)*u**1.35),a=th+gi*u**.62;let w=w0*u**.55;if(coda)w*=Math.sin(Math.PI*u)**.8;A.push([Math.cos(a-w*.35)*r,Math.sin(a-w*.35)*r]);B.unshift([Math.cos(a+w*.65)*r,Math.sin(a+w*.65)*r])}c.beginPath();A.concat(B).forEach(p=>c.lineTo(...p));c.fillStyle=col;c.fill()};
for(const a of [.2,2.35,4.4])lama(a,1.5,1,C.cs,.1);lama(.95,1.55,.92,C.g,.14);lama(1.13,1.5,.62,C.r,.2);lama(1.4,1.42,.3,C.rs,.34);lama(3,1.6,.98,C.r,.12);lama(3.38,1.5,.52,C.a,.24);lama(3.03,1.52,.26,C.rs,.32);lama(5.15,1.5,.72,C.g,.18);lama(5.35,1.42,.4,C.r,.3);lama(1.02,1.5,.17,C.l,.28,1,1);lama(3.72,1.42,.15,C.l,.34,1.05,1)});
}

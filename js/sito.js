/* Steve: parti comuni del sito Fislo */
{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],fermo=matchMedia('(prefers-reduced-motion:reduce)').matches,legato=CSS.supports('animation-timeline:view()'),M='cubic-bezier(.16,1,.3,1)';
const radice=document.documentElement,b=$('.apri'),testa=$('.testa');
/* menu del telefono */
const menu=v=>{radice.classList.toggle('aperto',v);b.setAttribute('aria-expanded',v);b.textContent=v?'Chiudi':'Menu'};
b.onclick=()=>menu(!radice.classList.contains('aperto'));$$('#menu a').forEach(a=>a.addEventListener('click',()=>menu(false)));addEventListener('keydown',e=>{if(e.key==='Escape'&&radice.classList.contains('aperto')){menu(false);b.focus()}});matchMedia('(min-width:821px)').addEventListener('change',e=>e.matches&&menu(false));addEventListener('pageshow',e=>e.persisted&&menu(false));
/* testata: sparisce scendendo, torna salendo */
let prima=scrollY;addEventListener('scroll',()=>{const y=Math.max(0,scrollY);if(Math.abs(y-prima)<6)return;testa.classList.toggle('via',y>prima&&y>200);prima=y},{passive:true});
testa.addEventListener('focusin',()=>testa.classList.remove('via'));

/* entrate: quello che sta sotto lo schermo arriva quando ci passi. Se lo script non parte, la pagina e' già tutta visibile */
const vede=(els,f,o={threshold:.4})=>{const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);f(x.target)}}),o);els.forEach(e=>io.observe(e))};
const arriva=(e,i=0,k={})=>{e.classList.remove('giu');e.animate([{opacity:0,translate:`0 ${k.y??46}px`,scale:k.s??1},{opacity:1,translate:'0 0',scale:1}],{duration:k.ms??1000,delay:Math.min(i,7)*75,easing:M,fill:'backwards'})};
/* titoli: le parole salgono una dopo l'altra da dietro la riga, poi il testo torna normale */
const titolo=e=>{e.classList.remove('giu');const testo=[...e.childNodes],p=[];if(testo.some(n=>n.nodeType!==3))return arriva(e);const parole=e.textContent.trim().split(/[ \n]+/);e.textContent='';parole.forEach((w,i)=>{const f=document.createElement('span'),d=document.createElement('span');f.className='parola';d.textContent=w;f.append(d);if(i)e.append(' ');e.append(f);p.push(d)});
const a=p.map((d,i)=>d.animate([{transform:'translateY(112%) rotate(4deg)'},{transform:'none'}],{duration:1050,delay:i*70,easing:M,fill:'backwards'}));Promise.all(a.map(x=>x.finished)).catch(()=>0).then(()=>e.replaceChildren(...testo))};
if(!fermo){const stretto=matchMedia('(max-width:900px)').matches,sotto=e=>e.getBoundingClientRect().top>innerHeight*.94,fila=e=>stretto&&e.closest('.scaffale ul')||e,gruppi=new Map;
const segna=(sel,f)=>$$(sel).filter(sotto).forEach(e=>{e.classList.add('giu');const k=fila(e);gruppi.has(k)||gruppi.set(k,[]);gruppi.get(k).push([e,f])});
segna('main h2:not(.numeri h2,.invito h2,.pagine h2,.dati h2)',titolo);
segna('.servizi dl div,.scaffale li,.scaffale>div>p,.anche-questi dl div,.griglia .video,.casi article,.anche,.filtri,.chiudi p,.chiudi .tasto,.clienti .tasto,.perche p,.perche h2~p,.vlog .social li,.pagine p,.pagine .tasto,.conto p,.serie .testo>*,.video-3 .video,.detto-u>:not(h2),.branco .social li,.conta span,.libro .due>div,.scrivi form,.diretto,.piede .dentro>*',(e,i)=>arriva(e,i,e.matches('li,.video')?{s:.96,y:60}:{}));
if(!legato)segna('.canale,.numeri table,.motto',(e,i)=>arriva(e,i));
/* il lama di carta: prima le lettere, poi si attaccano i due pezzi di scotch */
segna('.canali .lama .pezzo',(e,i)=>{e.classList.remove('giu');e.animate([{opacity:0,transform:'scale(2.3) rotate(26deg)'},{opacity:1,transform:'none'}],{duration:440,delay:420+i*190,easing:'cubic-bezier(.3,0,.2,1.35)',fill:'backwards'})});
const io=new IntersectionObserver(l=>{let i=0;l.forEach(x=>{const su=x.boundingClientRect.bottom<0;if(!x.isIntersecting&&!su)return;io.unobserve(x.target);gruppi.get(x.target).forEach(([e,f])=>su?e.classList.remove('giu'):f(e,i++))})},{rootMargin:'0px 0px -9%'});gruppi.forEach((_,k)=>io.observe(k));
/* dove lo scorrimento non puo' guidare le animazioni, la frase si accende da sola */
if(!legato)vede($$('.manifesto'),m=>$$('span',m).forEach((s,i)=>s.animate([{opacity:.14},{opacity:1}],{duration:700,delay:i*70,fill:'backwards'})),{threshold:.35})}

/* scotch del logo */
const app=$('.adesivo');if(app){let n=0;const pulisci=()=>app.classList.remove('dondola','staccata');app.onpointerenter=()=>{if(!app.classList.contains('staccata')&&performance.now()>1700)app.classList.add('dondola')};app.onclick=()=>{pulisci();void app.offsetWidth;app.classList.add('staccata');clearTimeout(n);n=setTimeout(pulisci,1750)};app.addEventListener('animationend',e=>e.target===app&&app.classList.remove('dondola'))}
/* strisce dei clienti: seguono la velocita' di chi scorre, si fermano fuori schermo */
const stri=$$('.corre');if(stri.length&&!fermo){const an=stri.map(e=>e.getAnimations()[0]).filter(Boolean);let y=scrollY,k=1,on=false;const giro=()=>{if(!on)return;const d=Math.abs(scrollY-y);y=scrollY;k+=(1+Math.min(7,d*.12)-k)*.09;an.forEach(a=>a.playbackRate=k);requestAnimationFrame(giro)};new IntersectionObserver(l=>{const v=l.at(-1).isIntersecting;an.forEach(a=>v?a.play():a.pause());if(v&&!on){on=true;y=scrollY;giro()}on=v}).observe($('.strisce'))}
/* numeri che salgono */
const anima=(ms,f)=>{const t0=performance.now(),g=t=>{const u=Math.min(1,Math.max(0,(t-t0)/ms));f(1-Math.pow(1-u,4));u<1&&requestAnimationFrame(g)};requestAnimationFrame(g)};
if(!fermo)vede($$('[data-conta]'),e=>{const v=+e.dataset.conta;/* tiene il posto del numero finale: il testo accanto non balla */if(getComputedStyle(e).display!=='block')e.style.minWidth=e.offsetWidth+'px';anima(1600,u=>e.textContent=String(Math.round(v*u)).replace(/\B(?=(\d{3})+$)/g,'.'))});
/* barra ferma al 17% */
$$('.libro').forEach(l=>{const c=$('[data-perc]',l),bar=$('.carica i',l),es=$('.esito',l),sp=$('[data-spingi]',l);const metti=p=>{bar.style.setProperty('--p',p/100);c.textContent=Math.round(p)};
if(!fermo){metti(0);vede([l],()=>anima(1500,u=>metti(17*u)),{threshold:.25})}
const frasi=['Quasi. Torna a 17.','Niente da fare, la vita non si carica.','Al 18% c’è un altro libro. Forse.'];let k=0,occ=false;
sp.onclick=()=>{if(occ)return;occ=true;const fine=()=>{metti(17);es.textContent=frasi[k++%frasi.length];occ=false};if(fermo)return fine();anima(900,u=>metti(17+.9*u));setTimeout(()=>{c.textContent='18'},950);setTimeout(()=>{anima(260,u=>metti(18-u));setTimeout(fine,280)},1350)}});
/* filtri dei lavori: le schede che restano scivolano al posto nuovo */
$$('.filtri button').forEach(x=>x.onclick=()=>{$$('.filtri button').forEach(y=>y.setAttribute('aria-pressed',y===x));const v=$$('.archivio .video'),fa=()=>v.forEach(e=>{e.hidden=!!x.dataset.filtro&&e.dataset.tipo!==x.dataset.filtro;e.classList.remove('giu')});if(!document.startViewTransition||fermo)return fa();v.forEach((e,i)=>{const r=e.getBoundingClientRect();e.style.viewTransitionName=r.bottom>-600&&r.top<innerHeight+600?'v'+i:''});radice.classList.add('filtra');document.startViewTransition(fa).finished.finally(()=>{radice.classList.remove('filtra');v.forEach(e=>e.style.viewTransitionName='')})});
/* vetrina: la pillola segue la categoria che stai guardando */
const rep=$$('.reparti a');if(rep.length){const p=rep[0].parentElement,pil=$('i',p);let ora;const metti=a=>{ora=a;rep.forEach(x=>x===a?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'));pil.style.width=a.offsetWidth+'px';pil.style.translate=a.offsetLeft+'px 0';pil.style.opacity=1;p.scrollTo({left:a.offsetLeft-p.clientWidth/2+a.clientWidth/2,behavior:fermo?'auto':'smooth'})};
const io=new IntersectionObserver(l=>l.forEach(x=>{const a=rep.find(a=>a.hash==='#'+x.target.id);if(x.isIntersecting)metti(a);else if(a===ora&&x.boundingClientRect.top>0&&a===rep[0]){ora=null;a.removeAttribute('aria-current');pil.style.opacity=0}}),{rootMargin:'-30% 0px -60%'});rep.forEach(a=>io.observe($(a.hash)));new ResizeObserver(()=>ora&&metti(ora)).observe(p)}
/* vetrina: il carosello, coi nomi dei set che seguono la foto e il link giusto sotto */
$$('.giostra').forEach(g=>{const f=$('.nastro-foto',g),b=$$('.scelte button',g),l=$$('a',f),v=$('.vai',g),fr=$$('.freccia',g);const vai=k=>f.scrollTo({left:k*f.clientWidth,behavior:fermo?'auto':'smooth'}),dove=()=>Math.round(f.scrollLeft/Math.max(1,f.clientWidth)),qui=()=>{const i=dove();b.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));l.forEach((x,k)=>x.tabIndex=k===i?0:-1);v.href=l[i].href;fr.forEach(x=>x.disabled=!l[i+ +x.dataset.va])};fr.forEach(x=>x.onclick=()=>vai(dove()+ +x.dataset.va));b.forEach((x,k)=>x.onclick=()=>vai(k));f.addEventListener('scroll',qui,{passive:true});qui()});
/* contatti: prepara l'email nel programma di posta */
const f=$('form[data-a]');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f),az=d.get('azienda').trim();location.href=`mailto:${f.dataset.a}?subject=${encodeURIComponent('Progetto di '+d.get('nome').trim()+(az?', '+az:''))}&body=${encodeURIComponent(d.get('messaggio'))}`;$('.esito',f).textContent='Si apre il tuo programma di posta: controlla e invia da lì. Se non succede niente, scrivi a '+f.dataset.a+'.'};
}

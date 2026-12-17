// We Learn Together, página de inicio. Muestra los niveles y abre cada uno en esta misma ventana.
(()=>{
const SITE='https://sites.google.com/view/welearntogetheruniandes/',CDN='https://cdn.jsdelivr.net/gh/welearntogetherfenicia/Welearntogetherimages@',VER=['3053132a61dae4b73d81b1bc80def51a753e93d7','main'];
const LOCAL=window.WLT_LOCAL||'';
// código, nombre, MCER, color, color oscuro, temas, texto, archivo, clave de progreso
const L=[
['S1','Starter 1','Pre-A1 to A1','#1e76ac','#155a85',12,'Learn basic English to introduce yourself, share simple information, and navigate the classroom environment.','starter-1-v2.js','s1','starter-1'],
['S2','Starter 2','A1','#1e6091','#164a70',12,'Describe people and objects, talk about your daily routine, and answer simple questions with confidence.','starter-2-v2.js','s2','starter-2'],
['E1','Elementary 1','A1 to A2','#2b7a58','#1b5a40',11,'Talk about your daily life, past experiences, and personal interests using clear and simple sentences.','Elementary-1/elementary-1.js','e1','elementary-1'],
['E2','Elementary 2','A2','#2d6a4f','#1b4332',12,'Talk about plans and predictions, give advice, and explain rules and permission.','elementary-2/elementary-2.js','e2','elementary-2'],
['P1','Pre-Intermediate 1','A2 to B1','#ad4a10','#7a3009',11,'Talk about your experiences, past habits, and the changes in your life.','pre-Intermediate-1/pre-intermediate-1.js','p1','pre-intermediate-1'],
['P2','Pre-Intermediate 2','B1','#b83a22','#7d2212',12,'Master real-life conversations and express your ideas clearly across various social contexts.','pre-intermediate%202/pre-intermediate-2.js','p2','pre-intermediate-2'],
['INT','Intermediate','B1 to B2','#5f4a6e','#3d2d49',13,'Tell stories, report what people say, and talk about regrets and possibilities.','intermediate/intermediate.js','int','intermediate'],
['UI','Upper-Intermediate','B2','#a5101b','#5f0a12',14,'Communicate fluently in academic and work settings while handling advanced language structures naturally.','upper-intermediate/upper-intermediate.js','ui','upper-intermediate'],
['ADV','Advanced','B2','#780000','#3f0000',15,'Write essays, speak in public, and read and listen critically, with practice for international exams.','advanced/advanced.js','adv','advanced']];
const font=document.createElement('link');font.rel='stylesheet';font.href='https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;800&display=swap';document.head.append(font);
// Cambia de pantalla: quita los estilos y eventos de la anterior
let hooks=[],snd=[],level=-1;const add=window.addEventListener,Au=window.Audio;
const free=()=>{window.addEventListener=add;window.Audio=Au};
const clear=()=>{hooks.forEach(h=>window.removeEventListener(...h));hooks=[];snd.forEach(a=>{a.pause();try{a.currentTime=a.duration||0}catch{}});snd=[];document.querySelectorAll('head style').forEach(x=>x.remove())};
const style=c=>{const x=document.createElement('style');x.textContent=c;document.head.append(x)};
const CSS=`*{box-sizing:border-box}body{margin:0;background:#f6f9f8;color:#1f2937;font:16px/1.55 "Plus Jakarta Sans",system-ui,sans-serif;}
.pg{overflow-x:clip}.hero{overflow:clip}
.in{max-width:1120px;margin:auto;padding:0 20px}
.hero{background:linear-gradient(120deg,#1f625d,#103f3c);color:#fff;padding:clamp(34px,6vw,64px) 0 clamp(30px,5vw,54px)}
h1{margin:0}.l1{display:block;text-align:center;font-size:clamp(45px,8.6vw,98px);line-height:1;letter-spacing:-.035em;font-weight:800;text-wrap:balance}
.rope{display:flex;position:relative;margin:clamp(20px,3vw,34px) 0 0;gap:clamp(18px,3vw,38px)}.rope::before{content:"";position:absolute;top:0;left:-100vw;right:-100vw;height:4px;background:#d9b382}
.wd{display:flex;gap:clamp(4px,.9vw,11px);flex:9 1 0}.wd+.wd{flex:4 1 0}
.lt{flex:1 1 0;min-width:0;position:relative;padding-top:clamp(16px,2.6vw,30px);transform-origin:50% 0;transform:rotate(var(--r))}
.lt svg{position:absolute;top:2px;left:12%;width:76%;height:clamp(16px,2.6vw,30px)}
.lt i{display:block;font-style:normal;background:#fff;color:var(--c);border-radius:clamp(5px,.9vw,10px);overflow:hidden;text-align:center;font-weight:800;font-size:clamp(27px,5vw,58px);line-height:1.25;border-top:clamp(7px,1.3vw,14px) solid var(--c);box-shadow:3px 4px 0 rgba(0,0,0,.28)}
.wd+.wd .lt i{background:#ffd28f;color:#103f3c;border-top-color:#f4a261}
@media(prefers-reduced-motion:no-preference){.lt{animation:sw 1.9s ease-out both;animation-delay:calc(var(--n)*45ms)}}
@keyframes sw{0%{transform:rotate(17deg)}25%{transform:rotate(-12deg)}50%{transform:rotate(7deg)}75%{transform:rotate(-4deg)}100%{transform:rotate(var(--r))}}
@media(max-width:599px){.rope{flex-direction:column;gap:20px}.wd,.wd+.wd{flex:none}.wd+.wd{width:44%;align-self:center}.wd+.wd::before{content:"";position:absolute;left:-100vw;right:-100vw;height:4px;background:#d9b382}}
.mot{background:#ffd28f}.mot p{margin:0;text-align:center;padding:18px 0;font-size:clamp(20px,3vw,28px);font-weight:800;line-height:1.25}
h2{font-size:clamp(23px,3vw,30px);line-height:1.2;margin:44px 0 4px}.ce{text-align:center}
.signs{display:flex;flex-wrap:wrap;justify-content:center;gap:12px 18px;margin:46px 0 22px}.signs span{background:#1f625d;color:#fff;font-size:clamp(25px,3.8vw,40px);font-weight:800;letter-spacing:-.02em;line-height:1.15;padding:12px 26px 14px;border-radius:12px;border-top:9px solid #103f3c;box-shadow:3px 4px 0 rgba(16,63,60,.22);transform:rotate(-1.2deg)}.signs span+span{background:#ffd28f;color:#103f3c;border-top-color:#f4a261;transform:rotate(1.2deg)}
.sub{text-align:center;margin:0 auto;max-width:62ch;font-size:17px;text-wrap:balance}
.grid{list-style:none;margin:30px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:34px 26px}
.grid li{position:relative;padding-top:46px;display:flex}
.grid li::before{content:"";position:absolute;top:4px;left:-13px;right:-13px;height:4px;background:#8a6a45}.grid li:nth-child(3n+1)::before{left:-400px}.grid li:nth-child(3n)::before{right:-400px}
.strap{position:absolute;top:4px;left:50%;width:120px;margin-left:-60px;height:50px}
a{position:relative;display:flex;flex-direction:column;width:100%;background:#fff;border-radius:16px;color:inherit;text-decoration:none;overflow:hidden;border:2px solid var(--m)}
.tag{background:var(--m);color:#fff;display:flex;justify-content:space-between;align-items:baseline;padding:10px 18px 8px}.tag b{font-size:32px;line-height:1.1;font-weight:800}.tag span{font-weight:700;font-size:15px}
.bd{padding:16px 18px 18px;display:flex;flex-direction:column;flex:1}h3{margin:0 0 6px;font-size:21px;line-height:1.25}.bd p{margin:0 0 12px;font-size:15px}.ct{margin-top:auto!important;font-weight:700;color:var(--d)}
.bar{height:8px;border-radius:4px;background:#e5e7eb;margin:-4px 0 14px}.bar i{display:block;height:8px;border-radius:4px;background:var(--m)}
.go{display:block;text-align:center;background:var(--m);color:#fff;font-weight:700;border-radius:10px;padding:11px}
a:hover .go{background:var(--d)}a:focus-visible{outline:4px solid #f4a261;outline-offset:4px}
.how{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;list-style:none;padding:0;margin:20px 0 0}.how li{border-top:4px solid #1f625d;padding-top:10px}.how b{display:block;font-size:18px}
footer{text-align:center;margin:54px 0 0;padding:18px 0 28px;font-size:14px;color:#4b5563}
@media(max-width:899px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.grid li::before,.grid li:nth-child(n)::before{left:-400px;right:-400px}}
@media(max-width:599px){.grid{grid-template-columns:1fr;gap:14px;margin-top:20px}.grid li{padding-top:0}.grid li::before,.strap{display:none}a{flex-direction:row}.tag{flex:0 0 78px;flex-direction:column;justify-content:flex-start;gap:4px;padding:14px 10px}.tag b{font-size:25px}.tag span{font-size:13px;line-height:1.3}.bd{padding:14px}.how{grid-template-columns:1fr;gap:16px}.go{padding:10px}}`;
const home=()=>{
clear();level=-1;
 try{if(location.hash)history.replaceState(null,'',location.href.split('#')[0])}catch{}
 const card=([c,n,e,m,d,t,x,,k,u],i)=>{let q=0;try{q=JSON.parse(localStorage.getItem('wlt-'+k+'-topics')||'[]').length}catch{}const tot=t+2;q=Math.min(q,tot);
  return `<li style="--m:${m};--d:${d}"><svg class="strap" viewBox="0 0 120 50" aria-hidden="true"><path d="M20 0 60 46 100 0" fill="none" stroke="${d}" stroke-width="8"/></svg><a href="${SITE+u}" data-i="${i}"><div class="tag"><b>${c}</b><span>${e}</span></div><div class="bd"><h3>${n}</h3><p>${x}</p><p class="ct">${q?`${q} of ${tot} completed`:`${t} topics and 2 exam reviews`}</p>${q?`<div class="bar"><i style="width:${q/tot*100}%"></i></div>`:''}<span class="go">${q?'Continue':'Start learning'}</span></div></a></li>`};
 style(CSS);document.title='We Learn Together';document.documentElement.lang='en';document.body.innerHTML=`<div class="pg"><header class="hero"><div class="in"><h1 aria-label="Your English Journey continues here"><span class="l1" aria-hidden="true">Your English Journey</span><span class="rope" aria-hidden="true">${['CONTINUES','HERE'].map((w,k)=>`<span class="wd">${[...w].map((c,i)=>`<span class="lt" style="--c:${L[i][3]};--r:${[-1.6,1,-1.8,-.6,1.5,-1.2,.8,1.8,-1][i]}deg;--n:${i+k*9}"><svg viewBox="0 0 40 30" preserveAspectRatio="none"><path d="M2 0 20 29 38 0" fill="none" stroke="#d9b382" stroke-width="4"/></svg><i>${c}</i></span>`).join('')}</span>`).join('')}</span></h1></div></header>
<div class="mot"><div class="in"><p>This is where we learn together.</p></div></div>
<main class="in"><h2 class="signs"><span>Choose your level</span><span lang="es">Elige tu nivel</span></h2><p class="sub">Study at your own pace, from your first words to B2. If you are not sure, ask your teacher.</p><ul class="grid">${L.map(card).join('')}</ul>
<h2 class="ce">What you will find in each level</h2><ul class="how"><li><b>Read and listen</b>Clear explanations and vocabulary with audio.</li><li><b>Practice</b>Exercises with hints, so you can correct your own mistakes.</li><li><b>Use it</b>A challenge at the end of each topic: write, speak and record.</li></ul>
<footer>© 2026 We Learn Together, English Volunteer Program</footer></main></div>`;scrollTo(0,0);
 document.querySelector('.grid').onclick=e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();show(+a.dataset.i,1)}};
// "Atrás" del navegador vuelve a los niveles
add.call(window,'popstate',()=>{if(level>=0)home()});
const show=(i,push)=>{const l=L[i],es=i<2;clear();level=i;
 try{if(push)history.pushState({wlt:i},'')}catch{}
 document.title=l[1];document.documentElement.lang=es?'es':'en';document.body.innerHTML=`<p style="font:18px system-ui,sans-serif;padding:30px;margin:0">${es?'Cargando':'Loading'} ${l[1]}…</p>`;
 const src=LOCAL?[LOCAL+l[7].split('/').pop()]:VER.map(v=>CDN+v+'/'+l[7]);let n=0;
 const load=()=>{window.addEventListener=function(...a){if(this===window||!this)hooks.push(a);return add.apply(this||window,a)};window.Audio=function(...a){const x=new Au(...a);snd.push(x);return x};const s=document.createElement('script');s.src=src[n];s.onload=()=>{free();if(level!==i)return clear(),home();const b=document.createElement('button');b.type='button';b.id='lv';b.textContent=es?'Niveles':'All levels';b.onclick=home;
   style('#lv{background:none;color:#fff;border:2px solid rgba(255,255,255,.75);border-radius:10px;min-height:44px;padding:6px 14px;font:700 15px "Plus Jakarta Sans",system-ui,sans-serif;cursor:pointer}#lv:hover{background:rgba(255,255,255,.16)}@media(max-width:699px){#lv{order:3;min-height:40px;font-size:14px}header .prog{order:2;flex:1 1 150px!important;width:auto!important}}');
   document.querySelector('header').prepend(b);scrollTo(0,0)};
  s.onerror=()=>{if(++n<src.length)load();else{free();document.body.innerHTML=`<p style="font:18px system-ui,sans-serif;padding:30px">${es?'No se pudo cargar el nivel. Revisa tu conexión.':'The level didn’t load. Check your connection.'} <a href="${SITE+l[9]}" target="_blank">${es?'Abrir el nivel en otra pestaña':'Open the level in a new tab'}</a></p>`}};
  document.body.append(s)};load()};
home()})();

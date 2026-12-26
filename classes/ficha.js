(()=>{const $=i=>document.getElementById(i),D=JSON.parse($('dados').textContent),calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,T=$('tela');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e},ic=u=>{const i=el('img','ic');i.src=u;i.alt='';return i};
let at=null,arrasta=false,querTocar=!calmo;const toca=v=>{querTocar=v;if(v)T.play().catch(()=>{});else T.pause()},rotulo=()=>{$('play').textContent=T.paused?'Tocar':'Pausar'};
function abre(h,vai){at=h;T.poster=h.capa;T.src=h.v;T.playbackRate=vel();const I=$('info'),n=el('h3');if(h.ic)n.append(ic(h.ic));n.append(h.n);I.replaceChildren(n,el('p','',h.d));if(h.cd)I.append(el('p','sub','Volta em '+String(h.cd).replace('.',',')+' s'));
 if(h.ev.length){const v=el('div','evo'),o=el('ol');v.append(el('b','',h.ev.length>1?'Melhorias, uma soma na outra':'Melhoria'),o);for(const [a,b,i] of h.ev){const l=el('li'),s=el('div');s.append(el('b','',a),b);l.append(ic(i),s);o.append(l)}I.append(v)}
 const P=$('partes');P.replaceChildren();P.hidden=!h.t;if(h.t)for(const [x,s] of [['Pura',0],[h.ev.length>1?'Com as três melhorias':'Com a melhoria',h.t]]){const b=el('button','',x);b.type='button';b.s=s;b.onclick=()=>{T.currentTime=s+.05;toca(true)};P.append(b)}
 for(const b of $('lista').children)b.setAttribute('aria-pressed',b.h===h);if(querTocar||vai)toca(true)}
const vel=()=>$('lenta').getAttribute('aria-pressed')==='true'?.4:1;
for(const h of D.hab){const b=el('button'),m=el('img','capa'),s=el('span');b.type='button';b.h=h;m.src=h.capa;m.alt='';m.loading='lazy';m.width=480;m.height=270;if(h.ic)s.append(ic(h.ic));s.append(h.n);b.append(m,s);b.onclick=()=>{abre(h,1);$('visor').scrollIntoView({behavior:calmo?'auto':'smooth',block:'nearest'})};$('lista').append(b)}
$('play').onclick=T.onclick=()=>toca(T.paused);T.onplay=T.onpause=rotulo;$('lenta').onclick=()=>{const l=vel()===1;$('lenta').setAttribute('aria-pressed',l);$('lenta').textContent=l?'Velocidade normal':'Mais lento';T.playbackRate=vel()};
$('barra').oninput=e=>{toca(false);if(T.duration)T.currentTime=e.target.value*T.duration};
const anda=()=>{if(T.duration){if(T.paused===false)$('barra').value=T.currentTime/T.duration;for(const b of $('partes').children)b.setAttribute('aria-pressed',b.s?T.currentTime>=at.t-.05:T.currentTime<at.t-.05)}};T.ontimeupdate=T.onseeked=anda;
new IntersectionObserver(e=>{if(e[0].isIntersecting){if(querTocar)T.play().catch(()=>{})}else T.pause()}).observe(T);
abre(D.hab.find(h=>h.ev.length)||D.hab[0]);rotulo();window.__ficha={abre:n=>abre(D.hab[n],1),n:D.hab.length}})();
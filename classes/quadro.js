(()=>{const H=document.documentElement,dentro=window.parent!==window,lista=!document.getElementById('dados'),calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,K='gd-classes-rolou';
if(dentro)H.classList.add('noJogo');const diz=m=>dentro&&parent.postMessage({gd:m},'*'),guarda=v=>{try{sessionStorage.setItem(K,v)}catch(e){}},lembra=()=>{try{return +sessionStorage.getItem(K)||0}catch(e){return 0}};
let indo=0;const vai=u=>{if(indo)return;indo=1;if(lista)guarda(scrollY);H.classList.add('sai');setTimeout(()=>{dentro?location.replace(u):location.assign(u)},calmo?0:130)};
const volta=()=>lista?dentro?diz('fecha'):0:vai(document.querySelector('[data-volta]').href);
addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey)return;const al=a.getAttribute('href');if(al[0]==='#'){e.preventDefault();document.querySelector(al).scrollIntoView({behavior:calmo?'auto':'smooth'});return}if(a.hasAttribute('data-volta')&&lista&&dentro){e.preventDefault();return volta()}e.preventDefault();vai(a.href)});
addEventListener('message',e=>{if(e.source===parent&&e.data&&e.data.gd==='volta')volta()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&dentro){e.preventDefault();volta()}});
addEventListener('pageshow',()=>{indo=0;H.classList.remove('sai')});
if(lista&&lembra())scrollTo(0,lembra());diz('pronta')})();
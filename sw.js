// gerado por jogo/monta.py: guarda o jogo inteiro para jogar sem internet
const VERSAO='gd-168e55956d',PAGINA='ec3ad367',ARQS=["./", "index.html", "classes.html", "manifest.webmanifest", "sons/celesta.js?v=fbece866", "sons/clarinete.js?v=d74e7902", "sons/contrabaixo.js?v=2e5b75fb", "sons/coral.js?v=d08f15e9", "sons/cordas.js?v=a34b93f1", "sons/flauta.js?v=9ec9b8c6", "sons/glock.js?v=e6ee4dc0", "sons/harpa.js?v=5675a4e3", "sons/metais.js?v=4602dce6", "sons/oboe.js?v=b06dc7d8", "sons/pan.js?v=9b4270f1", "sons/pizz.js?v=90189809", "sons/sinos.js?v=f8578508", "sons/taiko.js?v=609fd48e", "sons/timpano.js?v=6f7a6baa", "sons/tremolo.js?v=008f0830", "sons/trompa.js?v=ca2fa856", "sons/trompete.js?v=9d8a0b74", "sons/violao.js?v=c6337748", "sons/violoncelo.js?v=2f4759b4", "jogo-classes/abertura.30ca0a0f.js", "jogo-classes/alquimista.a5d7269e.js", "jogo-classes/arconte.b1ac2391.js", "jogo-classes/bardo.4695c474.js", "jogo-classes/cidade.b6a91e45.js", "jogo-classes/cronomante.f40af5f1.js", "jogo-classes/dragao.8e362406.js", "jogo-classes/duelista.e1bc58dd.js", "jogo-classes/engenhoqueiro.1fa8a64f.js", "jogo-classes/estoico.3d621f49.js", "jogo-classes/jardim.94353aad.js", "jogo-classes/monge.3a9317db.js", "jogo-classes/montante.45f385aa.js", "jogo-classes/ocultista.4d347ddb.js", "jogo-classes/pugilista.fda300b9.js", "jogo-classes/samurai.24aacaf2.js", "jogo-classes/sentinela.17829312.js", "jogo-classes/vampiro.6e4ab701.js", "coop/peerjs.min.js?v=01f0915e", "mapa/mundo.webp?v=d5669e8c", "icones/guardiao-192.png", "icones/guardiao-512.png", "icones/guardiao-mask-512.png"];
// A versão em uso fica anotada. Ela muda quando a página pede (tela inicial parada ou botão) ou quando este arquivo é ativado
// sem nenhuma página do jogo aberta. Com alguém jogando em outra aba, continua a versão anotada.
const NOTA='gd-em-uso',CHAVE='./versao-em-uso',ZERA=1,MARCA='./zerou';let USA=null;
const leUso=async()=>{const m=await (await caches.open(NOTA)).match(CHAVE);return m?m.text():null};
const anota=async v=>{USA=v;await (await caches.open(NOTA)).put(CHAVE,new Response(v))};
const leZera=async()=>{const m=await (await caches.open(NOTA)).match(MARCA);return m?+(await m.text()):0},marcaZera=async()=>(await caches.open(NOTA)).put(MARCA,new Response(String(ZERA)));
const emUso=async()=>{if(!USA){const v=await leUso();USA=v&&await caches.has(v)?v:VERSAO}return USA};
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSAO).then(async c=>{await c.addAll(ARQS.map(a=>new Request(a,{cache:'reload'})));const t=await (await c.match('index.html')).text();if(!t.includes(PAGINA)){await caches.delete(VERSAO);throw new Error('página de outra versão')}
 // obrigatória: quem já tinha o jogo troca na hora; quem chega agora só fica marcado
 if(await leZera()<ZERA){if(self.registration.active)self.skipWaiting();else await marcaZera()}}))});
self.addEventListener('message',e=>{const k=e.data&&e.data.k;if(k==='assume')e.waitUntil(anota(VERSAO).then(()=>{self.skipWaiting();if(e.ports[0])e.ports[0].postMessage('ok');return limpa()}));else if(k==='versao'&&e.ports[0])e.ports[0].postMessage(PAGINA)});
// joga fora as versões velhas guardadas no aparelho. Espera se houver outra página aberta (pode estar na versão velha) ou versão nova chegando
const abertas=()=>self.clients.matchAll({type:'window',includeUncontrolled:true});
async function limpa(){const g=self.registration;if((await abertas()).length>1||g.installing||g.waiting)return;
 const v=await emUso();await Promise.all((await caches.keys()).filter(k=>/^gd-/.test(k)&&k!==VERSAO&&k!==NOTA&&k!==v).map(k=>caches.delete(k)))}
self.addEventListener('activate',e=>{e.waitUntil((async()=>{if(await leZera()<ZERA){await anota(VERSAO);await Promise.all((await caches.keys()).filter(k=>/^gd-/.test(k)&&k!==VERSAO&&k!==NOTA).map(k=>caches.delete(k)));await marcaZera();await self.clients.claim();for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{});return}
 await anota((await abertas()).length?await emUso():VERSAO);await limpa();await self.clients.claim()})())});
// tudo sai primeiro do que foi guardado na versão em uso
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 // as páginas das classes têm vídeos: vêm sempre da internet e não ocupam o celular
 if(new URL(r.url).pathname.includes('/classes/'))return;const pag=r.mode==='navigate';
 e.respondWith(emUso().catch(()=>VERSAO).then(v=>caches.open(v)).then(c=>c.match(r,{ignoreSearch:pag}).then(m=>m||(pag?null:caches.match(r))).then(m=>m||fetch(r).then(res=>{if(res.ok&&new URL(r.url).origin===location.origin)c.put(r,res.clone());return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(pag?c.match('index.html'):null)||Response.error())))).catch(()=>fetch(r)))});

/* PRE Juveniles · la introducción: un pasaje distinto sobre su foto en cada entrada */
'use strict';
const PV=Object.fromEntries(PASA.map(p=>[p[0],p])),nPas=id=>+String(id||'').replace(/\D/g,'')||0,refDe=p=>`${p[1]} ${p[3]}:${p[4]}${p[5]>p[4]?'-'+p[5]:''}`;
/* textos ya guardados en el equipo: {número:{t,v,re}} */
let PT=null;const textos=async()=>PT||(PT=await lee('pasajes1')||{}),guardaT=()=>pone('pasajes1',PT);
const comoPal=(n,x)=>{const p=PV[n];return{id:'V'+String(1000+n).slice(-3),texto:x.t,referencia:refDe(p),versionBiblia:x.v,libroSlug:p[2],libro:p[1],capitulo:p[3],desde:p[4],hasta:p[5],toma:x.re?.[0]||'',reflexion:x.re?.[1]||'',cierre:x.re?.[2]||''}};
const recuerda=async p=>{const n=nPas(p.id);if(!PV[n]||!p.texto||!VS().some(v=>v.codigo===p.versionBiblia))return;await textos();PT[n]={t:p.texto,v:p.versionBiblia,re:[p.toma||'',p.reflexion||'',p.cierre||'']};guardaT()};
/* no se repite ninguno hasta terminar la vuelta */
async function sortea(){const T=await textos(),vis=new Set(S.palV||[]);let p=S.palN;S.palN=null;if(p&&vis.has(nPas(p.id)))p=null;if(!p){let L=Object.keys(T).map(Number).filter(n=>PV[n]&&!vis.has(n));if(!L.length&&Object.keys(T).length&&(vis.size>=PASA.length||navigator.onLine===false)){vis.clear();if(S.pal)vis.add(nPas(S.pal.id));L=Object.keys(T).map(Number).filter(n=>PV[n]&&!vis.has(n))}if(L.length){const n=L[Math.random()*L.length|0];p=comoPal(n,T[n])}}
 if(!p)return null;vis.add(nPas(p.id));if(vis.size>=PASA.length)vis.clear();S.palV=[...vis];return p}
/* de las fotos que le van al pasaje, la que hace más que no sale */
async function fotoPara(p){const n=nPas(p.id),u=S.fotU||(S.fotU=[]);let L=(PV[n]?.[7]||[fotoDe(p.texto,p.referencia)]).slice();if(navigator.onLine===false){const K=new Set(await claves()),hay=L.filter(k=>K.has('fon1:'+k));if(hay.length)L=hay;else{const o=sugiere(p.texto).map(x=>x[0]).filter(k=>K.has('fon1:'+k));if(o.length)L=o.slice(0,5)}}L.sort((a,b)=>u.lastIndexOf(a)-u.lastIndexOf(b));const k=L[0];S.fotU=[...u.filter(x=>x!==k),k].slice(-60);return k}
async function ponPal(p){S.pal=p;S.palD=hoy();S.palK={r:p.referencia,k:await fotoPara(p)};guarda()}
let IN=null,_ip=0;
async function intro(){if($('#intro')||!S.usr||S.usr.debeCambiarPassword)return;const d=document.createElement('div');d.id='intro';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Pasaje para hoy');d.innerHTML=`<i id="inF"></i><canvas id="inC" class="bor" role="img" ${h('inLee')}></canvas><div class="inE"><p>Hola, ${esc(S.usr.nombre)}</p><span></span></div><div class="inB"><button class="b x" ${h('inCie')}>Entrar</button><button class="b" ${h('inLee')}>Leer en contexto</button><button class="b" ${h('inCom')} aria-label="Compartir la imagen">${ic('env')}</button></div>`;document.body.append(d);document.body.classList.add('tapado');setTimeout(()=>{if($('#intro')===d&&!d.classList.contains('va')){if(history.state?.intro)history.replaceState(null,'');history.pushState({intro:1},'');_ip=1}},120);
 const p=await sortea();if(p){await ponPal(p);muestra()}else{const f=imgDe(mU('nubes')).then(i=>{const e=$('#inF');if(e)e.style.backgroundImage=`url(${i.src})`});IN={espera:1};setTimeout(()=>{if(IN?.espera&&$('#intro'))cieI()},9e3)}}
async function muestra(){const P=S.pal,c=$('#inC');if(!c||!P)return;IN=palM();const M=IN,L=LET[FOT[M.k].L];$('#intro').classList.add('lis');c.setAttribute('aria-label',M.t+' '+M.r+'. Tocá para leerlo en contexto');$('#inF').style.backgroundImage=`url(${mU(M.k)})`;
 const letra=document.fonts.load(`${L[1]} 40px ${L[0]}`,'aáñ¿').catch(()=>{}).then(()=>{palL[L[0]]=1}),pr=fMem[M.k]?0:fFoto(M.k).catch(()=>{});if(pr)await Promise.race([pr,new Promise(r=>setTimeout(r,280))]);const i0=fMem[M.k]||await imgDe(mU(M.k));await letra;if(IN!==M)return;M.img=i0;pinI();if(fMem[M.k]){c.classList.remove('bor');if(i0===fMem[M.k])return}else try{await fFoto(M.k)}catch(e){c.classList.remove('bor');return}if(IN!==M)return;M.img=fMem[M.k];pinI();c.classList.remove('bor')}
/* llena la pantalla del celular; en tablet y compu queda como lámina */
function pinI(){const c=$('#inC');if(!c||!IN?.img)return;const w=innerWidth,H0=innerHeight,cel=w<H0*.72;c.classList.toggle('lam',!cel);IN.alto=cel?Math.round(1080*H0/w):0;IN.res=cel?Math.round(1080/w*($('.inB')?.offsetHeight||90)+36):40;IN.sup=cel?.075:0;IN.a='v';dibuja(c,IN)}
window.addEventListener('resize',()=>{if(IN?.img&&$('#intro'))pinI()});
let _in=null;function cieI(luego){const d=$('#intro');if(!d)return luego&&luego();_in=luego||null;if(history.state?.intro)history.back();else finI()}
function finI(){const d=$('#intro');if(!d)return;IN=null;_ip=0;document.body.classList.remove('tapado');d.classList.add('va');setTimeout(()=>d.remove(),260);const f=_in;_in=null;if(f)f();else if(ruta()[0]==='inicio'||!ruta()[0])pinta(0)}
window.addEventListener('popstate',()=>{if(_ip&&$('#intro')&&!history.state?.intro)finI()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#intro')&&!$('.hoja'))cieI()});
const ctxP=P=>`capitulo/${VS().some(v=>v.codigo===P.versionBiblia)?P.versionBiblia:S.pre.ver}/${P.libroSlug}/${P.capitulo}/${P.desde}`;
H.inCie=()=>cieI();H.inLee=()=>{if(!S.pal||IN?.espera)return;const P=S.pal;cieI(()=>va(ctxP(P)))};H.inCom=()=>IN?.espera?0:H.palImg();
/* el próximo pasaje se pide mientras se usa la app: la introducción siguiente abre al instante */
let _pal;function palabra(){if(_pal)return;_pal=cam('PROMESA_SIGUIENTE').then(async p=>{if(!p.texto)return;if(p.racha){S.cam=S.cam||{};S.cam.racha=p.racha}await recuerda(p);if(IN?.espera||!S.pal){(S.palV=S.palV||[]).push(nPas(p.id));await ponPal(p);if($('#intro'))muestra()}else S.palN=p;guarda();if(ruta()[0]==='inicio'||!ruta()[0])repinta()}).catch(()=>{_pal=null;if(IN?.espera)cieI()})}
/* si la app quedó abierta de fondo y vuelve después de un rato, es otra entrada */
let _ido=0;document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){_ido=Date.now();return}if(_ido&&Date.now()-_ido>18e5&&tk&&S.usr&&!$('.hoja')&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)&&(ruta()[0]==='inicio'||!ruta()[0])){_pal=null;intro();palabra()}});
/* ---------- fotos y textos al equipo, una sola vez y con wifi ---------- */
let _eq=null,_fo=0;const cuantoI=()=>(_ks||[]).filter(k=>String(k).startsWith('fon1:')).length+Object.keys(PT||{}).length;
function alEquipo(ya){if(_eq)return _eq;return _eq=(async()=>{if(!ya)await new Promise(r=>setTimeout(r,3500));if(!tk||navigator.onLine===false||!ya&&!wifi())return;await textos();navigator.storage?.persist?.()?.catch?.(()=>{});
 let mal=0;const K=new Set(await claves()),F=Object.keys(FOT).filter(k=>!K.has('fon1:'+k)),faltan=PASA.filter(p=>!PT[p[0]]),tot=F.length+faltan.length;let i=0;if(!tot)return;const av=n=>{i+=n;if(ya){BJ.int=[i,tot];verD()}};av(0);
 const uno=async()=>{while(F.length&&mal<4&&tk){const k=F.shift();try{await fBlob(k);_ks?.push('fon1:'+k);av(1)}catch(e){mal++;F.push(k)}}};await Promise.all([uno(),uno(),uno()]);
 const G={};faltan.forEach(p=>(G[p[6]+':'+p[2]]=G[p[6]+':'+p[2]]||[]).push(p));for(const g of Object.keys(G)){if(mal>=4||!tk)break;const[v,s]=g.split(':');try{const C=MEM[`bib:${v}:${s}`]||(await lee(`bib:${v}:${s}`))?.c||(await traeLibro(v,s)).c;G[g].forEach(p=>{const c=C.find(x=>+x.numero===p[3]),t=c&&c.versos.filter(x=>x.start<=p[5]&&x.end>=p[4]).map(x=>x.text).join(' ').replace(/\s+/g,' ').trim();if(t)PT[p[0]]={t,v}});await guardaT();av(G[g].length)}catch(e){mal++}if(!ya)await new Promise(r=>setTimeout(r,900))}
 if(ya)aviso(mal>=4?'Se cortó la descarga. Tocá Bajar para seguir desde donde quedó.':'La introducción ya anda sin internet.',mal>=4)})().finally(()=>{_eq=null;delete BJ.int;_ks=null;verD()})}
H.bajI=()=>{const f=()=>{alEquipo(1)};if(_eq){BJ.int=[0,1];verD();_eq.then(f)}else f()};
window.addEventListener('online',()=>setTimeout(()=>alEquipo(),4e3));

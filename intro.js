/* PRE Juveniles · la introducción: un pasaje distinto sobre su foto en cada entrada */
'use strict';
const PV=Object.fromEntries(PASA.map(p=>[p[0],p])),nPas=id=>+String(id||'').replace(/\D/g,'')||0,refDe=p=>`${p[1]} ${p[3]}:${p[4]}${p[5]>p[4]?'-'+p[5]:''}`;
/* textos ya guardados en el equipo: {número:{t,v,re}} */
let PT=null;const textos=async()=>PT||(PT=await lee('pasajes1')||{}),guardaT=()=>pone('pasajes1',PT);
/* la lista de versiones llega del servidor después de abrir: mientras tanto valen las de siempre */
const verOK=c=>VS().some(v=>v.codigo===c)||!(S.vers||[]).length&&/^(TLA|RVR1960|NTV|DHH)$/.test(c);
const comoPal=(n,x)=>{const p=PV[n];return{id:'V'+String(1000+n).slice(-3),texto:x.t,referencia:refDe(p),versionBiblia:x.v,libroSlug:p[2],libro:p[1],capitulo:p[3],desde:p[4],hasta:p[5],toma:x.re?.[0]||'',reflexion:x.re?.[1]||'',cierre:x.re?.[2]||''}};
const recuerda=async p=>{const n=nPas(p.id);if(!PV[n]||!p.texto||!verOK(p.versionBiblia))return;await textos();PT[n]={t:p.texto,v:p.versionBiblia,re:[p.toma||'',p.reflexion||'',p.cierre||'']};guardaT()};
/* no se repite ninguno hasta terminar la vuelta; se marca como visto recién cuando se muestra */
async function sortea(){const T={...PINI,...await textos()},ult=S.pal?nPas(S.pal.id):0;let vis=new Set(S.palV||[]);if(S.palN&&!vis.has(nPas(S.palN.id)))return S.palN;S.palN=null;const libres=()=>Object.keys(T).map(Number).filter(n=>PV[n]&&!vis.has(n)&&n!==ult);let L=libres();if(!L.length){vis=new Set;S.palV=[];L=libres()}const n=L[Math.random()*L.length|0];return comoPal(n,T[n])}
const visto=p=>{const v=new Set(S.palV||[]);v.add(nPas(p.id));S.palV=v.size>=PASA.length?[nPas(p.id)]:[...v];if(S.palN&&nPas(S.palN.id)===nPas(p.id))S.palN=null};
/* de las fotos que le van al pasaje, la que hace más que no sale */
async function fotoPara(p){const n=nPas(p.id),u=S.fotU||(S.fotU=[]),K=new Set(await claves()),hay=k=>K.has('fon1:'+k);let L=(PV[n]?.[7]||[fotoDe(p.texto,p.referencia)]).slice();const ul=u[u.length-1],ya=L.filter(k=>hay(k)&&k!==ul);if(ya.length)L=ya;else if(navigator.onLine!==false&&L.some(k=>k!==ul))L=L.filter(k=>k!==ul);else if(L.some(hay))L=L.filter(hay);else if(navigator.onLine===false){const o=sugiere(p.texto).map(x=>x[0]).filter(hay);if(o.length)L=o.slice(0,5)}L.sort((a,b)=>u.lastIndexOf(a)-u.lastIndexOf(b));return L[0]}
/* deja lista la introducción de la próxima vez: pasaje elegido y foto ya en el equipo */
const PROX='PRE_INTRO_1';let _pre=null;function prepara(){return _pre=(_pre||Promise.resolve()).then(async()=>{if(!S.usr||!tk)return;const p=await sortea(),k=await fotoPara(p);let ok=(await claves()).includes('fon1:'+k);if(!ok&&navigator.onLine!==false)try{await fBlob(k);ok=true}catch(e){}ls(PROX,{p,k,u:S.usr.usuarioId})}).catch(()=>{})}
let IN=null,_ip=0,_lista;const listo_=new Promise(r=>_lista=r);
/* al abrir: breve presentación con el logo y enseguida la palabra. No espera al servidor. */
async function intro(rapida){if($('#intro'))return;const X=ls(PROX),t0=performance.now(),d=document.createElement('div');d.id='intro';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Pasaje para hoy');
 d.innerHTML=`<i id="inF"></i><canvas id="inC" role="img" ${h('inLee')}></canvas><div class="inE"><img src="icono-192.png" alt=""><b>PRE Juveniles</b><small>Casa de Luz</small></div><div class="inB"><button class="b x" ${h('inCie')}>Entrar</button><button class="b" ${h('inLee')}>Leer en contexto</button><button class="b" ${h('inCom')} aria-label="Compartir la imagen">${ic('env')}</button></div>`;
 document.body.append(d);document.body.classList.add('tapado');$('#pres')?.remove();setTimeout(()=>{if($('#intro')===d&&!d.classList.contains('va')){if(history.state?.intro)history.replaceState(null,'');history.pushState({intro:1},'');_ip=1}},120);
 let p,k;if(X?.p?.texto&&FOT[X.k]){p=X.p;k=X.k}else{const L=Object.keys(PINI).map(Number).filter(n=>!(S.palV||[]).includes(n)),n=(L.length?L:Object.keys(PINI).map(Number))[Math.random()*(L.length||Object.keys(PINI).length)|0];p=comoPal(n,PINI[n]);k=PV[n][7][0]}
 ls(PROX,null);IN={t:p.texto,r:p.referencia,v:p.versionBiblia||'',a:'v',f:0,k,img:null,P:p};const M=IN,L=LET[FOT[k].L],c=$('#inC'),espera=ms=>new Promise(r=>setTimeout(r,ms));
 const letra=Promise.race([document.fonts.load(`${L[1]} 40px ${L[0]}`,'aáñ¿').then(()=>{palL[L[0]]=1}).catch(()=>{}),espera(900)]),foto=fFoto(k).catch(()=>null),mi=imgDe(mU(k));
 /* la presentación dura lo justo: un segundo; con tope fijo, para no pasar nunca de tres aunque nada responda */
 await Promise.race([Promise.all([letra,foto,espera(rapida?500:Math.max(0,1000-t0))]),espera(rapida?2000:Math.max(250,2300-t0))]);if(IN!==M)return;
 M.img=fMem[k]||await mi;$('#inF').style.backgroundImage=`url(${mU(k)})`;c.setAttribute('aria-label',M.t+' '+M.r+'. Tocá para leerlo en contexto');if(!fMem[k])c.classList.add('bor');pinI();d.classList.add('lis');
 if(!fMem[k])foto.then(i=>{if(IN===M&&i){M.img=i;pinI()}c.classList.remove('bor')});
 await listo_;if(!S.usr)return;S.pal=p;S.palD=hoy();S.palK={r:p.referencia,k};visto(p);(S.colaP=S.colaP||[]).push({version:p.versionBiblia||'TLA',libroSlug:p.libroSlug,capitulo:p.capitulo,desde:p.desde,hasta:p.hasta});S.colaP=S.colaP.slice(-10);setTimeout(leidaP,5000);S.fotU=[...(S.fotU||[]).filter(x=>x!==k),k].slice(-60);guarda();if((ruta()[0]==='inicio'||!ruta()[0])&&$('main'))pinta(0);prepara()}
/* llena la pantalla del celular; en tablet y compu queda como lámina */
function pinI(){const c=$('#inC');if(!c||!IN?.img)return;const w=innerWidth,H0=innerHeight,cel=w<H0*.72;c.classList.toggle('lam',!cel);IN.alto=cel?Math.round(1080*H0/w):0;IN.res=cel?Math.round(1080/w*($('.inB')?.offsetHeight||90)+36):40;IN.sup=cel?.075:0;IN.a='v';dibuja(c,IN)}
window.addEventListener('resize',()=>{if(IN?.img&&$('#intro'))pinI()});
let _in=null;function cieI(luego){const d=$('#intro');if(!d)return luego&&luego();_in=luego||null;if(history.state?.intro)history.back();else finI()}
function finI(){const d=$('#intro');if(!d)return;IN=null;_ip=0;document.body.classList.remove('tapado');d.classList.add('va');setTimeout(()=>d.remove(),260);const f=_in;_in=null;if(f)f()}
window.addEventListener('popstate',()=>{if(_ip&&$('#intro')&&!history.state?.intro)finI()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#intro')&&!$('.hoja'))cieI()});
/* leer el pasaje de la entrada cuenta como lectura: marca esos versículos y suma para la racha */
let _lp=0;async function leidaP(){if(_lp||!tk||navigator.onLine===false)return;_lp=1;try{while(S.colaP?.length){const x=S.colaP[0],r=await cam('REGISTRAR_LECTURA_PROMESA',x);S.colaP.shift();(S.parV=S.parV||{})[kA(r.version,r.libroSlug,r.capitulo)]=r.versiculos||[];if(r.racha){S.cam=S.cam||{};S.cam.racha=r.racha}guarda()}const e=$('.rac');if(e&&!$('#intro')&&(ruta()[0]==='inicio'||!ruta()[0]))repinta()}catch(e){if(/referencia/i.test(e.message))S.colaP.shift()}finally{_lp=0}}
window.addEventListener('online',()=>setTimeout(leidaP,2500));
const ctxP=P=>`capitulo/${verOK(P.versionBiblia)?P.versionBiblia:S.pre.ver}/${P.libroSlug}/${P.capitulo}/${P.desde}`;
H.inCie=()=>cieI();H.inLee=()=>{const P=IN?.P;if(!P||!IN.img)return;cieI(()=>listo_.then(()=>va(ctxP(P))))};H.inCom=()=>{if(IN?.img)return palImg_({...IN,alto:0,res:0,sup:0,a:'v'})};
/* el próximo pasaje se pide mientras se usa la app: la introducción siguiente abre al instante */
let _pal;function palabra(){if(_pal)return;_pal=cam('PROMESA_SIGUIENTE').then(async p=>{if(!p.texto)return;if(p.racha){S.cam=S.cam||{};S.cam.racha=p.racha}await recuerda(p);if(!(S.palV||[]).includes(nPas(p.id))&&verOK(p.versionBiblia)){S.palN=p;await prepara()}guarda();const r=$('.rac');if(r&&p.racha&&!$('#intro')&&(ruta()[0]==='inicio'||!ruta()[0]))repinta()}).catch(()=>{_pal=null})}
/* si la app quedó abierta de fondo y vuelve después de un rato, es otra entrada */
let _ido=0;document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){_ido=Date.now();return}if(_ido&&Date.now()-_ido>18e5&&tk&&S.usr&&!$('.hoja')&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)&&(ruta()[0]==='inicio'||!ruta()[0])){_pal=null;intro(1);palabra()}});
/* ---------- fotos y textos al equipo, una sola vez y con wifi ---------- */
let _eq=null,_fo=0;const cuantoI=()=>(_ks||[]).filter(k=>String(k).startsWith('fon1:')).length+Object.keys(PT||{}).length;
function alEquipo(ya){if(_eq)return _eq;return _eq=(async()=>{if(!ya)await new Promise(r=>setTimeout(r,3500));if(!tk||navigator.onLine===false||!ya&&!wifi())return;await textos();navigator.storage?.persist?.()?.catch?.(()=>{});
 let mal=0;const K=new Set(await claves()),F=Object.keys(FOT).filter(k=>!K.has('fon1:'+k)),faltan=PASA.filter(p=>!PT[p[0]]),tot=F.length+faltan.length;let i=0;if(!tot)return;const av=n=>{i+=n;if(ya){BJ.int=[i,tot];verD()}};av(0);
 const uno=async()=>{while(F.length&&mal<4&&tk){const k=F.shift();try{await fBlob(k);_ks?.push('fon1:'+k);av(1)}catch(e){mal++;F.push(k)}}};await Promise.all([uno(),uno(),uno()]);
 const G={};faltan.forEach(p=>(G[p[6]+':'+p[2]]=G[p[6]+':'+p[2]]||[]).push(p));for(const g of Object.keys(G)){if(mal>=4||!tk)break;const[v,s]=g.split(':');try{const C=MEM[`bib:${v}:${s}`]||(await lee(`bib:${v}:${s}`))?.c||(await traeLibro(v,s)).c;G[g].forEach(p=>{const c=C.find(x=>+x.numero===p[3]),t=c&&c.versos.filter(x=>x.start<=p[5]&&x.end>=p[4]).map(x=>x.text).join(' ').replace(/\s+/g,' ').trim();if(t)PT[p[0]]={t,v}});await guardaT();av(G[g].length)}catch(e){mal++}if(!ya)await new Promise(r=>setTimeout(r,900))}
 if(ya)aviso(mal>=4?'Se cortó la descarga. Tocá Bajar para seguir desde donde quedó.':'La introducción ya anda sin internet.',mal>=4)})().finally(()=>{_eq=null;delete BJ.int;_ks=null;verD();if(PT&&Object.keys(PT).length&&!S.palN)prepara()})}
H.bajI=()=>{const f=()=>{alEquipo(1)};if(_eq){BJ.int=[0,1];verD();_eq.then(f)}else f()};
window.addEventListener('online',()=>setTimeout(()=>alEquipo(),4e3));

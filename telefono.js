/* lo que hace el teléfono cuando la app corre dentro del APK, y lo que había quedado sin subir en la versión anterior */
'use strict';
const AN=window.PREAndroid||null,anF=(f,...a)=>{try{return AN&&typeof AN[f]==='function'?AN[f](...a):undefined}catch(e){}};
/* los avisos de Android abren una página de la app */
const PAG={capacitaciones:'formacion',estudioBiblia:'estudio',estudio:'estudio',biblia:'biblia',libros:'libros',camino:'camino',oracion:'oracion',inicio:'inicio'};
window.PRE_APP={get sesion(){return tk&&S.usr&&!S.usr.debeCambiarPassword?S.usr:null},abrir:p=>{if(p==='capacitaciones')devT=0;cieI(()=>va(PAG[p]||(V[p]?p:'inicio')))}};
/* cambios que la versión anterior no llegó a subir: se toman una sola vez */
async function heredaCola(){if(!S.usr||!tk)return;const id=String(S.usr.usuarioId||S.usr.usuario||'').replace(/[^a-zA-Z0-9_-]/g,'_');if(!id)return;const K=['PRE2_BIBLIA_PENDIENTES_','PRE_LIBROS_PENDIENTES_V1_','PRE_LECTURA_PARCIAL_PENDIENTES_V1_'].map(k=>k+id),L=K.map(k=>{const x=ls(k);return Array.isArray(x)?x:[]});if(!L.some(x=>x.length))return;S.colaB=[...L[0],...S.colaB];S.colaL=[...L[1],...S.colaL];S.colaA=[...(S.colaA||[]),...L[2]];L[2].forEach(x=>{const k=kA(x.version,x.libroSlug,x.capitulo);S.par=S.par||{};S.par[k]=Math.max(S.par[k]||0,+x.versiculo||0)});L[0].forEach(aplB);L[1].forEach(aplL);await pone('estado',S);K.forEach(k=>ls(k,null));luego(500)}
if(AN){document.documentElement.classList.add('apk');
 const b6=B=>new Promise((ok,no)=>{const f=new FileReader;f.onload=()=>ok(String(f.result).split(',')[1]||'');f.onerror=()=>no(f.error);f.readAsDataURL(B)});
 const pon=(k,v)=>{try{Object.defineProperty(navigator,k,{configurable:true,writable:true,value:v})}catch(e){}};
 pon('canShare',d=>!!d);pon('share',async(d={})=>{const files=[];for(const f of d.files||[])files.push({name:f.name||'imagen.png',type:f.type||'application/octet-stream',b64:await b6(f)});AN.compartir(JSON.stringify({title:d.title||'',text:d.text||'',url:d.url||'',files}))});
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[download]');if(!a||!/^(blob|data):/.test(a.href))return;e.preventDefault();fetch(a.href).then(r=>r.blob()).then(async B=>AN.guardarArchivo(a.download||'archivo',B.type||'application/octet-stream',await b6(B))).catch(()=>aviso('No se pudo guardar el archivo.',1))},true);
 let ult=null;const pasa=()=>{const t=tk&&S.usr&&!S.usr.debeCambiarPassword?tk:'';if(t!==ult){ult=t;anF('guardarToken',t)}equipo(t)};
 /* avisos al instante: el celular del administrador deja su identificador en el servidor, una vez por día */
 let eq=ls('PRE3_EQUIPO')||{},eqT=0;const equipo=t=>{if(typeof AN.avisosToken!=='function'||Date.now()-eqT<2e4||navigator.onLine===false)return;const s=t&&admin()?t.slice(-16)+hoy():'';if(s===(eq.s||''))return;eqT=Date.now();if(!s){if(eq.f)crudo('PRE_AVP_quitar',[eq.f]).then(()=>{eq={};ls('PRE3_EQUIPO',eq)}).catch(()=>{});return}const f=anF('avisosToken');if(f)api('PRE_AVP_equipo',[t,f]).then(()=>{eq={s,f};ls('PRE3_EQUIPO',eq)}).catch(()=>{})};setInterval(pasa,2500);
 /* calendario del teléfono: actividades y cumpleaños en un calendario aparte */
 const tar=()=>anF('calendarioActivo')?G(cab('Calendario del teléfono')+`<p class="s2">Las actividades y los cumpleaños se actualizan solos en «PRE Juveniles».</p><div class="bs" style="margin-top:14px">${bot('Actualizar',h('calTel'),'p')}${bot('Quitar',h('calNo'),'p')}</div>`):G(cab('Llevalo a tu calendario')+`<p class="s2">Las actividades del año y los cumpleaños, en un calendario aparte de tu teléfono.</p><div class="bs" style="margin-top:14px">${bot('Agregar a mi calendario',h('calTel'),'x','cal')}</div>`);
 const vc=V.calendario;V.calendario=()=>vc()+tar();
 H.calTel=()=>{anF('agregarCalendario');aviso('Buscando las fechas…')};H.calNo=()=>pregunta('Quitar el calendario','Se borra «PRE Juveniles» del calendario del teléfono. En la app no se pierde nada.','Quitar',async()=>{anF('quitarCalendario')});
 window.PRE_APK_calendario=()=>{if(ruta()[0]==='calendario')pinta(0)};window.PRE_APK_error=m=>aviso(m||'No se pudo actualizar.',1)}

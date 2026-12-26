/* se carga último: abre con lo guardado y después sincroniza */
'use strict';
(async()=>{const e=await lee('estado');if(e&&tk){S={...VACIO(),...e}}else if(tk){$('#app').innerHTML='<div class="en"><img class="logo gira" src="icono-192.png" alt="Abriendo"></div>';try{const d=await api('PRE_apiSesionBoot',[tk,{}]);await adentro({...d,token:tk});return}catch(x){if(tk){$('#app').innerHTML=`<div class="en"><section class="g"><h2>No se pudo abrir</h2><p class="s2">${esc(x.message)} Tu sesión sigue guardada.</p><button class="b x" onclick="location.reload()">Reintentar</button></section></div>`;return}}}
if(S.usr&&tk)intro();pinta();if(S.usr&&tk){await heredaCola();arranca()}})();
setInterval(()=>{if(document.visibilityState==='visible'&&tk&&S.usr)sync().catch(()=>{})},12e4);document.addEventListener('visibilitychange',()=>{if(tk&&S.usr&&(document.visibilityState==='hidden'?S.colaB.length||S.colaL.length:1))luego(300)});window.addEventListener('online',()=>luego(300));
if(!AN&&'serviceWorker'in navigator&&!/^(localhost|127\.)/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});

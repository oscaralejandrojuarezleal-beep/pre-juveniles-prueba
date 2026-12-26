/* se carga último: abre con lo guardado y después sincroniza */
'use strict';
(async()=>{const e=await lee('estado');if(e&&tk){S={...VACIO(),...e}}else if(tk){$('#app').innerHTML='<div class="en"><img class="logo gira" src="icono-192.png" alt="Abriendo"></div>';try{const d=await api('PRE_apiSesionBoot',[tk,{}]);await adentro({...d,token:tk});return}catch(x){if(tk&&!S.usr)tk=tk}}
pinta();if(S.usr&&tk)arranca()})();
setInterval(()=>{if(document.visibilityState==='visible'&&tk&&S.usr)sync().catch(()=>{})},12e4);document.addEventListener('visibilitychange',()=>{if(tk&&S.usr&&(document.visibilityState==='hidden'?S.colaB.length||S.colaL.length:1))luego(300)});window.addEventListener('online',()=>luego(300));
if('serviceWorker'in navigator&&!/^(localhost|127\.)/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});

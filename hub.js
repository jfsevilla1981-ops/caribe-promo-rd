/* Medición para el Hub Recomienda RD (casa central de las marcas de Juan).
   Caribe Promo RD es la marca "s4" en el hub. Envía visitas, tiempo activo, escaneos QR (?ref=),
   favoritas y solicitudes de reserva a la hoja "Hub Recomienda RD - Eventos de los sitios".
   No envía cookies ni datos de pago; solo lo que el cliente escribe en el formulario de reserva. */
(function(){
  var HUB='https://script.google.com/macros/s/AKfycbxiofGxu3QRlF9gKgCqUk4C0bJCpweyl-J9n5MNMebGMR7Q7b2DCRzXrg0Q3Lm_yS9G/exec';
  var SITIO='s4';
  var q=new URLSearchParams(location.search);
  if(q.get('borrador')==='1'||/^\/admin/.test(location.pathname))return;
  var uid=function(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)};
  var get=function(st,k){try{return st.getItem(k)}catch(e){return null}};
  var put=function(st,k,v){try{st.setItem(k,v)}catch(e){}};
  var visitante=get(localStorage,'cpr-hub-v');if(!visitante){visitante=uid();put(localStorage,'cpr-hub-v',visitante)}
  var sesion=get(sessionStorage,'cpr-hub-s');if(!sesion){sesion=uid();put(sessionStorage,'cpr-hub-s',sesion)}
  // Atribución de la sesión: código QR de la red y campaña (utm_*), guardados para toda la visita.
  var A={};try{A=JSON.parse(get(sessionStorage,'cpr-hub-a')||'{}')}catch(e){}
  var refURL=String(q.get('ref')||'').trim().toUpperCase().slice(0,40);
  ['utm_source','utm_medium','utm_campaign'].forEach(function(k){var v=q.get(k);if(v)A[k]=String(v).slice(0,60)});
  // Misma regla que las ventas (reservas.js): gana el primer código QR válido durante 30 días.
  // Así las visitas del hub y la comisión quedan a nombre del mismo socio.
  var R=null;try{R=JSON.parse(localStorage.getItem('cpr-ref')||'null');if(R&&R.expires_at&&R.expires_at<=Date.now())R=null}catch(e){R=null}
  if(R&&R.ref_code)A.ref=R.ref_code;else if(refURL&&!A.ref)A.ref=refURL;
  if(!A.origen){var r='';try{r=document.referrer?new URL(document.referrer).hostname:''}catch(e){}if(r&&r!==location.hostname)A.origen=r}
  put(sessionStorage,'cpr-hub-a',JSON.stringify(A));
  var idioma=(document.documentElement.lang||navigator.language||'es').slice(0,2);
  var pagina=function(){return location.pathname+(location.hash||'')};
  function send(tipo,extra){
    var ev={sitio:SITIO,tipo:tipo,id:uid(),visitante:visitante,sesion:sesion,pagina:pagina().slice(0,120),idioma:idioma,
      ref:A.ref||'',utm_source:A.utm_source||'',utm_medium:A.utm_medium||'',utm_campaign:A.utm_campaign||'',origen:A.origen||'',lugar:'',quien:'',datos:''};
    for(var k in extra)ev[k]=extra[k];
    var body=JSON.stringify(ev);
    try{if(navigator.sendBeacon&&navigator.sendBeacon(HUB,new Blob([body],{type:'text/plain'})))return}catch(e){}
    try{fetch(HUB,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain'},body:body})}catch(e){}
  }
  var CPR=window.CPR||{},EX=CPR.excursiones||[];
  var exc=function(id){for(var i=0;i<EX.length;i++)if(EX[i].id===id)return EX[i];return null};
  send('visita');
  // Escaneo = llegada con ?ref= en el enlace; un solo evento por sesión y código (recargar no duplica,
  // y un visitante que vuelve otro día sin escanear no cuenta como escaneo nuevo).
  if(refURL&&get(sessionStorage,'cpr-hub-qr')!==refURL){send('qr',{ref:refURL});put(sessionStorage,'cpr-hub-qr',refURL)}
  var last=pagina();
  addEventListener('hashchange',function(){var p=pagina();if(p!==last){last=p;send('visita')}});
  setInterval(function(){if(document.visibilityState==='visible')send('activo')},180000);
  // Favoritas = likes en el hub
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-fav]');if(!b)return;
    setTimeout(function(){if(b.getAttribute('aria-pressed')!=='true')return;var x=exc(b.dataset.fav);
      send('like',{lugar:x?x.t:b.dataset.fav,quien:'Anónimo'})},0);
  },true);
  // Solicitudes de reserva (antes de abrir WhatsApp)
  document.addEventListener('submit',function(e){
    var f=e.target;if(!f.dataset||!f.dataset.book||f.dataset.sending||!f.checkValidity())return;var x=exc(f.dataset.book),v={};
    try{new FormData(f).forEach(function(val,k){v[k]=String(val).slice(0,200)})}catch(err){}
    if(v.website)return; // robot (campo trampa)
    // Reintento de la misma solicitud (mismo cliente, excursión, fecha y personas): no se cuenta dos veces.
    var clave=[f.dataset.book,v.fecha,v.personas,(v.email||'').toLowerCase()].join('|');
    var hechas=[];try{hechas=JSON.parse(get(sessionStorage,'cpr-hub-sol')||'[]')}catch(err){}
    if(hechas.indexOf(clave)>=0)return;hechas.push(clave);put(sessionStorage,'cpr-hub-sol',JSON.stringify(hechas.slice(-20)));
    send('solicitud',{datos:JSON.stringify({experiencia:x?x.t:f.dataset.book,destino:x?x.d:'',fecha:v.fecha||'',personas:v.personas||'',hotel:v.hotel||'',precio:x?x.p:'',nombre:v.name||'',email:v.email||'',whatsapp:v.telefono||''})});
  },true);
})();

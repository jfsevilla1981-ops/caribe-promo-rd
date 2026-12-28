/* Reservas y códigos QR de Recomienda RD para Caribe Promo RD.
   - Un socio comparte caribepromord.com/?ref=CODIGO&ref_source=qr (el mismo formato que genera la app de socios).
   - El código se valida en el sistema de TOP HUB y se guarda su comprobante firmado (30 días, gana el primer clic).
   - Cada solicitud de reserva se registra en TOP HUB (Consultas) con ese comprobante, así la venta y la
     comisión quedan atribuidas al socio igual que en Top Excursions y Luxury Adventures RD.
   El sitio es estático: el "puente" es una aplicación web de Google Apps Script de Juan
   (proyecto "Puente Caribe Promo RD - Reservas QR"), que reenvía al backend como hace el worker de Luxury. */
(function(){
  var PUENTE='https://script.google.com/macros/s/AKfycbzs1OnrAgwFsvdNkVnNWJZOExPslHHDcweBsxOufx3zCP3Zo4DuVKZeqmZKKpZxoB02/exec';
  // Registro directo: el sistema reconoce la marca Caribe por el dominio. El puente queda de respaldo.
  var SISTEMA='https://topexcursionspuntacana.com/api/inquiries';
  var KEY='cpr-ref';
  var q=new URLSearchParams(location.search);
  var preview=q.get('borrador')==='1';
  function leer(){try{var r=JSON.parse(localStorage.getItem(KEY)||'null');if(r&&r.ref_code&&r.receipt&&(!r.expires_at||r.expires_at>Date.now()))return r}catch(e){}return null}
  function guardar(r){try{localStorage.setItem(KEY,JSON.stringify(r))}catch(e){}}
  function llamar(datos){
    return fetch(PUENTE,{method:'POST',body:JSON.stringify(datos),redirect:'follow',cache:'no-store'})
      .then(function(r){if(!r.ok)throw Error('HTTP '+r.status);return r.json()});
  }
  function directo(d){
    return fetch(SISTEMA,{method:'POST',headers:{'Content-Type':'application/json','X-Inquiry-Request':'1'},
      body:JSON.stringify(Object.assign({source:location.origin+location.pathname},d))})
      .then(function(r){return r.json().then(function(j){if(!r.ok||!j.ok)throw Error('HTTP '+r.status);return j})});
  }
  var actual=leer();
  var codigoURL=String(q.get('ref')||'').trim().toUpperCase().slice(0,40);
  var listo=Promise.resolve(actual);
  if(codigoURL&&!preview&&!actual&&!window.CPR_REDIR){
    // Primer clic preservado: un código válido y vigente no se reemplaza por otro.
    listo=llamar({accion:'referido',ref:codigoURL,ref_source:q.get('ref_source')==='qr'?'qr':''}).then(function(d){
      if(d&&d.ok&&d.ref_code&&d.receipt){
        actual={ref_code:d.ref_code,source:d.source||'link',receipt:d.receipt,expires_at:d.expires_at||Date.now()+30*864e5,desde:Date.now()};
        guardar(actual);
      }
      return actual;
    }).catch(function(){return actual});
  }
  function uuid(){if(window.crypto&&crypto.randomUUID)return crypto.randomUUID();return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0;return(c==='x'?r:(r&3|8)).toString(16)})}
  window.CPRReservas={
    listo:listo,
    socio:function(){return actual&&actual.ref_code||''},
    /* datos: {name,email,message,website,id}. Devuelve {ok,reference,atribuida} */
    enviar:function(datos){
      return listo.then(function(ref){
        var d={id:datos.id||uuid(),name:datos.name,email:datos.email,website:datos.website||'',
          message:datos.message,language:document.documentElement.lang||'es',channel:datos.channel||'form',
          referral_receipt:ref&&ref.receipt||undefined};
        return directo(d).catch(function(){
          // Misma referencia: si el primer envío llegó a guardarse, el respaldo no lo duplica.
          return llamar(Object.assign({accion:'solicitud',pagina:location.pathname+location.hash},d));
        });
      });
    },
    uuid:uuid
  };
})();

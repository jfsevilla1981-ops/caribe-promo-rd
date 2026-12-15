/* Puente Caribe Promo RD -> sistema de reservas y referidos de Top Excursions / Recomienda RD.
   caribepromord.com es un sitio estático (GitHub Pages) y el backend solo acepta solicitudes de su
   propio dominio, igual que Luxury Adventures RD lo resuelve con su worker. Este Apps Script hace de
   ese proxy: valida el código QR del socio y registra la solicitud en TOP HUB con la atribución.
   Se publica como aplicación web: Ejecutar como "Yo", acceso "Cualquier usuario". */
var TOP = 'https://topexcursionspuntacana.com';
var SITIO = 'https://caribepromord.com';

function doGet(e) { return responder(e && e.parameter || {}); }
function doPost(e) {
  var p = {};
  try { p = JSON.parse(e.postData.contents || '{}'); } catch (err) { return json({ ok: false, error: 'json' }); }
  return responder(p);
}

function responder(p) {
  try {
    if (p.accion === 'referido') return json(referido(p));
    if (p.accion === 'solicitud') return json(solicitud(p));
    return json({ ok: true, servicio: 'Puente Caribe Promo RD' });
  } catch (err) {
    return json({ ok: false, error: String(err && err.message || err).slice(0, 200) });
  }
}

function codigo(v) { v = String(v || '').trim().toUpperCase(); return /^[A-Z0-9][A-Z0-9-]{1,39}$/.test(v) ? v : ''; }

/* Valida el código del socio y devuelve el comprobante firmado por el backend (igual que en las otras páginas). */
function referido(p) {
  var ref = codigo(p.ref); if (!ref) return { ok: true, ref_code: null };
  var fuente = p.ref_source === 'qr' ? '&ref_source=qr' : '';
  var entry = TOP + '/es/?ref=' + encodeURIComponent(ref) + fuente;
  var r = UrlFetchApp.fetch(TOP + '/api/referral/context?entry=' + encodeURIComponent(entry), { muteHttpExceptions: true, headers: { 'cache-control': 'no-cache' } });
  if (r.getResponseCode() !== 200) return { ok: false, error: 'referral ' + r.getResponseCode() };
  var d = JSON.parse(r.getContentText());
  return { ok: true, ref_code: d.ref_code || null, source: d.source || null, receipt: d.receipt || null, expires_at: d.expires_at || null };
}

function corto(v, n) { return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, n); }

/* Registra la solicitud de reserva en TOP HUB (Consultas), con el comprobante del socio si lo hay. */
function solicitud(p) {
  if (p.website) return { ok: true, reference: 'ok' };            // trampa para robots
  var nombre = corto(p.name, 100).trim(), correo = corto(p.email, 254).trim();
  if (!nombre || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo)) return { ok: false, error: 'datos' };
  var pagina = corto(p.pagina, 200);
  var mensaje = 'Caribe Promo RD (caribepromord.com)\n' + corto(p.message, 6000) + (pagina ? '\nPágina: ' + SITIO + '/' + pagina.replace(/^\/+/, '') : '');
  var body = {
    id: /^[0-9a-f-]{36}$/i.test(p.id || '') ? p.id : Utilities.getUuid(),
    name: nombre, email: correo, website: '', message: mensaje,
    source: TOP + '/es/', language: /^(es|en|fr|pl|ru|it)$/.test(p.language || '') ? p.language : 'es',
    channel: p.channel === 'whatsapp' ? 'whatsapp' : 'form',
    // Marca comercial: así TOP HUB, el CRM y los informes de socios distinguen las ventas de Caribe Promo RD.
    brand: 'caribe-promo-rd',
    brand_page: (SITIO + '/' + pagina.replace(/^\/+/, '')).slice(0, 500)
  };
  if (p.referral_receipt) body.referral_receipt = corto(p.referral_receipt, 600);
  var r = UrlFetchApp.fetch(TOP + '/api/inquiries', {
    method: 'post', muteHttpExceptions: true, contentType: 'application/json',
    headers: { origin: TOP, 'X-Inquiry-Request': '1' }, payload: JSON.stringify(body)
  });
  var d = {}; try { d = JSON.parse(r.getContentText()); } catch (err) {}
  var c = r.getResponseCode();
  if (c < 200 || c > 299 || d.ok === false) return { ok: false, error: 'backend ' + c, detalle: d.error || null };
  return { ok: true, reference: d.reference || body.id, status: d.status || (c === 202 ? 'accepted' : ''), atribuida: !!body.referral_receipt };
}

function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

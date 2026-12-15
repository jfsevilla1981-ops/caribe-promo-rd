// Genera las páginas de cada idioma: /index.html y /404.html (español), /en/, /fr/, /pl/, /ru/.
// Todas comparten style.css, data.js, i18n.js, app.js, reservas.js y hub.js; solo cambia la cabecera
// (idioma, título y descripción para Google) y los textos fijos de la cabecera y el pie.
// Uso (desde la raíz del repositorio): node herramientas/generar-idiomas.mjs
// El panel /admin/ actualiza el título y la descripción de estas páginas al publicar; este script
// solo hace falta si cambia la estructura del HTML.
import fs from 'node:fs';
import vm from 'node:vm';
const ctx={window:{}};vm.createContext(ctx);
vm.runInContext(fs.readFileSync('i18n.js','utf8'),ctx);
vm.runInContext(fs.readFileSync('data.js','utf8'),ctx);
const {CPR_IDIOMAS:LANGS,CPR_UI:UI,CPR}=ctx.window;
const BASE='https://caribepromord.com';
const attr=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const html=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const OG={es:'es_DO',en:'en_US',fr:'fr_FR',pl:'pl_PL',ru:'ru_RU'};
const AREA={es:'República Dominicana',en:'Dominican Republic',fr:'République dominicaine',pl:'Dominikana',ru:'Доминиканская Республика'};
const P=JSON.stringify(Object.fromEntries(LANGS.map(l=>[l.k,l.path])));
function page(L,is404){
  const u=k=>html(UI[L.k][k]??UI.es[k]);
  const seo=L.k==='es'?CPR.sitio.seo:{...CPR.sitio.seo,...((CPR.traducciones||{})[L.k]?.sitio?.seo||{})};
  const t=attr(seo.titulo),d=attr(seo.descripcion),url=BASE+L.path,img=`${BASE}/img/${CPR.sitio.hero.img}.webp`;
  const alt=LANGS.map(x=>`<link rel="alternate" hreflang="${x.k}" href="${BASE}${x.path}">`).join('')+`<link rel="alternate" hreflang="x-default" href="${BASE}/">`;
  return `<!DOCTYPE html>
<html lang="${L.k}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t}</title>
<script>/* Si el visitante ya eligió otro idioma, se abre directamente en ese idioma (conservando ?ref= y la sección). */try{var l=localStorage.getItem('cpr-lang'),P=${P};if(l&&P[l]&&l!==document.documentElement.lang&&!/[?&]borrador=1/.test(location.search)){window.CPR_REDIR=1;location.replace(P[l]+location.search+location.hash)}}catch(e){}</script>
<link rel="canonical" href="${url}">
${alt}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#0a6e8a">
<meta property="og:type" content="website"><meta property="og:site_name" content="Caribe Promo RD"><meta property="og:locale" content="${OG[L.k]}">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:image" content="${attr(img)}"><meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"TravelAgency","name":"Caribe Promo RD","url":"${url}","inLanguage":"${L.k}","areaServed":"${AREA[L.k]}","priceRange":"US$0 - US$95"}</script>
${is404?'<meta name="robots" content="noindex">\n':''}
<meta name="description" content="${d}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<header><div class="wrap">
  <a class="logo" href="#" data-home data-t-aria="home" aria-label="${u('home')}">
    <svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#0a6e8a"/><circle cx="31" cy="17" r="7" fill="#ffd34d"/><path d="M6 30c6-5 12-5 18 0s12 5 18 0v10a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6z" fill="#fff"/><path d="M6 36c6-5 12-5 18 0s12 5 18 0" fill="none" stroke="#e8492b" stroke-width="3"/></svg>
    <b>Caribe <span>Promo</span><i>RD</i></b>
  </a>
  <form class="hsearch" id="hsearch" role="search"><input id="hq" type="search" data-t-ph="search_ph" placeholder="${u('search_ph')}" data-t-aria="search_lbl" aria-label="${u('search_lbl')}"><button data-t-aria="search" aria-label="${u('search')}">⌕</button></form>
  <nav class="hlinks" data-t-aria="nav" aria-label="${u('nav')}">
    <a href="#excursiones" class="hide-s" data-t="excursions">${u('excursions')}</a>
    <a href="#ofertas" class="hide-xs" data-t="offers">${u('offers')}</a>
    <a href="#favoritas" class="favl"><span data-t="favorites">${u('favorites')}</span><span class="fav-count" id="favc"></span></a>
  </nav>
</div></header>

<main id="app"></main>

<button class="wafloat" id="wa" data-t-aria="wa_aria" aria-label="${u('wa_aria')}"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c-.1-.2-.3-.3-.6-.4z"/></svg></button>

<footer><div class="wrap">
  <div><a class="logo" href="#" data-home><b>Caribe <span>Promo</span><i>RD</i></b></a><p id="fdesc"></p></div>
  <div><b data-t="f_dest">${u('f_dest')}</b><p id="fdest"></p></div>
  <div><b data-t="f_help">${u('f_help')}</b><p><a href="#ayuda" data-t="faq">${u('faq')}</a><br><a href="#ofertas" data-t="offers">${u('offers')}</a><br><a href="#excursiones" data-t="all">${u('all')}</a><br><a href="#creditos" data-t="credits">${u('credits')}</a></p></div>
  <div><b data-t="contact">${u('contact')}</b><p id="fcont"></p><p class="note" style="color:#a9c3c8" id="fnote"></p><p id="flang">${LANGS.map(x=>`<a hreflang="${x.k}" lang="${x.k}" href="${x.path}">${html(x.n)}</a>`).join(' · ')}</p></div>
</div></footer>

<script src="/data.js"></script>
<script src="/i18n.js"></script>
<script src="/reservas.js"></script>
<script src="/app.js"></script>
<script src="/hub.js"></script>
</body>
</html>
`;
}
for(const L of LANGS){
  const dir=L.path.replace(/^\//,'');if(dir)fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(dir+'index.html',page(L,false));
  if(L.k==='es')fs.writeFileSync('404.html',page(L,true));
}
console.log('Páginas generadas:',LANGS.map(l=>l.path).join(' '));

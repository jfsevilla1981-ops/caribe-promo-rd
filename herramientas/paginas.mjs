// Plantillas de las páginas estáticas de Caribe Promo RD: portada y blog en cada idioma, sitemap.xml y llms.txt.
// Lo usan herramientas/generar-idiomas.mjs (Node, todo el sitio) y el panel /admin/ (navegador, portadas y llms.txt
// al publicar). No usa nada exclusivo de Node ni del navegador.
// Cada página lleva su contenido completo en el HTML: Google y los asistentes de inteligencia artificial la leen
// sin ejecutar JavaScript. En la portada, app.js sustituye ese contenido por la versión interactiva.
export const BASE='https://caribepromord.com';
const V='20261226b';
const attr=s=>String(s??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const html=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const OG={es:'es_DO',en:'en_US',fr:'fr_FR',pl:'pl_PL',ru:'ru_RU',pt:'pt_BR'};
const LOCALE={es:'es-DO',en:'en-US',fr:'fr-FR',pl:'pl-PL',ru:'ru-RU',pt:'pt-BR'};
const AREA={es:'República Dominicana',en:'Dominican Republic',fr:'République dominicaine',pl:'Dominikana',ru:'Доминиканская Республика',pt:'República Dominicana'};

/* Textos fijos del blog en cada idioma */
const B={
 es:{blog:'Blog',all:'Todas',search:'Buscar en el blog',read:'Leer artículo',min:'min de lectura',by:'Por',none:'No hay entradas con esa búsqueda.',feat:'Destacado',back:'Volver al blog',share:'Compartir',copy:'Copiar enlace',copied:'Enlace copiado',related:'Sigue leyendo',explore:'Explora',cat:'Categorías',
  bio:'Viajero y narrador de Caribe Promo RD. Cada semana cuenta en primera persona una excursión de República Dominicana, con consejos prácticos para disfrutarla.',
  title:'Blog de excursiones en República Dominicana',desc:'Guías y consejos de excursiones económicas en República Dominicana: Isla Saona, Isla Catalina, Hoyo Azul, Los Haitises, Santo Domingo y más.',
  hero:['Blog Caribe Promo','Guías para viajar más por menos','Cómo es de verdad cada excursión, qué llevar y cómo aprovecharla, contado por quien ya fue.'],
  cta:['¿Ya sabes cuál quieres hacer?','Compara precios y reserva por WhatsApp. No pagas nada hasta que confirmemos tu fecha.','Ver excursiones'],
  cats:{islas:'Islas y playas',aventura:'Aventura',naturaleza:'Naturaleza',cultura:'Cultura e historia',noticias:'Noticias',consejos:'Consejos de viaje'}},
 en:{blog:'Blog',all:'All',search:'Search the blog',read:'Read article',min:'min read',by:'By',none:'No posts match your search.',feat:'Featured',back:'Back to the blog',share:'Share',copy:'Copy link',copied:'Link copied',related:'Keep reading',explore:'Explore',cat:'Categories',
  bio:'Traveler and storyteller at Caribe Promo RD. Every week he shares a first-hand Dominican Republic excursion, with practical tips to enjoy it.',
  title:'Dominican Republic excursions blog',desc:'Guides and tips for affordable excursions in the Dominican Republic: Saona Island, Catalina Island, Hoyo Azul, Los Haitises, Santo Domingo and more.',
  hero:['Caribe Promo Blog','Guides to travel more for less','What each excursion is really like, what to bring and how to make the most of it, told by someone who has been there.'],
  cta:['Know which one you want to do?','Compare prices and book on WhatsApp. You pay nothing until we confirm your date.','See excursions'],
  cats:{islas:'Islands & beaches',aventura:'Adventure',naturaleza:'Nature',cultura:'Culture & history',noticias:'News',consejos:'Travel tips'}},
 fr:{blog:'Blog',all:'Tous',search:'Rechercher dans le blog',read:'Lire l’article',min:'min de lecture',by:'Par',none:'Aucun article ne correspond à votre recherche.',feat:'À la une',back:'Retour au blog',share:'Partager',copy:'Copier le lien',copied:'Lien copié',related:'À lire aussi',explore:'Explorer',cat:'Catégories',
  bio:'Voyageur et conteur de Caribe Promo RD. Chaque semaine, il raconte à la première personne une excursion en République dominicaine, avec des conseils pratiques pour en profiter.',
  title:'Blog des excursions en République dominicaine',desc:'Guides et conseils pour des excursions à petit prix en République dominicaine : île Saona, île Catalina, Hoyo Azul, Los Haitises, Saint-Domingue et plus.',
  hero:['Blog Caribe Promo','Des guides pour voyager plus en dépensant moins','À quoi ressemble vraiment chaque excursion, quoi emporter et comment en profiter, raconté par quelqu’un qui y est allé.'],
  cta:['Vous savez déjà laquelle choisir ?','Comparez les prix et réservez sur WhatsApp. Vous ne payez rien tant que nous n’avons pas confirmé votre date.','Voir les excursions'],
  cats:{islas:'Îles et plages',aventura:'Aventure',naturaleza:'Nature',cultura:'Culture et histoire',noticias:'Actualités',consejos:'Conseils de voyage'}},
 pl:{blog:'Blog',all:'Wszystkie',search:'Szukaj na blogu',read:'Czytaj artykuł',min:'min czytania',by:'Autor:',none:'Brak wpisów pasujących do wyszukiwania.',feat:'Polecane',back:'Wróć do bloga',share:'Udostępnij',copy:'Kopiuj link',copied:'Link skopiowany',related:'Czytaj dalej',explore:'Odkrywaj',cat:'Kategorie',
  bio:'Podróżnik i gawędziarz Caribe Promo RD. Co tydzień opowiada w pierwszej osobie o jednej wycieczce na Dominikanie i dzieli się praktycznymi radami.',
  title:'Blog o wycieczkach na Dominikanie',desc:'Przewodniki i porady o niedrogich wycieczkach na Dominikanie: wyspa Saona, wyspa Catalina, Hoyo Azul, Los Haitises, Santo Domingo i inne.',
  hero:['Blog Caribe Promo','Przewodniki, by podróżować więcej za mniej','Jak naprawdę wygląda każda wycieczka, co zabrać i jak najlepiej ją wykorzystać. Opowiada ktoś, kto już tam był.'],
  cta:['Wiesz już, którą wybierasz?','Porównaj ceny i zarezerwuj przez WhatsApp. Nic nie płacisz, dopóki nie potwierdzimy terminu.','Zobacz wycieczki'],
  cats:{islas:'Wyspy i plaże',aventura:'Przygoda',naturaleza:'Przyroda',cultura:'Kultura i historia',noticias:'Aktualności',consejos:'Porady podróżne'}},
 ru:{blog:'Блог',all:'Все',search:'Поиск по блогу',read:'Читать статью',min:'мин чтения',by:'Автор:',none:'По вашему запросу ничего не найдено.',feat:'Рекомендуем',back:'Назад в блог',share:'Поделиться',copy:'Скопировать ссылку',copied:'Ссылка скопирована',related:'Читайте также',explore:'Разделы',cat:'Категории',
  bio:'Путешественник и рассказчик Caribe Promo RD. Каждую неделю он от первого лица рассказывает об одной экскурсии по Доминикане и делится практическими советами.',
  title:'Блог об экскурсиях в Доминикане',desc:'Гиды и советы по недорогим экскурсиям в Доминикане: остров Саона, остров Каталина, Ойо-Асуль, Лос-Айтисес, Санто-Доминго и другие.',
  hero:['Блог Caribe Promo','Гиды, чтобы путешествовать больше за меньшие деньги','Какой на самом деле бывает каждая экскурсия, что взять с собой и как получить от неё максимум, от того, кто там уже был.'],
  cta:['Уже знаете, что выбрать?','Сравните цены и забронируйте в WhatsApp. Вы ничего не платите, пока мы не подтвердим дату.','Смотреть экскурсии'],
  cats:{islas:'Острова и пляжи',aventura:'Приключения',naturaleza:'Природа',cultura:'Культура и история',noticias:'Новости',consejos:'Советы путешественникам'}},
 pt:{blog:'Blog',all:'Todos',search:'Buscar no blog',read:'Ler artigo',min:'min de leitura',by:'Por',none:'Nenhum artigo corresponde à sua busca.',feat:'Destaque',back:'Voltar ao blog',share:'Compartilhar',copy:'Copiar link',copied:'Link copiado',related:'Continue lendo',explore:'Explore',cat:'Categorias',
  bio:'Viajante e contador de histórias da Caribe Promo RD. Toda semana ele conta em primeira pessoa um passeio pela República Dominicana, com dicas práticas para aproveitar.',
  title:'Blog de passeios na República Dominicana',desc:'Guias e dicas de passeios econômicos na República Dominicana: Ilha Saona, Ilha Catalina, Hoyo Azul, Los Haitises, Santo Domingo e muito mais.',
  hero:['Blog Caribe Promo','Guias para viajar mais gastando menos','Como cada passeio é de verdade, o que levar e como aproveitar, contado por quem já foi.'],
  cta:['Já sabe qual você quer fazer?','Compare preços e reserve pelo WhatsApp. Você não paga nada até confirmarmos a sua data.','Ver passeios'],
  cats:{islas:'Ilhas e praias',aventura:'Aventura',naturaleza:'Natureza',cultura:'Cultura e história',noticias:'Notícias',consejos:'Dicas de viagem'}}
};
const AUTHOR='Juansito';
const RD_URL='https://www.recomiendard.com/';
const RD_PARENT={'@type':'Organization','@id':RD_URL+'#org',name:'Recomienda RD',url:RD_URL};
const RD_INSTAGRAM=['https://www.instagram.com/caribepromord/'];
const RD_TEXT={
 es:['Recomendado por Recomienda RD:','la red que califica y recomienda las mejores actividades de República Dominicana'],
 en:['Recommended by Recomienda RD:','the network that rates and recommends the best activities in the Dominican Republic'],
 fr:['Recommandé par Recomienda RD :','le réseau qui évalue et recommande les meilleures activités en République dominicaine'],
 pl:['Polecane przez Recomienda RD:','sieć, która ocenia i poleca najlepsze atrakcje na Dominikanie'],
 ru:['Рекомендовано Recomienda RD:','сеть, которая оценивает и рекомендует лучшие развлечения в Доминиканской Республике'],
 pt:['Recomendado pela Recomienda RD:','a rede que avalia e recomenda as melhores atividades da República Dominicana']
};
function endorsement(k,footer=false){
 const [title,copy]=RD_TEXT[k]||RD_TEXT.es;
 const link=`<a class="cpr-rd-link" href="${RD_URL}"><img src="/img/recomienda-rd-azul-caribe.webp" alt="" width="960" height="852" loading="lazy" decoding="async"><span class="cpr-rd-copy"><strong>${html(title)}</strong> <span>${html(copy)}</span></span></a>`;
 return footer?`<div class="cpr-rd-footer">${link}</div>`:`<section id="cpr-rd-endorsement" class="cpr-rd-endorsement"><div class="wrap">${link}</div></section>`;
}


/* datos: {CPR, LANGS, UI, POSTS, TR}  (window.CPR, CPR_IDIOMAS, CPR_UI, BLOG_POSTS, BLOG_TR)
   Devuelve {ruta: contenido}. soloDatos:true = solo lo que depende de data.js (portadas, 404 y llms.txt). */
export function generar({CPR,LANGS,UI,POSTS=[],TR={}},{soloDatos=false}={}){
const P=JSON.stringify(Object.fromEntries(LANGS.map(l=>[l.k,l.path])));
const posts=POSTS.slice().sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha)));
const tx=(p,k)=>p[k]||(TR[p.slug]||{})[k];
const blogPath=L=>L.path+'blog/';
const postPath=(L,p)=>blogPath(L)+p.slug+'/';
const alternates=(list,def)=>list.map(([k,p])=>`<link rel="alternate" hreflang="${k}" href="${BASE}${p}">`).join('')+(def?`<link rel="alternate" hreflang="x-default" href="${BASE}${def}">`:'');
const ld=o=>`<script type="application/ld+json">${JSON.stringify(o).replace(/</g,'\\u003c')}</script>`;
const visible=c=>c.excursiones.filter(e=>!e.oculta&&c.destinos.some(d=>d.k===e.d));

/* ---------- contenido en cada idioma (lo que falte se queda en español) ---------- */
const filled=v=>v!=null&&v!==''&&!(Array.isArray(v)&&!v.length);
function over(base,tr){
  if(!filled(tr))return base;
  if(Array.isArray(base))return Array.isArray(tr)?base.map((b,i)=>over(b,tr[i])):base;
  if(base&&typeof base==='object'){if(typeof tr!=='object')return base;const o={...base};for(const k in tr)if(k!=='ids'&&k in base)o[k]=over(base[k],tr[k]);return o}
  return typeof tr==='string'?tr:base;
}
function localize(c,k){
  const T=(c.traducciones||{})[k];if(k==='es'||!T)return c;
  const by=(list,key,map)=>list.map(x=>over({...x},(map||{})[x[key]]));
  return {...c,sitio:over(c.sitio,T.sitio),destinos:by(c.destinos,'k',T.destinos),categorias:by(c.categorias,'k',T.categorias),excursiones:by(c.excursiones,'id',T.excursiones)};
}
const price=(e,k)=>e.p===0?`${UI[k].free} (${UI[k].tip})`:`${UI[k].from} US$${Number.isInteger(e.p)?e.p:e.p.toFixed(2)} ${UI[k].pp}`;

/* ---------- portada ---------- */
function snapshot(L,C){
  const S=C.sitio,U=UI[L.k],E=visible(C),D=C.destinos.filter(d=>E.some(e=>e.d===d.k));
  const n=t=>String(t||'').replace('{excursiones}',E.length).replace('{destinos}',D.length);
  return `<div class="pre wrap">
<h1>${html(S.hero.titulo)}</h1>
<p>${html(n(S.hero.texto))}</p>
<ul>${S.confianza.map(x=>`<li><b>${html(x.t)}</b>: ${html(x.x)}</li>`).join('')}</ul>
${D.map(d=>`<section><h2>${html(U.in_dest.replace('{d}',d.n))}</h2><p>${html(d.s)}</p>
${E.filter(e=>e.d===d.k).map(e=>`<article><h3>${html(e.t)}</h3><p>${html(e.x)}</p><p>${html(price(e,L.k))} · ${html(U.duration)}: ${html(e.dur)} · ${html(U.departure)}: ${html(e.sal)}</p></article>`).join('\n')}</section>`).join('\n')}
<section><h2>${html(U.faq)}</h2>${S.faq.map(x=>`<h3>${html(x.q)}</h3><p>${html(x.a)}</p>`).join('')}</section>
<p><a href="${blogPath(L)}">${html(B[L.k].title)}</a></p>
</div>`;
}
function homeLd(L,C,url){
  const S=C.sitio,E=visible(C),ps=E.map(e=>e.p);
  return {'@context':'https://schema.org','@graph':[
    {'@type':['TravelAgency','Organization'],'@id':BASE+'/#agencia',name:'Caribe Promo RD',url:BASE+'/',description:S.seo.descripcion,image:`${BASE}/img/${S.hero.img}.webp`,logo:BASE+'/img/caribe-promo-logo.webp',email:S.email,areaServed:AREA[L.k],priceRange:`US$${Math.min(...ps)} - US$${Math.max(...ps)}`,sameAs:RD_INSTAGRAM,parentOrganization:RD_PARENT},
    {'@type':'WebSite',name:S.nombre,url,inLanguage:L.k,publisher:{'@id':BASE+'/#agencia'}},
    {'@type':'ItemList',name:UI[L.k].all,numberOfItems:E.length,itemListElement:E.map((e,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'TouristTrip',name:e.t,description:e.x,url:url+'#exc-'+e.id,image:`${BASE}/img/${e.img[0]}.webp`,offers:{'@type':'Offer',price:e.p,priceCurrency:'USD'}}}))},
    {'@type':'FAQPage',inLanguage:L.k,mainEntity:S.faq.map(x=>({'@type':'Question',name:x.q,acceptedAnswer:{'@type':'Answer',text:x.a}}))}
  ]};
}
function home(L,is404){
  const CX=localize(CPR,L.k);const u=k=>html(UI[L.k][k]??UI.es[k]);
  const seo=L.k==='es'?CPR.sitio.seo:{...CPR.sitio.seo,...((CPR.traducciones||{})[L.k]?.sitio?.seo||{})};
  const t=attr(seo.titulo),d=attr(seo.descripcion),url=BASE+L.path,img=`${BASE}/img/${CPR.sitio.hero.img}.webp`;
  const alt=alternates(LANGS.map(x=>[x.k,x.path]),'/');
  return `<!DOCTYPE html>
<html lang="${L.k}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t}</title>
<script>/* Si el visitante ya eligió otro idioma, se abre directamente en ese idioma (conservando ?ref= y la sección). */document.documentElement.classList.add('js');try{var l=localStorage.getItem('cpr-lang'),P=${P};if(l&&P[l]&&l!==document.documentElement.lang&&!/[?&]borrador=1/.test(location.search)){window.CPR_REDIR=1;location.replace(P[l]+location.search+location.hash)}}catch(e){}</script>
<link rel="canonical" href="${url}">
${alt}
<link rel="icon" href="/img/caribe-promo-favicon.webp" type="image/webp">
<meta name="theme-color" content="#003875">
<meta property="og:type" content="website"><meta property="og:site_name" content="Caribe Promo RD"><meta property="og:locale" content="${OG[L.k]}">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:image" content="${attr(img)}"><meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">
${is404?'':ld(homeLd(L,CX,url))}
${is404?'<meta name="robots" content="noindex">\n':''}
<meta name="description" content="${d}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css?v=${V}">${is404?'':'\n<link rel="stylesheet" href="/recomienda-endorsement.css?v=20261226">'}
</head>
<body>
<header><div class="wrap">
  <a class="logo" href="#" data-home data-t-aria="home" aria-label="${u('home')}">
    <img class="brand-logo" src="/img/caribe-promo-logo.webp" alt="Caribe Promo RD" width="280" height="167" decoding="async">
  </a>
  <form class="hsearch" id="hsearch" role="search"><input id="hq" type="search" data-t-ph="search_ph" placeholder="${u('search_ph')}" data-t-aria="search_lbl" aria-label="${u('search_lbl')}"><button data-t-aria="search" aria-label="${u('search')}">⌕</button></form>
  <nav class="hlinks" data-t-aria="nav" aria-label="${u('nav')}">
    <a href="#excursiones" class="hide-s" data-t="excursions">${u('excursions')}</a>
    <a href="#ofertas" class="hide-xs" data-t="offers">${u('offers')}</a>
    <a href="${blogPath(L)}" class="hide-xs">${B[L.k].blog}</a>
    <a href="#favoritas" class="favl"><span data-t="favorites">${u('favorites')}</span><span class="fav-count" id="favc"></span></a>
  </nav>
</div></header>

<main id="app">${is404?'':snapshot(L,CX)+endorsement(L.k)}</main>

<button class="wafloat" id="wa" data-t-aria="wa_aria" aria-label="${u('wa_aria')}"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c-.1-.2-.3-.3-.6-.4z"/></svg></button>

<footer><div class="wrap">
  <div><a class="logo" href="#" data-home><img class="brand-logo" src="/img/caribe-promo-footer.webp" alt="Caribe Promo RD" width="280" height="167" decoding="async"></a><p id="fdesc"></p></div>
  <div><b data-t="f_dest">${u('f_dest')}</b><p id="fdest"></p></div>
  <div><b data-t="f_help">${u('f_help')}</b><p><a href="#ayuda" data-t="faq">${u('faq')}</a><br><a href="#ofertas" data-t="offers">${u('offers')}</a><br><a href="#excursiones" data-t="all">${u('all')}</a><br><a href="${blogPath(L)}">${B[L.k].blog}</a><br><a href="#creditos" data-t="credits">${u('credits')}</a></p></div>
  <div><b data-t="contact">${u('contact')}</b><p id="fcont"></p><p class="note" style="color:#a9c3c8" id="fnote"></p><p id="flang">${LANGS.map(x=>`<a hreflang="${x.k}" lang="${x.k}" href="${x.path}">${html(x.n)}</a>`).join(' · ')}</p></div>
${is404?'':endorsement(L.k,true)+'\n'}</div></footer>

<script src="/data.js"></script>
<script src="/i18n.js?v=${V}"></script>
<script src="/reservas.js"></script>
<script src="/app.js?v=${V}${is404?'':'-rd'}"></script>
<script src="/hub.js"></script>
</body>
</html>
`;
}

/* ---------- blog ---------- */
const ICON={islas:'<path d="M3 18c2.5 0 2.5-1.5 5-1.5S10.5 18 13 18s2.5-1.5 5-1.5 2.5 1.5 3 1.5"/><path d="M12 15V6"/><path d="M12 6c-2-2-5-2-7 0 2 0 4 .5 5 2"/><path d="M12 6c2-2 5-2 7 0-2 0-4 .5-5 2"/>',
 aventura:'<path d="M3 20l6-10 4 6 3-4 5 8z"/><circle cx="17" cy="6" r="2"/>',naturaleza:'<path d="M12 21V11"/><path d="M12 11C7 11 5 7 5 3c4 0 7 2 7 8z"/><path d="M12 14c4 0 7-3 7-7-3 0-7 2-7 7z"/>',
 cultura:'<path d="M3 21h18M5 21V10M19 21V10M9 21v-7h6v7"/><path d="M2 10l10-6 10 6z"/>',noticias:'<path d="M4 5h13v14H5a1 1 0 0 1-1-1z"/><path d="M17 9h3v9a1 1 0 0 1-2 0"/><path d="M7 9h7M7 13h7"/>',consejos:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>'};
const inline=s=>html(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
function md(src){ // mismo formato que explica posts.js
  const out=[];let list=null,tag='ul',rows=null;
  const close=()=>{if(list){out.push(`<${tag}>${list.join('')}</${tag}>`);list=null}
    if(rows){const tr=(r,c)=>'<tr>'+r.map(x=>`<${c}>${inline(x)}</${c}>`).join('')+'</tr>';
      out.push(`<div class="b-tabla"><table><thead>${tr(rows[0],'th scope="col"').replace(/<\/th scope="col">/g,'</th>')}</thead><tbody>${rows.slice(1).map(r=>tr(r,'td')).join('')}</tbody></table></div>`);rows=null}};
  for(const line of String(src||'').split('\n')){const l=line.trim(),li=/^(- |\d+\. )(.*)$/.exec(l);
    if(li){const t=li[1]==='- '?'ul':'ol';if(rows||(list&&tag!==t))close();tag=t;(list||=[]).push('<li>'+inline(li[2])+'</li>');continue}
    if(/^\|.*\|$/.test(l)){if(list)close();(rows||=[]).push(l.slice(1,-1).split('|').map(c=>c.trim()));continue}
    close();if(!l)continue;
    out.push(/^## /.test(l)?'<h2>'+inline(l.slice(3))+'</h2>':/^### /.test(l)?'<h3>'+inline(l.slice(4))+'</h3>':'<p>'+inline(l)+'</p>')}
  close();return out.join('\n');
}
const imgUrl=u=>/^(https?:|\/)/.test(u)?u:'/blog/'+u;
const abs=u=>/^https?:/.test(u)?u:BASE+u;
const cover=(p,x,cls='',eager)=>p.img?`<img class="${cls}" src="${attr(imgUrl(p.img))}" alt="${attr(x.t)}"${eager?' fetchpriority="high"':' loading="lazy"'}>`:`<div class="b-ph ${cls} cat-${attr(p.cat)}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[p.cat]||ICON.noticias}</svg></div>`;
const meta=(p,k)=>`<time datetime="${p.fecha}">${html(new Date(p.fecha+'T12:00:00Z').toLocaleDateString(LOCALE[k],{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}))}</time><span aria-hidden="true">·</span><span>${p.min||5} ${html(B[k].min)}</span>`;
const chip=(p,k)=>`<span class="b-cat">${html(B[k].cats[p.cat]||p.cat)}</span>`;
const more=k=>`<span class="b-more">${html(B[k].read)} <span aria-hidden="true">→</span></span>`;
const card=(p,L,extra='')=>{const x=tx(p,L.k);return `<a class="b-card" href="${postPath(L,p)}" data-slug="${attr(p.slug)}" data-cat="${attr(p.cat)}"${extra}><div class="b-card-img">${cover(p,x)}${chip(p,L.k)}</div><div class="b-card-tx"><div class="b-meta">${meta(p,L.k)}</div><h3>${html(x.t)}</h3><p>${html(x.r)}</p>${more(L.k)}</div></a>`};
const FEED={es:'',en:'-en'};
function shell(L,{title,desc,path,alt,def,head='',view,main,img}){
  const U=UI[L.k],T=B[L.k],fk=L.k in FEED?L.k:'en',f=FEED[fk];
  return `<!DOCTYPE html>
<html lang="${L.k}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${html(title)}</title>
<meta name="description" content="${attr(desc)}">
<link rel="canonical" href="${BASE}${path}">
${alternates(alt,def)}
<meta property="og:site_name" content="Caribe Promo RD"><meta property="og:locale" content="${OG[L.k]}"><meta property="og:type" content="${view==='post'?'article':'website'}">
<meta property="og:title" content="${attr(title)}"><meta property="og:description" content="${attr(desc)}">
<meta property="og:url" content="${BASE}${path}"><meta property="og:image" content="${attr(abs(img))}">
<meta name="twitter:card" content="summary_large_image">
${head}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="icon" href="/img/caribe-promo-favicon.webp" type="image/webp">
<meta name="theme-color" content="#003875">
<link rel="stylesheet" href="/blog/blog.css">
<link rel="stylesheet" href="/blog/blog-site.css?v=${V}">
<link rel="stylesheet" href="/recomienda-endorsement.css?v=20261226">
<link rel="alternate" type="application/rss+xml" hreflang="${fk}" title="Caribe Promo RD (RSS)" href="/blog/rss${f}.xml">
<link rel="alternate" type="application/atom+xml" hreflang="${fk}" title="Caribe Promo RD (Atom)" href="/blog/atom${f}.xml">
<link rel="alternate" type="application/feed+json" hreflang="${fk}" title="Caribe Promo RD (JSON Feed)" href="/blog/feed${f}.json">
</head>
<body>
<header class="cp-top"><div class="in">
<a class="cp-logo" href="${L.path}" aria-label="${attr(U.home)}"><img src="/img/caribe-promo-logo.webp" alt="Caribe Promo RD" width="280" height="167"></a>
<nav class="cp-nav" aria-label="${attr(U.nav)}"><a class="hide" href="${L.path}#excursiones">${html(U.excursions)}</a><a class="hide" href="${L.path}#ofertas">${html(U.offers)}</a><a href="${blogPath(L)}"${view==='list'?' aria-current="page"':''}>${html(T.blog)}</a></nav>
<details class="cp-lang"><summary aria-label="${attr(U.language)}: ${attr(L.n)}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><b>${L.k.toUpperCase()}</b></summary>
<div>${alt.map(([k,p])=>`<a data-blog-lang="${k}" hreflang="${k}" lang="${k}" href="${p}"${k===L.k?' aria-current="true"':''}>${html(LANGS.find(l=>l.k===k).n)}</a>`).join('')}</div></details>
</div></header>
<main id="blog-app" data-view="${view}" data-lang="${L.k}">
${main}
</main>
<footer class="cp-foot"><div class="in">
<div><b>Caribe Promo RD</b><p>${html(localize(CPR,L.k).sitio.pie.texto)}</p></div>
<div><b>${html(T.explore)}</b><p><a href="${L.path}#excursiones">${html(U.all)}</a><br><a href="${L.path}#ofertas">${html(U.offers)}</a><br><a href="${blogPath(L)}">${html(T.blog)}</a></p></div>
<div><b>${html(U.f_help)}</b><p><a href="${L.path}#ayuda">${html(U.faq)}</a><br><a href="${L.path}#creditos">${html(U.credits)}</a></p></div>
${endorsement(L.k,true)}
</div></footer>
<script src="/blog/blog-ui.js?v=${V}"></script>
</body>
</html>
`;
}
const PUB={'@type':'Organization',name:'Caribe Promo RD',url:BASE+'/',logo:{'@type':'ImageObject',url:BASE+'/img/caribe-promo-logo.webp'},sameAs:RD_INSTAGRAM,parentOrganization:RD_PARENT};
const langsOf=p=>LANGS.filter(l=>tx(p,l.k));
const listLangs=LANGS.filter(l=>posts.some(p=>tx(p,l.k)));
function blogIndex(L){
  const T=B[L.k],list=posts.filter(p=>tx(p,L.k)),f=list.find(p=>p.destacado)||list[0],x=tx(f,L.k),cats=[...new Set(list.map(p=>p.cat))];
  return shell(L,{title:T.title+' | Caribe Promo RD',desc:T.desc,path:blogPath(L),alt:listLangs.map(l=>[l.k,blogPath(l)]),def:'/blog/',view:'list',img:'/img/saona2.webp',
    head:ld({'@context':'https://schema.org','@type':'Blog',name:T.title,description:T.desc,url:BASE+blogPath(L),inLanguage:L.k,publisher:PUB,blogPost:list.map(p=>({'@type':'BlogPosting',headline:tx(p,L.k).t,url:BASE+postPath(L,p),datePublished:p.fecha}))}),
    main:`<section class="b-hero"><div class="b-wrap"><p class="b-eye">${html(T.hero[0])}</p><h1>${html(T.hero[1])}</h1><p class="b-lead">${html(T.hero[2])}</p>
<label class="b-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="bq" placeholder="${attr(T.search)}" aria-label="${attr(T.search)}"></label></div></section>
<div class="b-wrap b-body"><nav class="b-chips" id="bchips" aria-label="${attr(T.cat)}"><button type="button" data-c="" aria-pressed="true">${html(T.all)}</button>${cats.map(c=>`<button type="button" data-c="${attr(c)}" aria-pressed="false">${html(T.cats[c]||c)}</button>`).join('')}</nav>
<a class="b-feat" id="bfeat" href="${postPath(L,f)}"><div class="b-feat-img">${cover(f,x,'',true)}</div><div class="b-feat-tx"><div class="b-row"><span class="b-badge">${html(T.feat)}</span>${chip(f,L.k)}</div><h2>${html(x.t)}</h2><p>${html(x.r)}</p><div class="b-meta">${meta(f,L.k)}</div>${more(L.k)}</div></a>
<div class="b-grid" id="bgrid">
${list.map(p=>card(p,L,p===f?' data-feat hidden':'')).join('\n')}
</div><p class="b-none" id="bnone" hidden>${html(T.none)}</p></div>
<section class="b-cta"><div class="b-wrap"><div><h2>${html(T.cta[0])}</h2><p>${html(T.cta[1])}</p></div><a class="b-btn" href="${L.path}#excursiones">${html(T.cta[2])} <span aria-hidden="true">→</span></a></div></section>`});
}
function blogPost(L,p){
  const T=B[L.k],x=tx(p,L.k),path=postPath(L,p),url=BASE+path,others=langsOf(p),cat=T.cats[p.cat]||p.cat,img=p.img?imgUrl(p.img):'/img/saona2.webp';
  const avail=posts.filter(o=>o!==p&&tx(o,L.k)),rel=[...avail.filter(o=>o.cat===p.cat),...avail.filter(o=>o.cat!==p.cat)].slice(0,3);
  const catHref=`${blogPath(L)}?cat=${encodeURIComponent(p.cat)}`;
  return shell(L,{title:x.t+' | Caribe Promo RD',desc:x.r,path,alt:others.map(l=>[l.k,postPath(l,p)]),def:postPath(others[0],p),view:'post',img,
    head:`<meta property="article:published_time" content="${p.fecha}">\n`+ld({'@context':'https://schema.org','@graph':[
      {'@type':'BlogPosting',headline:x.t,description:x.r,datePublished:p.fecha,dateModified:p.act||p.fecha,inLanguage:L.k,url,mainEntityOfPage:url,image:abs(img),articleSection:cat,author:{'@type':'Person',name:AUTHOR},publisher:PUB},
      {'@type':'BreadcrumbList',itemListElement:[['Caribe Promo RD',L.path],[T.blog,blogPath(L)],[x.t,path]].map(([name,q],i)=>({'@type':'ListItem',position:i+1,name,item:BASE+q}))}]}),
    main:`<article class="b-post"><header class="b-post-h"><div class="b-wrap b-narrow"><nav class="b-crumb"><a href="${blogPath(L)}">${html(T.blog)}</a><span aria-hidden="true">/</span><a href="${catHref}">${html(cat)}</a></nav><h1>${html(x.t)}</h1><p class="b-lead">${html(x.r)}</p><div class="b-byline"><span class="b-av">J</span><span><strong>${html(T.by)} ${AUTHOR}</strong><span class="b-meta">${meta(p,L.k)}</span></span></div></div></header>
<div class="b-wrap b-hero-img">${cover(p,x,'b-big',true)}</div>
<div class="b-wrap b-post-grid"><aside class="b-share" aria-label="${attr(T.share)}"><span>${html(T.share)}</span><a href="https://wa.me/?text=${encodeURIComponent(x.t+' '+url)}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/></svg></a><a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z"/></svg></a><button type="button" id="bcopy" aria-label="${attr(T.copy)}" data-ok="${attr(T.copied)}"><svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/></svg></button></aside>
<div class="b-prose">${md(x.x)}
<div class="b-author"><span class="b-av b-av-lg">J</span><div><strong>${AUTHOR}</strong><p>${html(T.bio)}</p></div></div>
<div class="b-cta-box"><div><strong>${html(T.cta[0])}</strong><p>${html(T.cta[1])}</p></div><a class="b-btn" href="${L.path}#excursiones">${html(T.cta[2])} <span aria-hidden="true">→</span></a></div>
</div></div></article>
${rel.length?`<section class="b-related"><div class="b-wrap"><h2>${html(T.related)}</h2><div class="b-grid">${rel.map(o=>card(o,L)).join('\n')}</div><p class="b-backrow"><a class="b-link" href="${blogPath(L)}">← ${html(T.back)}</a></p></div></section>`:''}`});
}

/* ---------- sitemap.xml y llms.txt ---------- */
function sitemap(){
  const u=(path,alts,def,mod)=>`<url><loc>${BASE}${path}</loc>${mod?`<lastmod>${mod}</lastmod>`:''}${alts.map(([k,p])=>`<xhtml:link rel="alternate" hreflang="${k}" href="${BASE}${p}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${BASE}${def}"/></url>`;
  const rows=[...LANGS.map(L=>u(L.path,LANGS.map(l=>[l.k,l.path]),'/'))];
  listLangs.forEach(L=>rows.push(u(blogPath(L),listLangs.map(l=>[l.k,blogPath(l)]),'/blog/')));
  posts.forEach(p=>{const ls=langsOf(p);ls.forEach(L=>rows.push(u(postPath(L,p),ls.map(l=>[l.k,postPath(l,p)]),postPath(ls[0],p),p.act||p.fecha)))});
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rows.join('\n')}\n</urlset>\n`;
}
function llms(){
  const part=(k,h)=>{const L=LANGS.find(l=>l.k===k),C=localize(CPR,k);return `## ${h[0]}\n\n${visible(C).map(e=>`- ${e.t}: ${price(e,k)}. ${e.dur}. ${e.x}`).join('\n')}\n\n## ${h[1]}\n\n${posts.filter(p=>tx(p,k)).map(p=>`- [${tx(p,k).t}](${BASE}${postPath(L,p)}): ${tx(p,k).r}`).join('\n')}\n`};
  const en=localize(CPR,'en').sitio;
  return `# Caribe Promo RD\n\n> ${en.pie.texto} ${en.ficha.nota}\n\nContact: ${CPR.sitio.email}\n\n## Languages\n\n${LANGS.map(L=>`- [${L.n}](${BASE}${L.path}) · [Blog](${BASE}${blogPath(L)})`).join('\n')}\n\n${part('en',['Excursions and reference prices (US$ per person)','Travel guides'])}\n${part('es',['Excursiones y precios de referencia (US$ por persona)','Guías de viaje'])}`;
}

const out={};
for(const L of LANGS)out[L.path.slice(1)+'index.html']=home(L,false);
out['404.html']=home(LANGS[0],true);
out['llms.txt']=llms();
if(!soloDatos){
  for(const L of listLangs)out[blogPath(L).slice(1)+'index.html']=blogIndex(L);
  for(const p of posts)for(const L of langsOf(p))out[postPath(L,p).slice(1)+'index.html']=blogPost(L,p);
  out['sitemap.xml']=sitemap();
}
return out;
}

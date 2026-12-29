{
// Todo el contenido viene de data.js (window.CPR), que se edita desde /admin/.
// Vista previa del panel: /?borrador=1 (o /en/?borrador=1, etc.) usa el borrador guardado en este navegador.
// Idiomas: la página define <html lang="..">; los textos fijos están en i18n.js y las traducciones
// del contenido en CPR.traducciones[idioma] (si falta alguna, se muestra el texto en español).
const LANG=document.documentElement.lang||'es';
const designParam=new URLSearchParams(location.search).get('design');
document.documentElement.dataset.design=['1','2','3','4','5','6'].includes(designParam)?designParam:'5';
const IS_PREVIEW=new URLSearchParams(location.search).get('borrador')==='1';
const LANGS=window.CPR_IDIOMAS||[{k:'es',n:'Español',path:'/'}];
const UI0=(window.CPR_UI||{}).es||{},UI=(window.CPR_UI||{})[LANG]||UI0;
const tpl=(t,v)=>String(t||'').replace(/\{(\w+)\}/g,(m,k)=>k in v?v[k]:m);
const u=(k,v)=>tpl(k in UI?UI[k]:UI0[k]!=null?UI0[k]:k,v||{});
let CPR0=window.CPR;
if(/[?&]borrador=1/.test(location.search)){try{const b=JSON.parse(localStorage.getItem('cpr-borrador')||'null');if(b&&b.sitio){CPR0=b;document.body.insertAdjacentHTML('afterbegin','<div class="preview">'+u('preview')+'</div>')}}catch(e){}}
// Superpone la traducción sobre el contenido en español (campo a campo; lo vacío se queda en español).
const filled=v=>v!=null&&v!==''&&!(Array.isArray(v)&&!v.length);
function over(base,tr){
  if(!filled(tr))return base;
  if(Array.isArray(base)){if(!Array.isArray(tr))return base;return base.map((b,i)=>over(b,tr[i]))}
  if(base&&typeof base==='object'){if(typeof tr!=='object')return base;const o={...base};for(const k in tr)if(k!=='ids')o[k]=k in base?over(base[k],tr[k]):base[k];return o}
  return typeof base==='string'&&typeof tr==='string'?tr:base;
}
function localize(c,l){
  const T=(c.traducciones||{})[l];if(l==='es'||!T)return c;
  const by=(list,key,map,fields)=>list.map(x=>{const t=(map||{})[x[key]];if(!t)return x;const o={...x};fields.forEach(f=>{if(filled(t[f]))o[f]=t[f]});return o});
  return {...c,sitio:over(c.sitio,T.sitio),destinos:by(c.destinos,'k',T.destinos,['n','s']),categorias:by(c.categorias,'k',T.categorias,['n']),
    excursiones:by(c.excursiones,'id',T.excursiones,['t','dur','sal','x','incluye'])};
}
const CPR=localize(CPR0,LANG);
const S=CPR.sitio;
const WA_NUM=String(S.whatsapp||'').replace(/\D/g,'');
const waOpen=t=>{if(IS_PREVIEW)return false;if(WA_NUM){location.href='https://wa.me/'+WA_NUM+'?text='+encodeURIComponent(t);return true}return false};
const D=CPR.destinos,C=CPR.categorias,E=CPR.excursiones.filter(e=>!e.oculta&&D.some(d=>d.k===e.d));
// Versión en español de cada excursión: la duración se usa para los filtros y la reserva llega al equipo en español.
const ES=Object.fromEntries(CPR0.excursiones.map(e=>[e.id,e]));const esD=k=>(CPR0.destinos.find(d=>d.k===k)||{}).n||'';
const app=document.getElementById('app');
// Conserva el enlace estático y rastreable de la portada al render interactivo.
const rdEndorsement=document.getElementById('cpr-rd-endorsement')?.outerHTML||'';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dn=k=>(D.find(d=>d.k===k)||{}).n||'';
const usd=p=>'US$'+(Number.isInteger(p)?p:p.toFixed(2));
const money=p=>p===0?u('free'):usd(p);
const hrs=e=>{const dur=(ES[e.id]||e).dur||'';const m=dur.match(/(\d+)/);const n=m?+m[1]:0;return /minuto/.test(dur)&&!/hora/.test(dur)?0.5:n};
let fav=[];try{fav=JSON.parse(localStorage.getItem('cpr-fav')||'[]')}catch(e){}
const saveFav=()=>{try{localStorage.setItem('cpr-fav',JSON.stringify(fav))}catch(e){};document.getElementById('favc').textContent=fav.length||''};
let F={q:'',dest:[],cat:[],max:200,dur:'',sort:'precio'};

const ph=(im,alt)=>`<img src="/img/${esc(im)}.webp" alt="${esc(alt)}" loading="lazy">`;
const TICON=['<circle cx="17" cy="17" r="15" fill="#d9f6f6"/><path d="M10 17l5 5 9-10" stroke="#00898c" stroke-width="3" fill="none"/>','<circle cx="17" cy="17" r="15" fill="#fff3c4"/><path d="M8 16l8-8h9v9l-8 8z" fill="#ff5533"/>','<circle cx="17" cy="17" r="15" fill="#dcf5e9"/><path d="M9 25l2-5a8 8 0 1 1 3 3z" fill="#1c9d52"/>','<circle cx="17" cy="17" r="15" fill="#ffe7d6"/><path d="M17 9v8l5 3" stroke="#ff5533" stroke-width="3" fill="none" stroke-linecap="round"/>'];
const price=e=>e.p===0?`<b>${u('free')}</b><small>${u('tip')}</small>`:`<small>${u('from')}</small>${e.antes>e.p?`<s>${usd(e.antes)}</s>`:''}<b>${money(e.p)}</b><small>${u('pp')}</small>`;

function card(e){
  const badge=e.antes>e.p?`<span class="badge off">-${Math.round(100-e.p/e.antes*100)}%</span>`:e.p===0?`<span class="badge">${u('free')}</span>`:e.p<=30?`<span class="badge">${u('super')}</span>`:'';
  return `<article class="card"><button class="heart ${fav.includes(e.id)?'on':''}" data-fav="${e.id}" aria-label="${esc(u('save_fav'))}" aria-pressed="${fav.includes(e.id)}"><svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg></button>
  <a href="#exc-${esc(e.id)}"><div class="ph">${ph(e.img[0],e.t)}${badge}</div>
  <div class="t"><span class="loc">${esc(dn(e.d))}</span><h3>${esc(e.t)}</h3><div class="chips"><span>${esc(e.dur)}</span>${e.p<50?`<span>${u('under50')}</span>`:''}</div>
  <div class="pr">${price(e)}</div></div></a></article>`;
}

function trust(){
  const t=(S.confianza||[]).filter(x=>x.t||x.x);if(!t.length)return '';
  return `<div class="trust"><div class="wrap">${t.map((x,i)=>`<div><svg viewBox="0 0 34 34" aria-hidden="true">${TICON[i%TICON.length]}</svg><span><b>${esc(x.t)}</b>${esc(x.x)}</span></div>`).join('')}</div></div>`;
}

function rail(id,list){return `<div class="rail" id="${id}">${list.map(card).join('')}</div>`}
function railNav(id){return `<div class="railnav"><button data-rail="${id}" data-dir="-1" aria-label="${u('prev')}">‹</button><button data-rail="${id}" data-dir="1" aria-label="${u('next')}">›</button></div>`}

function faq(){
  return `<div class="faq">${(S.faq||[]).map(x=>`<details><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p></details>`).join('')}</div>`;
}

function msLeft(){const n=new Date(),m=new Date(n);m.setHours(24,0,0,0);return m-n}
function home(){
  const layout=String(new URLSearchParams(location.search).get('design')||'5');
  const v=['1','2','3','4','5','6'].includes(layout)?layout:'5';
  document.documentElement.dataset.design=v;
  const phrases={
    es:['Descubre la República Dominicana','con Caribe Promo RD','Planifica tus excursiones en Punta Cana','Vive el Caribe con los mejores precios','Excursiones, naturaleza, playas y aventura a los mejores precios.','Ver ofertas','Explora nuestras excursiones','Reservar ahora','Tours destacados','Nuestros destinos favoritos','Categorías','Vive el Caribe a tu manera','Ofertas especiales','Experiencias únicas al mejor precio','Más aventura.','Menos gasto.','Buggies / ATV','Snorkeling','Cabalgatas','Catamaranes','Cascadas','Cultura','Ver detalles'],
    en:['Discover the Dominican Republic','with Caribe Promo RD','Plan your excursions in Punta Cana','Experience the Caribbean at the best prices','Excursions, nature, beaches and adventure at great prices.','See deals','Explore our tours','Book now','Featured tours','Favorite destinations','Categories','Experience the Caribbean your way','Special offers','Unique experiences at great prices','More adventure.','Spend less.','Buggies / ATV','Snorkeling','Horseback riding','Catamarans','Waterfalls','Culture','View details'],
    fr:['Découvrez la République dominicaine','avec Caribe Promo RD','Planifiez vos excursions à Punta Cana','Vivez les Caraïbes aux meilleurs prix','Excursions, nature, plages et aventures à petits prix.','Voir les offres','Explorer nos excursions','Réserver','Excursions à découvrir','Destinations favorites','Catégories','Les Caraïbes à votre façon','Offres spéciales','Expériences uniques à petits prix','Plus d’aventure.','Moins de dépenses.','Buggys / ATV','Snorkeling','Équitation','Catamarans','Cascades','Culture','Voir les détails'],
    pl:['Odkryj Dominikanę','z Caribe Promo RD','Zaplanuj wycieczki w Punta Cana','Poznaj Karaiby w najlepszych cenach','Wycieczki, przyroda, plaże i przygody w dobrych cenach.','Zobacz oferty','Odkryj wycieczki','Zarezerwuj','Polecane wycieczki','Ulubione kierunki','Kategorie','Karaiby po Twojemu','Oferty specjalne','Wyjątkowe przeżycia w dobrej cenie','Więcej przygód.','Mniej wydatków.','Buggy / ATV','Snorkeling','Jazda konna','Katamarany','Wodospady','Kultura','Szczegóły'],
    ru:['Откройте Доминикану','с Caribe Promo RD','Планируйте экскурсии в Пунта-Кане','Карибы по выгодным ценам','Экскурсии, природа, пляжи и приключения по выгодным ценам.','Смотреть акции','Выбрать экскурсии','Забронировать','Популярные экскурсии','Любимые направления','Категории','Карибы по-вашему','Специальные предложения','Уникальные впечатления по выгодным ценам','Больше приключений.','Меньше расходов.','Багги / ATV','Снорклинг','Конные прогулки','Катамараны','Водопады','Культура','Подробнее'],
    pt:['Descubra a República Dominicana','com a Caribe Promo RD','Planeje seus passeios em Punta Cana','Viva o Caribe pelos melhores preços','Passeios, natureza, praias e aventura pelos melhores preços.','Ver ofertas','Conheça nossos passeios','Reservar agora','Passeios em destaque','Nossos destinos favoritos','Categorias','Viva o Caribe do seu jeito','Ofertas especiais','Experiências únicas pelo melhor preço','Mais aventura.','Menos gasto.','Buggies / ATV','Snorkel','Cavalgadas','Catamarãs','Cachoeiras','Cultura','Ver detalhes']
  };
  const w=phrases[LANG]||phrases.es, t=i=>esc(w[i]);
  const picks=['buggy-punta-cana','snorkel-bayahibe','cabalgata-punta-cana','isla-saona','salto-el-limon','free-tour-zona-colonial'];
  const activities=picks.map((id,i)=>({e:E.find(e=>e.id===id),label:w[16+i],icon:['bike','waves','horse','boat','water','city'][i]})).filter(x=>x.e);
  const iconPaths={bike:'<circle cx="7" cy="25" r="5"/><circle cx="29" cy="25" r="5"/><path d="M7 25l6-13 9 13H7l8-8h10l4 8M13 12h-5m14 0h5"/>',waves:'<rect x="3" y="12" width="14" height="12" rx="4"/><rect x="19" y="12" width="14" height="12" rx="4"/><path d="M17 16h2m10-4V4h5v9"/>',horse:'<path d="M5 26l5-11 8 2 5-12 5 3 5 10-7 4-5-4-3 8m-8-8-3 12m12-9 4 10m5-12 3 12"/>',boat:'<path d="M18 4v20H5zM21 6v18h12zM3 28h31l-5 5H8z"/>',water:'<path d="M6 5h24M11 6v19m7-19v24m7-24v19M3 31q4-4 8 0t8 0t8 0t7 0"/>',city:'<path d="M4 31h28M6 31V15h9V8h8v23M23 19h7v12M9 19h2m-2 5h2m7-11h2m-2 6h2m-2 6h2"/>'};
  const ico=k=>`<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[k]}</svg>`;
  const navs=(circle=false)=>`<div class="ref-activities ${circle?'ref-circles':''}">${activities.slice(0,circle?4:6).map(x=>`<a href="#exc-${esc(x.e.id)}">${circle?ph(x.e.img[0],x.e.t):ico(x.icon)}<span>${esc(x.label)}</span></a>`).join('')}</div>`;
  const tiles=()=>`<div class="ref-tiles">${activities.slice(0,4).map(x=>`<article><a href="#exc-${esc(x.e.id)}">${ph(x.e.img[0],x.e.t)}<div><h3>${esc(x.e.t)}</h3><p>${esc(dn(x.e.d))}</p><span class="ref-tile-price">${price(x.e)}</span><span class="ref-details">${t(22)} →</span></div></a></article>`).join('')}</div>`;
  const dests=()=>`<div class="ref-destinations">${['punta-cana','bayahibe','samana','puerto-plata'].map(k=>D.find(d=>d.k===k)).filter(Boolean).map(d=>`<a href="#destino-${d.k}">${ph(d.img,d.n)}<div><b>${esc(d.n)}</b><span>→</span></div></a>`).join('')}</div>`;
  const finder=()=>`<form class="finder ref-finder" id="finder"><label>${u('destination')}<select id="fdst"><option value="">${u('all_dr')}</option>${D.map(d=>`<option value="${d.k}">${esc(d.n)}</option>`).join('')}</select></label><label>${u('plan')}<select id="fcat"><option value="">${u('any')}</option>${C.map(c=>`<option value="${c.k}">${esc(c.n)}</option>`).join('')}</select></label><label>${u('budget')}<select id="fmax"><option value="200">${u('nolimit')}</option>${[30,50,75].map(n=>`<option value="${n}">${u('upto',{n})}</option>`).join('')}</select></label><button class="btn" type="submit" aria-label="${u('search')}">⌕</button></form>`;
  const photo=(name,alt)=>`<img class="ref-hero-photo" src="/img/${name}.webp" alt="${esc(alt)}" fetchpriority="high">`;
  const intro=(h,sub,cta,link)=>`<div class="ref-copy"><h1>${h}</h1><p>${sub}</p>${cta?`<a class="btn ref-cta" href="${link}">${cta} →</a>`:''}</div>`;
  let primary='';
  if(v==='1') primary=`<section class="ref-hero ref-market">${photo('bavaro1',S.hero.alt)}${intro(t(14)+'<br><em>'+t(15)+'</em>',t(4),t(5),'#ofertas')}</section><section class="ref-section">${navs()}${tiles()}</section>`;
  if(v==='2') primary=`<section class="ref-hero ref-editorial">${photo('rincon1',S.hero.alt)}${intro(t(0)+'<br><small>'+t(1)+'</small>',t(4),t(6),'#excursiones')}</section><section class="ref-editorial-band"><div class="ref-section ref-circle-row">${navs(true)}<strong>${t(11)}</strong></div></section><section class="ref-section"><h2>${t(8)}</h2>${tiles()}</section>`;
  if(v==='3') primary=`<section class="ref-hero ref-search">${photo('saona0',S.hero.alt)}${intro(t(2),t(13),'','')}${finder()}</section><section class="ref-section"><h2 class="ref-center">${t(9)}</h2>${dests()}</section><section class="ref-section"><h2>${t(8)}</h2>${tiles()}</section>`;
  if(v==='4') primary=`<div class="ref-promo-strip"><b>★ &nbsp; ${t(12)}</b><span>${u('under50')}</span><a href="#ofertas">${t(5)} →</a></div><section class="ref-deals-layout"><aside class="ref-sidebar"><h2>${t(10)}</h2>${activities.map(x=>`<a href="#exc-${esc(x.e.id)}">${ico(x.icon)}${esc(x.label)}</a>`).join('')}<a href="#excursiones">${u('all')} →</a></aside><div><section class="ref-hero ref-deals">${photo('snorkel0','Snorkeling')}${intro(t(3), '',t(7),'#excursiones')}</section><div class="ref-section"><div class="head"><h2>${t(8)}</h2><a href="#excursiones">${u('see_all')}</a></div>${tiles()}</div></div></section>`;
  const messages={
   es:['Tu próxima aventura empieza aquí','Descubre el Caribe a tu ritmo, sin gastar de más.','Explora por experiencia','Excursiones para todos los bolsillos','Compara precios y encuentra tu próximo plan.','Elige tu presupuesto'],
   en:['Your next adventure starts here','Discover the Caribbean at your pace, for less.','Explore by experience','Tours for every budget','Compare prices and find your next adventure.','Choose your budget'],
   fr:['Votre prochaine aventure commence ici','Découvrez les Caraïbes à votre rythme, à petit prix.','Explorer par expérience','Des excursions pour tous les budgets','Comparez les prix et trouvez votre prochaine aventure.','Choisissez votre budget'],
   pl:['Twoja kolejna przygoda zaczyna się tutaj','Odkrywaj Karaiby we własnym tempie i taniej.','Wybierz doświadczenie','Wycieczki na każdą kieszeń','Porównaj ceny i wybierz swoją przygodę.','Wybierz budżet'],
   ru:['Ваше следующее приключение начинается здесь','Откройте Карибы без лишних затрат.','Выберите впечатление','Экскурсии на любой бюджет','Сравните цены и выберите приключение.','Выберите бюджет'],
   pt:['Sua próxima aventura começa aqui','Descubra o Caribe no seu ritmo, sem gastar demais.','Explore por experiência','Passeios para todos os bolsos','Compare preços e encontre seu próximo passeio.','Escolha seu orçamento']
  };
  const z=messages[LANG]||messages.es;
  if(v==='5'){
   const selected=['isla-saona','snorkel-bayahibe','salto-el-limon','cabalgata-punta-cana','free-tour-zona-colonial'].map(id=>E.find(e=>e.id===id)).filter(Boolean);
   const mosaic=selected.map((e,i)=>'<a class="studio-tile '+(i===0?'studio-main':'')+'" href="#exc-'+esc(e.id)+'">'+ph(e.img[0],e.t)+'<div><span>'+esc(dn(e.d))+'</span><h3>'+esc(e.t)+'</h3><b>'+u('from')+' '+money(e.p)+' ↗</b></div></a>').join('');
   primary='<section class="studio-intro"><span>CARIBE PROMO RD · '+u('all_dr')+'</span><h1>'+esc(z[0])+'</h1><p>'+esc(z[1])+'</p><a class="btn" href="#excursiones">'+t(6)+' →</a></section><div class="studio-mosaic">'+mosaic+'</div><section class="studio-bottom"><div><h2>'+esc(z[2])+'</h2>'+navs()+'</div><a href="#ofertas"><span>'+t(15)+'</span><strong>'+u('under50')+' →</strong></a></section>';
  }
  if(v==='6'){
   const rows=E.filter(e=>e.p>0&&e.p<50).sort((a,b)=>a.p-b.p).slice(0,6).map(e=>'<article class="price-row"><a class="price-photo" href="#exc-'+esc(e.id)+'">'+ph(e.img[0],e.t)+'</a><div class="price-copy"><span>'+esc(dn(e.d))+'</span><h3><a href="#exc-'+esc(e.id)+'">'+esc(e.t)+'</a></h3><small>'+esc(e.dur)+'</small></div><div class="price-action"><small>'+u('from')+'</small><strong>'+money(e.p)+'</strong><a href="#exc-'+esc(e.id)+'">'+t(22)+' →</a></div></article>').join('');
   const budgets=[30,50,75,200].map(n=>'<a class="budget-jump" data-budget="'+n+'" href="#excursiones"><span>'+(n===200?u('nolimit'):u('maxprice'))+'</span><strong>'+(n===200?u('all'):'US$'+n)+'</strong><span>↗</span></a>').join('');
   primary='<section class="value-hero"><div class="value-copy"><span>'+t(14)+' '+t(15)+'</span><h1>'+esc(z[3])+'</h1><p>'+esc(z[4])+'</p><a class="btn" href="#ofertas">'+t(5)+' →</a></div><div class="value-image">'+ph('saona0','Isla Saona')+'</div></section><section class="budget-section"><h2>'+esc(z[5])+'</h2><div class="budget-grid">'+budgets+'</div></section><section class="price-section"><div class="head"><h2>'+u('under50')+'</h2><a href="#ofertas">'+u('see_all')+'</a></div><div class="price-rows">'+rows+'</div></section>';
  }

  return `<div class="ref-page">${primary}</div>${trust()}${rdEndorsement}<section class="band" id="destinos"><div class="wrap"><div class="head"><h2>${esc(S.secciones.destinos.t)}</h2><a href="#excursiones">${u('see_all')}</a></div><div class="dests">${D.map(d=>`<a class="dest" href="#destino-${d.k}">${ph(d.img,d.n)}<div><h3>${esc(d.n)}</h3></div></a>`).join('')}</div></div></section><section><div class="wrap"><div class="head"><h2>${u('under50')}</h2><a href="#ofertas">${u('see_all')}</a></div><div class="grid">${E.filter(e=>e.p<50).slice(0,8).map(card).join('')}</div></div></section><section class="warm" id="ayuda"><div class="wrap"><h2>${u('faq')}</h2>${faq()}</div></section>`;
}

function filtered(){
  const s=F.q.trim().toLowerCase();
  // La búsqueda mira el texto en el idioma de la página y también en español (nombres de lugares, etc.).
  let r=E.filter(e=>{const o=ES[e.id]||{};return (!F.dest.length||F.dest.includes(e.d))&&(!F.cat.length||F.cat.some(c=>c==='menos50'?e.p<50:e.c.includes(c)))&&e.p<=F.max&&(!s||[e.t,e.x,dn(e.d),o.t,o.x,esD(e.d)].join(' ').toLowerCase().includes(s))&&
    (!F.dur||(F.dur==='corta'&&hrs(e)<=4)||(F.dur==='media'&&hrs(e)>4&&hrs(e)<8)||(F.dur==='dia'&&hrs(e)>=8))});
  return F.sort==='precio'?r.sort((a,b)=>a.p-b.p):F.sort==='caro'?r.sort((a,b)=>b.p-a.p):r.sort((a,b)=>a.t.localeCompare(b.t,LANG));
}
function results(){const r=filtered();document.getElementById('res').innerHTML=r.length?`<div class="grid">${r.map(card).join('')}</div>`:`<div class="empty">${u('none')} <button class="btn ghost" data-clear>${u('clear')}</button></div>`;document.getElementById('cnt').textContent=u('count',{n:r.length})}
function listPage(title){
  const ck=(name,k,n,on)=>`<label class="ck"><input type="checkbox" data-f="${name}" value="${k}" ${on?'checked':''}>${esc(n)}</label>`;
  return `<section style="padding-top:8px"><div class="wrap"><div class="crumbs"><a data-home>${u('start')}</a> / <span>${esc(title)}</span></div><h1 style="font-size:clamp(30px,4.4vw,44px);margin:6px 0 20px">${esc(title)}</h1>
  <div class="layout"><aside class="filters" id="filters" aria-label="${u('filters')}">
    <div><h4>${u('search')}</h4><input id="fq" type="search" value="${esc(F.q)}" placeholder="${esc(u('name_place'))}"></div>
    <div><h4>${u('maxprice')} <span id="mx">${F.max>=200?u('nolimit_l'):'US$'+F.max}</span></h4><input type="range" id="fr" min="10" max="200" step="5" value="${F.max}"></div>
    <div><h4>${u('destination')}</h4>${D.map(d=>ck('dest',d.k,d.n,F.dest.includes(d.k))).join('')}</div>
    <div><h4>${u('plan')}</h4>${C.map(c=>ck('cat',c.k,c.n,F.cat.includes(c.k))).join('')}</div>
    <div><h4>${u('duration')}</h4>${[['',u('any')],['corta',u('d_short')],['media',u('d_mid')],['dia',u('d_day')]].map(([k,n])=>`<label class="ck"><input type="radio" name="dur" data-f="dur" value="${k}" ${F.dur===k?'checked':''}>${n}</label>`).join('')}</div>
    <button class="btn ghost" data-clear>${u('clear')}</button></aside>
  <div><div class="bar"><b id="cnt"></b><span style="display:flex;gap:8px"><button class="btn ghost ftoggle" data-ftoggle>${u('filters')}</button><select id="sort" aria-label="${u('sort')}"><option value="precio" ${F.sort==='precio'?'selected':''}>${u('s_low')}</option><option value="caro" ${F.sort==='caro'?'selected':''}>${u('s_high')}</option><option value="az" ${F.sort==='az'?'selected':''}>${u('s_az')}</option></select></span></div><div id="res"></div></div></div></div></section>`;
}

function detail(e){
  const rel=E.filter(x=>x.id!==e.id&&(x.d===e.d||x.c.some(c=>e.c.includes(c)))).slice(0,4);
  const dimg=(D.find(d=>d.k===e.d)||{}).img;const pool=[...new Set([...e.img,...(dimg?[dimg]:[]),...E.filter(x=>x.d===e.d&&x.id!==e.id).flatMap(x=>x.img)])];
  return `<div class="wrap"><div class="crumbs"><a data-home>${u('start')}</a> / <a href="#destino-${e.d}">${esc(dn(e.d))}</a> / <span>${esc(e.t)}</span></div>
  <div class="dtop"><div><span class="loc">${esc(dn(e.d))}</span><h1>${esc(e.t)}</h1></div><button class="btn ghost" data-fav="${e.id}" aria-pressed="${fav.includes(e.id)}">${fav.includes(e.id)?u('saved'):u('save')}</button></div>
  <div class="mosaic">${pool.slice(0,3).map((im,i)=>`<div>${ph(im,e.t+(i?' · '+dn(e.d):''))}</div>`).join('')}</div>${S.ficha.fotos?`<p class="note" style="margin-top:6px">${esc(S.ficha.fotos)}</p>`:''}
  <div class="detail"><div>
    <div class="facts"><div><b>${u('duration')}</b>${esc(e.dur)}</div><div><b>${u('departure')}</b>${esc(e.sal)}</div><div><b>${u('confirmation')}</b>${esc(S.ficha.confirmacion)}</div></div>
    <div class="block"><h2>${u('description')}</h2>${String(e.x||'').split(/\n+/).map(p=>`<p style="font-size:17px;margin:0 0 10px">${esc(p)}</p>`).join('')}</div>
    <div class="block"><h2>${u('includes')}</h2>${e.incluye&&e.incluye.length?`<ul>${e.incluye.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>`:`<p class="note" style="font-size:15px">${esc(S.ficha.incluye)}</p>`}</div>
    <div class="block"><h2>${u('meeting')}</h2><p style="margin:0">${esc(e.sal)}</p></div>
    <div class="block"><h2>${u('reviews')}</h2><p class="note" style="font-size:15px">${esc(S.ficha.opiniones)}</p></div>
    <div class="block"><h2>${u('faq')}</h2>${faq()}</div>
  </div>
  <aside><form class="book" data-book="${e.id}"><div class="pr">${price(e)}</div>
    <div class="row2"><label>${u('date')}<input type="date" name="fecha" required></label><label>${u('people')}<input type="number" name="personas" min="1" max="30" value="2" required></label></div>
    <label>${u('hotel')}<input name="hotel" placeholder="${esc(u('hotel_ph'))}"></label>
    <label>${u('fullname')}<input name="name" autocomplete="name" maxlength="100" required></label>
    <label>${u('email_l')}<input name="email" type="email" autocomplete="email" maxlength="254" required></label>
    <label>${u('wa_opt')}<input name="telefono" type="tel" autocomplete="tel" maxlength="30" placeholder="+1 809 000 0000"></label>
    <input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    ${window.CPRReservas&&CPRReservas.socio()?`<p class="socio">${u('partner',{s:'<b>'+esc(CPRReservas.socio())+'</b>'})}</p>`:''}
    <div class="total"><span>${u('total')}</span><span id="tot">${money(e.p*2)}</span></div>
    <button class="btn wa" type="submit">${WA_NUM?u('book_wa'):u('book_form')}</button>
    <p class="note">${esc(S.ficha.nota)}</p><div class="out" role="status"></div></form></aside></div></div>
  <section class="band"><div class="wrap"><div class="head"><h2>${u('related')}</h2></div><div class="grid">${rel.map(card).join('')}</div></div></section>`;
}

function favs(){const l=E.filter(e=>fav.includes(e.id));return `<section><div class="wrap"><div class="crumbs"><a data-home>${u('start')}</a> / <span>${u('favorites')}</span></div><h1 style="font-size:clamp(30px,4.4vw,44px);margin:6px 0 20px">${u('your_favs')}</h1>${l.length?`<div class="grid">${l.map(card).join('')}</div>`:`<p class="empty">${u('fav_empty')}</p>`}</div></section>`}

function credits(){return `<section><div class="wrap"><div class="crumbs"><a data-home>${u('start')}</a> / <span>${u('credits')}</span></div><h1 style="font-size:clamp(28px,4vw,40px);margin:6px 0 16px">${u('credits')}</h1><p class="note" style="font-size:15px;margin-bottom:16px">${esc(S.creditosIntro||'')}</p><ul>${(CPR.creditos||[]).map(c=>`<li><a href="${esc(c.url)}">${esc(c.t)}</a> · ${esc(c.au)} · ${esc(c.lic)}</li>`).join('')}</ul></div></section>`}
let tick;
function route(){
  clearInterval(tick);
  const h=location.hash.slice(1);let html,list=false;
  if(h.startsWith('exc-')){const e=E.find(x=>x.id===h.slice(4));if(e)html=detail(e)}
  else if(h.startsWith('destino-')){const d=D.find(x=>x.k===h.slice(8));if(d){F={...F,dest:[d.k],cat:[]};html=listPage(u('in_dest',{d:d.n}));list=true}}
  else if(h.startsWith('cat-')){const c=C.find(x=>x.k===h.slice(4));if(c){F={...F,dest:[],cat:[c.k]};html=listPage(c.n);list=true}}
  else if(h==='excursiones'){html=listPage(u('all'));list=true}
  else if(h==='ofertas'){F={...F,dest:[],cat:['menos50']};html=listPage(u('offers_title'));list=true}
  else if(h==='favoritas')html=favs();
  else if(h==='creditos')html=credits();
  if(!html)html=home();
  app.innerHTML=html;
  pagoPaypal();
  if(list)results();
  langLinks();
  const ck=document.getElementById('clock');
  if(ck){const f=()=>{const s=Math.floor(msLeft()/1000);ck.innerHTML=[s/3600,s/60%60,s%60].map(n=>`<span>${String(Math.floor(n)).padStart(2,'0')}</span>`).join(':')};f();tick=setInterval(f,1000)}
  if(h==='ayuda'||h==='destinos')document.getElementById(h)?.scrollIntoView();else window.scrollTo(0,0);
}

/* ---------- idiomas ---------- */
// Al cambiar de idioma se conservan los parámetros (?ref=CODIGO&ref_source=qr de los socios, utm_*) y la sección abierta.
const langHref=l=>l.path+location.search+location.hash;
function langLinks(){document.querySelectorAll('[data-lang]').forEach(a=>{const l=LANGS.find(x=>x.k===a.dataset.lang);if(l)a.href=langHref(l)})}
function langMenu(){
  const cur=LANGS.find(l=>l.k===LANG)||LANGS[0];
  const menu=`<details class="lang" id="langmenu"><summary aria-label="${esc(u('language'))}: ${esc(cur.n)}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><b>${cur.k.toUpperCase()}</b></summary>
    <div>${LANGS.map(l=>`<a data-lang="${l.k}" hreflang="${l.k}" lang="${l.k}" href="${l.path}" ${l.k===LANG?'aria-current="true"':''}>${esc(l.n)}</a>`).join('')}</div></details>`;
  document.querySelector('header .hlinks').insertAdjacentHTML('beforebegin',menu);
  document.getElementById('flang').innerHTML=LANGS.map(l=>`<a data-lang="${l.k}" hreflang="${l.k}" lang="${l.k}" href="${l.path}">${esc(l.n)}</a>`).join(' · ');
  document.addEventListener('click',ev=>{const a=ev.target.closest('[data-lang]');if(a){try{localStorage.setItem('cpr-lang',a.dataset.lang)}catch(e){}}
    const m=document.getElementById('langmenu');if(m&&m.open&&!ev.target.closest('#langmenu'))m.open=false});
  // Sugerencia discreta (sin redirigir) si el navegador está en otro idioma disponible y el visitante aún no eligió.
  let chosen=null;try{chosen=localStorage.getItem('cpr-lang')||sessionStorage.getItem('cpr-lang-x')}catch(e){}
  if(!chosen){
    const want=(navigator.languages||[navigator.language||'']).map(x=>String(x).slice(0,2).toLowerCase()).find(x=>LANGS.some(l=>l.k===x));
    const W=want&&want!==LANG&&LANGS.find(l=>l.k===want),WU=W&&(window.CPR_UI||{})[W.k];
    if(W&&WU){document.body.insertAdjacentHTML('afterbegin',`<div class="langbar" lang="${W.k}"><span>${esc(WU.avail)}</span><a class="btn" data-lang="${W.k}" href="${langHref(W)}">${esc(WU.view)}</a><button type="button" aria-label="${esc(WU.close)}" data-langx>✕</button></div>`);
      document.querySelector('[data-langx]').addEventListener('click',ev=>{ev.currentTarget.parentNode.remove();try{sessionStorage.setItem('cpr-lang-x','1')}catch(e){}})}
  }
}
// Textos fijos de la cabecera y el pie (marcados con data-t / data-t-ph / data-t-aria en el HTML).
document.querySelectorAll('[data-t]').forEach(el=>el.textContent=u(el.dataset.t));
document.querySelectorAll('[data-t-ph]').forEach(el=>el.placeholder=u(el.dataset.tPh));
document.querySelectorAll('[data-t-aria]').forEach(el=>el.setAttribute('aria-label',u(el.dataset.tAria)));
// Pago con PayPal: el botón y el cobro viven en el servidor de Top. Mientras allí esté apagado, la ficha no cambia.
let pagoScript;
function pagoPaypal(){
  const f=app.querySelector('form.book');if(!f||IS_PREVIEW)return;
  const e=E.find(x=>x.id===f.dataset.book);if(!e||!(e.p>0))return;
  pagoScript=pagoScript||new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://topexcursionspuntacana.com/pago-paypal.js';s.async=true;s.onload=ok;s.onerror=no;document.head.append(s)});
  pagoScript.then(()=>window.PagoPaypal&&f.isConnected&&PagoPaypal.mount({form:f,product:e.id,lang:LANG,guests:'personas',read:async()=>{
    const v=Object.fromEntries(new FormData(f)),ref=window.CPRReservas?await CPRReservas.listo:null;
    return{name:v.name,email:v.email,date:v.fecha,hotel:v.hotel,phone:v.telefono,referral_receipt:ref&&ref.receipt||undefined}}}))
    // "No pagas nada ahora" deja de ser cierto cuando aparece el pago.
    .then(on=>{if(on)f.querySelectorAll(':scope > .total, :scope > .note').forEach(n=>{n.style.display='none'})}).catch(()=>{});
}
langMenu();

document.getElementById('fdesc').textContent=S.pie.texto;document.getElementById('fnote').textContent=S.pie.nota;
document.getElementById('fcont').innerHTML='WhatsApp: '+(WA_NUM?`<a href="https://wa.me/${WA_NUM}">+${WA_NUM}</a>`:u('tbc_num'))+'<br>'+u('email')+': '+([S.email,S.email_info].filter(Boolean).map(m=>`<a href="mailto:${esc(m)}">${esc(m)}</a>`).join(' · ')||u('tbc'))+(S.instagram?`<br>Instagram: <a href="https://www.instagram.com/${esc(String(S.instagram).replace(/^@/,''))}/" target="_blank" rel="noopener">@${esc(String(S.instagram).replace(/^@/,''))}</a>`:'');
document.getElementById('fdest').innerHTML=D.filter(d=>E.some(e=>e.d===d.k)).map(d=>`<a href="#destino-${d.k}">${esc(d.n)}</a>`).join('<br>');
document.getElementById('hsearch').addEventListener('submit',ev=>{ev.preventDefault();F={...F,q:document.getElementById('hq').value,dest:[],cat:[]};if(location.hash==='#excursiones')route();else location.hash='excursiones'});
document.addEventListener('submit',ev=>{
  const f=ev.target;
  if(f.id==='finder'){ev.preventDefault();F={...F,q:'',dest:f.fdst.value?[f.fdst.value]:[],cat:f.fcat.value?[f.fcat.value]:[],max:+f.fmax.value};if(location.hash==='#excursiones')route();else location.hash='excursiones';return}
  if(f.dataset.book){ev.preventDefault();if(IS_PREVIEW){const o=f.querySelector('.out');o.textContent=u('preview_blocked');o.classList.add('on');return}if(f.dataset.sending)return;const e=E.find(x=>x.id===f.dataset.book),e0=ES[e.id]||e;const v=Object.fromEntries(new FormData(f));
    const socio=window.CPRReservas?CPRReservas.socio():'';
    // Mensaje de WhatsApp en el idioma del cliente; el registro interno (TOP HUB) siempre en español.
    const msg=u('wa_msg',{t:e.t,d:dn(e.d),f:v.fecha,n:v.personas,h:v.hotel||'-',tot:money(e.p*v.personas)});
    const idioma=(LANGS.find(l=>l.k===LANG)||{}).n||LANG;
    const detalle=`Excursión: ${e0.t} (${esD(e.d)})\nFecha: ${v.fecha}\nPersonas: ${v.personas}\nHotel o recogida: ${v.hotel||'-'}\nWhatsApp del cliente: ${v.telefono||'-'}\nPrecio: ${e.p===0?'Gratis':usd(e.p)} por persona · Total estimado: ${e.p===0?'Gratis':usd(e.p*v.personas)}`+(LANG!=='es'?`\nIdioma del cliente: ${idioma}`:'')+(socio?`\nCódigo del socio: ${socio}`:'');
    const o=f.querySelector('.out'),b=f.querySelector('button[type=submit]'),bt=b.textContent;f.dataset.sending='1';b.disabled=true;b.textContent=u('sending');
    if(f.dataset.lastMessage!==detalle){f.dataset.reference=window.CPRReservas?CPRReservas.uuid():'';f.dataset.lastMessage=detalle}
    const fin=r=>{f.dataset.sending='';b.disabled=false;b.textContent=bt;const ref=r&&r.ok&&r.reference?' #'+String(r.reference).slice(0,8):'';
      if(waOpen(msg+(ref?`\n${u('request')}${ref}`:'')+(socio?`\n${u('partner_code')}: ${socio}`:'')))return;
      o.textContent=r&&r.ok?u('ok',{ref,email:v.email}):u('err');o.classList.add('on')};
    if(!window.CPRReservas){fin(null);return}
    CPRReservas.enviar({id:f.dataset.reference,name:v.name,email:v.email,website:v.website,message:detalle,channel:WA_NUM?'whatsapp':'form'}).then(fin,()=>fin(null))}
});
document.addEventListener('input',ev=>{
  const t=ev.target;
  if(t.id==='fq'){F.q=t.value;results()}
  else if(t.id==='fr'){F.max=+t.value;document.getElementById('mx').textContent=F.max>=200?u('nolimit_l'):'US$'+F.max;results()}
  else if(t.name==='personas'){const f=t.form,e=E.find(x=>x.id===f.dataset.book);document.getElementById('tot').textContent=money(e.p*Math.max(1,+t.value||1))}
});
document.addEventListener('change',ev=>{
  const t=ev.target;
  if(t.dataset.f==='dest'||t.dataset.f==='cat'){const a=F[t.dataset.f];if(t.checked)a.push(t.value);else a.splice(a.indexOf(t.value),1);results()}
  else if(t.dataset.f==='dur'){F.dur=t.value;results()}
  else if(t.id==='sort'){F.sort=t.value;results()}
});
document.addEventListener('click',ev=>{
  const budget=ev.target.closest('[data-budget]');if(budget){ev.preventDefault();F={q:'',dest:[],cat:[],max:Number(budget.dataset.budget),dur:'',sort:'precio'};if(location.hash==='#excursiones')route();else location.hash='excursiones';return}
  const t=ev.target.closest('[data-fav],[data-home],[data-rail],[data-clear],[data-ftoggle]');if(!t)return;
  if(t.dataset.fav){ev.preventDefault();const i=fav.indexOf(t.dataset.fav);if(i<0)fav.push(t.dataset.fav);else fav.splice(i,1);saveFav();
    const on=fav.includes(t.dataset.fav);document.querySelectorAll(`[data-fav="${t.dataset.fav}"]`).forEach(b=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(!b.classList.contains('heart'))b.textContent=on?u('saved'):u('save')})}
  else if(t.dataset.home!==undefined){ev.preventDefault();history.pushState(null,'',location.pathname+location.search);route()}
  else if(t.dataset.rail){const r=document.getElementById(t.dataset.rail);r.scrollBy({left:r.clientWidth*.8*+t.dataset.dir,behavior:'smooth'})}
  else if(t.dataset.clear!==undefined){F={q:'',dest:[],cat:[],max:200,dur:'',sort:'precio'};const h=location.hash;if(h==='#excursiones')route();else location.hash='excursiones'}
  else if(t.dataset.ftoggle!==undefined){document.getElementById('filters').classList.toggle('open')}
});
document.getElementById('wa').addEventListener('click',()=>{if(waOpen(u('wa_hello')))return;const o=document.createElement('div');o.className='out on';o.style.cssText='position:fixed;right:18px;bottom:88px;z-index:41;max-width:280px;box-shadow:0 8px 24px rgba(0,0,0,.2)';o.textContent=u(IS_PREVIEW?'preview_blocked':'wa_soon');document.body.append(o);setTimeout(()=>o.remove(),4000)});
saveFav();
window.addEventListener('hashchange',route);
route();
}

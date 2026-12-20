/* Motor del blog: lista de entradas (index.html) y página de cada entrada (articulo.html).
   Lee las entradas de posts.js y la configuración del sitio de window.BLOG_CONFIG. */
(function(){
"use strict";
var C=window.BLOG_CONFIG||{}, P=(window.BLOG_POSTS||[]).slice();
var app=document.getElementById("blog-app"); if(!app)return;
var Q=new URLSearchParams(location.search);
var langs=C.langs||["es"];
var lang=(Q.get("lang")||C.lang||langs[0]).slice(0,2); if(langs.indexOf(lang)<0)lang=langs[0];
document.documentElement.lang=lang;

var T={
 es:{blog:"Blog",all:"Todas",search:"Buscar en el blog",read:"Leer artículo",min:"min de lectura",by:"Por",none:"No hay entradas con esa búsqueda.",feat:"Destacado",
     back:"Volver al blog",share:"Compartir",copy:"Copiar enlace",copied:"Enlace copiado",related:"Sigue leyendo",author:"Juansito",authorBio:"Viajero y narrador de Caribe Promo RD. Cada semana cuenta en primera persona una excursión de República Dominicana, con consejos prácticos para disfrutarla.",
     notfound:"No encontramos esta entrada.",cats:{islas:"Islas y playas",aventura:"Aventura",naturaleza:"Naturaleza",cultura:"Cultura e historia",noticias:"Noticias",consejos:"Consejos de viaje"}},
 en:{blog:"Blog",all:"All",search:"Search the blog",read:"Read article",min:"min read",by:"By",none:"No posts match your search.",feat:"Featured",
     back:"Back to the blog",share:"Share",copy:"Copy link",copied:"Link copied",related:"Keep reading",author:"Juansito",authorBio:"Traveler and storyteller at Caribe Promo RD. Every week he shares a first-hand Dominican Republic excursion, with practical tips to enjoy it.",
     notfound:"We couldn't find this post.",cats:{islas:"Islands & beaches",aventura:"Adventure",naturaleza:"Nature",cultura:"Culture & history",noticias:"News",consejos:"Travel tips"}}
};
var L=T[lang]||T.es; if(C.text&&C.text[lang]){for(var k in C.text[lang])L[k]=C.text[lang][k]}

function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function tx(p){return p[lang]||p.es||p.en||{t:"",r:"",x:""}}
function fdate(d){try{return new Date(d+"T12:00:00").toLocaleDateString(lang==="en"?"en-US":"es-DO",{day:"numeric",month:"long",year:"numeric"})}catch(e){return d}}
function inline(s){return esc(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>").replace(/\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>')}
function md(src){var out=[],list=null;String(src||"").split(/\n/).forEach(function(line){var l=line.trim();
  if(/^- /.test(l)){if(!list){list=[];}list.push("<li>"+inline(l.slice(2))+"</li>");return}
  if(list){out.push("<ul>"+list.join("")+"</ul>");list=null}
  if(!l)return; if(/^## /.test(l))out.push("<h2>"+inline(l.slice(3))+"</h2>"); else if(/^### /.test(l))out.push("<h3>"+inline(l.slice(4))+"</h3>"); else out.push("<p>"+inline(l)+"</p>")});
  if(list)out.push("<ul>"+list.join("")+"</ul>");return out.join("")}
var ICON={islas:'<path d="M3 18c2.5 0 2.5-1.5 5-1.5S10.5 18 13 18s2.5-1.5 5-1.5 2.5 1.5 3 1.5"/><path d="M12 15V6"/><path d="M12 6c-2-2-5-2-7 0 2 0 4 .5 5 2"/><path d="M12 6c2-2 5-2 7 0-2 0-4 .5-5 2"/>',
 aventura:'<path d="M3 20l6-10 4 6 3-4 5 8z"/><circle cx="17" cy="6" r="2"/>',naturaleza:'<path d="M12 21V11"/><path d="M12 11C7 11 5 7 5 3c4 0 7 2 7 8z"/><path d="M12 14c4 0 7-3 7-7-3 0-7 2-7 7z"/>',
 cultura:'<path d="M3 21h18M5 21V10M19 21V10M9 21v-7h6v7"/><path d="M2 10l10-6 10 6z"/>',noticias:'<path d="M4 5h13v14H5a1 1 0 0 1-1-1z"/><path d="M17 9h3v9a1 1 0 0 1-2 0"/><path d="M7 9h7M7 13h7"/>',consejos:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>'};
function icon(c){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(ICON[c]||ICON.noticias)+"</svg>"}
function cover(p,cls){var x=tx(p);return p.img?'<img class="'+(cls||"")+'" src="'+esc(p.img)+'" alt="'+esc(x.t)+'" loading="lazy">':'<div class="b-ph '+(cls||"")+' cat-'+esc(p.cat)+'">'+icon(p.cat)+"</div>"}
function url(p){return (C.articleUrl||"articulo.html")+"?p="+encodeURIComponent(p.slug)+(lang!==langs[0]?"&lang="+lang:"")}
function home(){return (C.blogUrl||"./")+(lang!==langs[0]?"?lang="+lang:"")}
function meta(p){return '<span>'+esc(fdate(p.fecha))+'</span><span aria-hidden="true">·</span><span>'+(p.min||5)+" "+esc(L.min)+"</span>"}
function chip(c){return '<span class="b-cat">'+esc(L.cats[c]||c)+"</span>"}
P.sort(function(a,b){return String(b.fecha).localeCompare(a.fecha)});
P=P.filter(function(p){return p[lang]||p.es});

/* ----- cambio de idioma ----- */
document.querySelectorAll("[data-blog-lang]").forEach(function(a){var lg=a.getAttribute("data-blog-lang");var u=new URLSearchParams(location.search);if(lg===langs[0])u.delete("lang");else u.set("lang",lg);a.href="?"+u.toString();if(lg===lang)a.setAttribute("aria-current","true")});
document.querySelectorAll("[data-t]").forEach(function(e){var v=(C.text&&C.text[lang]&&C.text[lang][e.getAttribute("data-t")]);if(v)e.textContent=v});

if(app.getAttribute("data-view")==="post")renderPost();else renderList();

/* ================= LISTA ================= */
function renderList(){
  var cat=Q.get("cat")||"",q="";
  var cats=[];P.forEach(function(p){if(cats.indexOf(p.cat)<0)cats.push(p.cat)});
  var H=C.hero&&C.hero[lang]||{};
  app.innerHTML='<section class="b-hero"><div class="b-wrap"><p class="b-eye">'+esc(H.eye||L.blog)+'</p><h1>'+esc(H.title||L.blog)+'</h1><p class="b-lead">'+esc(H.lead||"")+'</p>'+
   '<label class="b-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="bq" placeholder="'+esc(L.search)+'" aria-label="'+esc(L.search)+'"></label></div></section>'+
   '<div class="b-wrap b-body"><nav class="b-chips" id="bchips" aria-label="Categorías"></nav><div id="bfeat"></div><div class="b-grid" id="bgrid"></div><p class="b-none" id="bnone" hidden>'+esc(L.none)+"</p></div>"+ctaBand();
  function chips(){document.getElementById("bchips").innerHTML=['<button data-c="" aria-pressed="'+(!cat)+'">'+esc(L.all)+"</button>"].concat(cats.map(function(c){return '<button data-c="'+esc(c)+'" aria-pressed="'+(cat===c)+'">'+esc(L.cats[c]||c)+"</button>"})).join("");
    document.querySelectorAll("#bchips button").forEach(function(b){b.onclick=function(){cat=b.getAttribute("data-c");var u=new URLSearchParams(location.search);if(cat)u.set("cat",cat);else u.delete("cat");history.replaceState(null,"","?"+u.toString());draw()}})}
  function draw(){chips();
    var list=P.filter(function(p){var x=tx(p);return(!cat||p.cat===cat)&&(!q||(x.t+" "+x.r+" "+x.x).toLowerCase().indexOf(q)>=0)});
    var f=(!cat&&!q)?(list.filter(function(p){return p.destacado})[0]||list[0]):null;
    document.getElementById("bfeat").innerHTML=f?'<a class="b-feat" href="'+url(f)+'"><div class="b-feat-img">'+cover(f)+'</div><div class="b-feat-tx"><div class="b-row"><span class="b-badge">'+esc(L.feat)+"</span>"+chip(f.cat)+'</div><h2>'+esc(tx(f).t)+'</h2><p>'+esc(tx(f).r)+'</p><div class="b-meta">'+meta(f)+'</div><span class="b-more">'+esc(L.read)+' <span aria-hidden="true">→</span></span></div></a>':"";
    var rest=list.filter(function(p){return p!==f});
    document.getElementById("bgrid").innerHTML=rest.map(card).join("");
    document.getElementById("bnone").hidden=!!list.length;
  }
  document.getElementById("bq").oninput=function(e){q=e.target.value.trim().toLowerCase();draw()};
  draw();
}
function card(p){var x=tx(p);return '<a class="b-card" href="'+url(p)+'"><div class="b-card-img">'+cover(p)+chip(p.cat)+'</div><div class="b-card-tx"><div class="b-meta">'+meta(p)+'</div><h3>'+esc(x.t)+'</h3><p>'+esc(x.r)+'</p><span class="b-more">'+esc(L.read)+' <span aria-hidden="true">→</span></span></div></a>'}
function ctaBand(){var c=C.cta&&C.cta[lang];if(!c)return"";return '<section class="b-cta"><div class="b-wrap"><div><h2>'+esc(c.title)+'</h2><p>'+esc(c.text)+'</p></div><a class="b-btn" href="'+esc(c.url)+'"'+(/^https?:/.test(c.url)?' target="_blank" rel="noopener"':"")+">"+esc(c.button)+' <span aria-hidden="true">→</span></a></div></section>'}

/* ================= ENTRADA ================= */
function renderPost(){
  var slug=Q.get("p"),p=P.filter(function(x){return x.slug===slug})[0];
  if(!p){app.innerHTML='<div class="b-wrap b-404"><h1>'+esc(L.notfound)+'</h1><a class="b-btn" href="'+home()+'">← '+esc(L.back)+"</a></div>";return}
  var x=tx(p),here=location.href;
  document.title=x.t+" | "+(C.name||"Blog");
  setMeta("description",x.r);setMeta("og:title",x.t,1);setMeta("og:description",x.r,1);setMeta("og:type","article",1);if(p.img)setMeta("og:image",new URL(p.img,location.href).href,1);
  var ld=document.createElement("script");ld.type="application/ld+json";ld.textContent=JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting",headline:x.t,description:x.r,datePublished:p.fecha,inLanguage:lang,author:{"@type":"Person",name:L.author},publisher:{"@type":"Organization",name:C.name||""},image:p.img?new URL(p.img,location.href).href:undefined});document.head.appendChild(ld);
  var rel=P.filter(function(o){return o!==p&&o.cat===p.cat}).concat(P.filter(function(o){return o!==p&&o.cat!==p.cat})).slice(0,3);
  var other=langs.filter(function(l){return l!==lang&&p[l]});
  var c=C.cta&&C.cta[lang];
  app.innerHTML='<article class="b-post"><header class="b-post-h"><div class="b-wrap b-narrow"><nav class="b-crumb"><a href="'+home()+'">'+esc(L.blog)+'</a><span aria-hidden="true">/</span><a href="'+home()+(home().indexOf("?")>=0?"&":"?")+"cat="+esc(p.cat)+'">'+esc(L.cats[p.cat]||p.cat)+'</a></nav><h1>'+esc(x.t)+'</h1><p class="b-lead">'+esc(x.r)+'</p><div class="b-byline"><span class="b-av">J</span><span><strong>'+esc(L.by)+" "+esc(L.author)+'</strong><span class="b-meta">'+meta(p)+"</span></span>"+(other.length?'<span class="b-langs">'+other.map(function(l){return '<a href="?p='+encodeURIComponent(p.slug)+(l!==langs[0]?"&lang="+l:"")+'">'+l.toUpperCase()+"</a>"}).join("")+"</span>":"")+'</div></div></header>'+
   '<div class="b-wrap b-hero-img">'+cover(p,"b-big")+'</div>'+
   '<div class="b-wrap b-post-grid"><aside class="b-share" aria-label="'+esc(L.share)+'"><span>'+esc(L.share)+'</span><a href="https://wa.me/?text='+encodeURIComponent(x.t+" "+here)+'" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/></svg></a><a href="https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(here)+'" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z"/></svg></a><button type="button" id="bcopy" aria-label="'+esc(L.copy)+'"><svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/></svg></button></aside>'+
   '<div class="b-prose">'+md(x.x)+
   '<div class="b-author"><span class="b-av b-av-lg">J</span><div><strong>'+esc(L.author)+'</strong><p>'+esc(L.authorBio)+"</p></div></div>"+
   (c?'<div class="b-cta-box"><div><strong>'+esc(c.title)+'</strong><p>'+esc(c.text)+'</p></div><a class="b-btn" href="'+esc(c.url)+'"'+(/^https?:/.test(c.url)?' target="_blank" rel="noopener"':"")+">"+esc(c.button)+' <span aria-hidden="true">→</span></a></div>':"")+
   '</div></div></article>'+
   (rel.length?'<section class="b-related"><div class="b-wrap"><h2>'+esc(L.related)+'</h2><div class="b-grid">'+rel.map(card).join("")+'</div><p class="b-backrow"><a class="b-link" href="'+home()+'">← '+esc(L.back)+"</a></p></div></section>":"");
  var cb=document.getElementById("bcopy");cb.onclick=function(){try{navigator.clipboard.writeText(here);cb.classList.add("ok");cb.setAttribute("aria-label",L.copied);setTimeout(function(){cb.classList.remove("ok")},1600)}catch(e){}};
  window.scrollTo(0,0);
}
function setMeta(n,v,og){var s=og?'meta[property="'+n+'"]':'meta[name="'+n+'"]',m=document.head.querySelector(s);if(!m){m=document.createElement("meta");m.setAttribute(og?"property":"name",n);document.head.appendChild(m)}m.setAttribute("content",v)}
})();

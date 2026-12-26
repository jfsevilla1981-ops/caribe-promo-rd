/* Blog: buscador, categorías, copiar enlace y selector de idioma. El contenido ya viene en el HTML
   (lo genera herramientas/generar-idiomas.mjs a partir de posts.js y traducciones.js). */
(function(){
"use strict";
var app=document.getElementById("blog-app");if(!app)return;
var Q=new URLSearchParams(location.search),lang=app.getAttribute("data-lang");
function $(id){return document.getElementById(id)}

/* direcciones antiguas: /blog/?p=entrada y /blog/?lang=en */
if(app.getAttribute("data-view")==="list"&&(Q.get("p")||Q.get("lang"))){location.replace("/blog/articulo.html"+location.search);return}

document.addEventListener("click",function(e){
  var a=e.target.closest("[data-blog-lang]");if(a){try{localStorage.setItem("cpr-lang",a.getAttribute("data-blog-lang"))}catch(x){}}
  var m=document.querySelector(".cp-lang");if(m&&m.open&&!e.target.closest(".cp-lang"))m.open=false;
});

var cb=$("bcopy");
if(cb)cb.onclick=function(){var t=cb.getAttribute("aria-label");navigator.clipboard&&navigator.clipboard.writeText(location.origin+location.pathname).then(function(){
  cb.classList.add("ok");cb.setAttribute("aria-label",cb.getAttribute("data-ok"));setTimeout(function(){cb.classList.remove("ok");cb.setAttribute("aria-label",t)},1600)},function(){})};

var grid=$("bgrid");if(!grid)return;
var cards=[].slice.call(grid.children),chips=[].slice.call($("bchips").children),feat=$("bfeat"),q="",cat=Q.get("cat")||"",body=null;
if(!chips.some(function(b){return b.getAttribute("data-c")===cat}))cat="";
function draw(){
  var n=0,filtering=!!(q||cat);
  chips.forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-c")===cat)});
  cards.forEach(function(c){
    var text=(c.textContent+" "+(body&&body[c.getAttribute("data-slug")]||"")).toLowerCase();
    var ok=(!cat||c.getAttribute("data-cat")===cat)&&(!q||text.indexOf(q)>=0);if(ok)n++;
    c.hidden=!ok||(!filtering&&c.hasAttribute("data-feat"))});
  feat.hidden=filtering;$("bnone").hidden=n>0;
}
chips.forEach(function(b){b.onclick=function(){cat=b.getAttribute("data-c");history.replaceState(null,"",location.pathname+(cat?"?cat="+encodeURIComponent(cat):""));draw()}});
/* El texto completo de los artículos solo se descarga si alguien usa el buscador. */
function load(src,next){var s=document.createElement("script");s.src=src;s.onload=next;document.head.appendChild(s)}
var asked=false;
$("bq").addEventListener("input",function(e){
  q=e.target.value.trim().toLowerCase();draw();
  if(asked)return;asked=true;
  load("/blog/posts.js",function(){load("/blog/traducciones.js",function(){body={};
    window.BLOG_POSTS.forEach(function(p){var x=p[lang]||(window.BLOG_TR[p.slug]||{})[lang];if(x)body[p.slug]=x.x});draw()})});
});
draw();
})();

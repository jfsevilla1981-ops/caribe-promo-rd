// Genera todas las páginas estáticas: portada y blog en cada idioma, 404.html, sitemap.xml y llms.txt.
// Uso (desde la raíz del repositorio): node herramientas/generar-idiomas.mjs
// Hay que ejecutarlo después de cambiar blog/posts.js, blog/traducciones.js, i18n.js o las plantillas (paginas.mjs).
// Los cambios de data.js hechos desde /admin/ no lo necesitan: el panel regenera las portadas al publicar.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {generar} from './paginas.mjs';
const ctx={window:{}};vm.createContext(ctx);
for(const f of ['i18n.js','data.js','blog/posts.js','blog/traducciones.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const w=ctx.window;
const files=generar({CPR:w.CPR,LANGS:w.CPR_IDIOMAS,UI:w.CPR_UI,POSTS:w.BLOG_POSTS,TR:w.BLOG_TR});
for(const [f,c] of Object.entries(files)){fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,c)}
console.log(Object.keys(files).length+' archivos generados');
for(const p of w.BLOG_POSTS)for(const l of w.CPR_IDIOMAS)if(!p[l.k]&&!(w.BLOG_TR[p.slug]||{})[l.k])console.warn(`Aviso: "${p.slug}" no está traducido a ${l.n}; no se publica en ese idioma.`);

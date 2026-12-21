#!/usr/bin/env node
/* Genera los feeds RSS 2.0, Atom 1.0 y JSON Feed 1.1 del blog a partir de blog/posts.js.
   Uso: node generar-feeds.mjs <ruta/a/blog> <https://dominio> "<Nombre del sitio>" [idiomas=es,en]
   Crea en la carpeta del blog, por cada idioma:
     es: rss.xml, atom.xml, feed.json
     en: rss-en.xml, atom-en.xml, feed-en.json
   y añade a blog/index.html y blog/articulo.html las etiquetas <link rel="alternate"> para que
   lectores y directorios encuentren los feeds solos. Volver a ejecutarlo es seguro. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const [blogDir, originArg, siteName, langsArg = "es,en"] = process.argv.slice(2);
if (!blogDir || !originArg || !siteName) {
  console.error('Uso: node generar-feeds.mjs <carpeta blog> <https://dominio> "<Nombre>" [es,en]');
  process.exit(1);
}
const ORIGIN = originArg.replace(/\/+$/, "");
const BLOG = ORIGIN + "/blog/";
const LANGS = langsArg.split(",").map(s => s.trim()).filter(Boolean);
const AUTHOR = "Juansito";
const MAX = 50;

/* ---- leer posts.js tal cual lo usa el navegador ---- */
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(blogDir, "posts.js"), "utf8"), ctx);
const posts = (ctx.window.BLOG_POSTS || []).slice()
  .sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
if (!posts.length) { console.error("posts.js no tiene entradas"); process.exit(1); }

/* ---- utilidades ---- */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));
const inline = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  .replace(/\*(.+?)\*/g, "<em>$1</em>")
  .replace(/\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>');
function md(src) { // mismo formato que blog.js
  const out = []; let list = null;
  String(src || "").split(/\n/).forEach(line => {
    const l = line.trim();
    if (/^- /.test(l)) { (list ||= []).push("<li>" + inline(l.slice(2)) + "</li>"); return; }
    if (list) { out.push("<ul>" + list.join("") + "</ul>"); list = null; }
    if (!l) return;
    if (/^## /.test(l)) out.push("<h2>" + inline(l.slice(3)) + "</h2>");
    else if (/^### /.test(l)) out.push("<h3>" + inline(l.slice(4)) + "</h3>");
    else out.push("<p>" + inline(l) + "</p>");
  });
  if (list) out.push("<ul>" + list.join("") + "</ul>");
  return out.join("");
}
const abs = u => !u ? "" : /^https?:\/\//.test(u) ? u : u.startsWith("/") ? ORIGIN + u : BLOG + u.replace(/^\.\//, "");
const iso = d => new Date(d + "T12:00:00-04:00").toISOString();
const rfc822 = d => new Date(d + "T12:00:00-04:00").toUTCString();
const imgType = u => /\.png$/i.test(u) ? "image/png" : /\.jpe?g$/i.test(u) ? "image/jpeg" : /\.gif$/i.test(u) ? "image/gif" : "image/webp";
const names = l => l === LANGS[0]
  ? { rss: "rss.xml", atom: "atom.xml", json: "feed.json" }
  : { rss: `rss-${l}.xml`, atom: `atom-${l}.xml`, json: `feed-${l}.json` };
const linkFor = (p, l) => BLOG + "articulo.html?p=" + encodeURIComponent(p.slug) + (l !== LANGS[0] ? "&lang=" + l : "");
const homeFor = l => BLOG + (l !== LANGS[0] ? "?lang=" + l : "");
const DESC = { es: `Blog de ${siteName}: excursiones, destinos y consejos de viaje en República Dominicana.`,
               en: `${siteName} blog: excursions, destinations and travel tips in the Dominican Republic.` };

const written = [];
for (const lang of LANGS) {
  const items = posts.filter(p => p[lang]).slice(0, MAX);
  if (!items.length) continue;
  const n = names(lang);
  const updated = iso(items[0].fecha);
  const entries = items.map(p => {
    const x = p[lang], img = abs(p.img);
    const html = (img ? `<p><img src="${esc(img)}" alt="${esc(x.t)}"></p>` : "") + md(x.x);
    return { p, x, img, html, link: linkFor(p, lang), id: `${ORIGIN}/blog/${p.slug}${lang !== LANGS[0] ? "#" + lang : ""}` };
  });

  /* RSS 2.0 */
  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${esc(siteName)} · Blog</title>
<link>${esc(homeFor(lang))}</link>
<atom:link href="${esc(BLOG + n.rss)}" rel="self" type="application/rss+xml"/>
<description>${esc(DESC[lang] || DESC.es)}</description>
<language>${lang}</language>
<lastBuildDate>${rfc822(items[0].fecha)}</lastBuildDate>
<generator>generar-feeds.mjs</generator>
${entries.map(e => `<item>
<title>${esc(e.x.t)}</title>
<link>${esc(e.link)}</link>
<guid isPermaLink="false">${esc(e.id)}</guid>
<pubDate>${rfc822(e.p.fecha)}</pubDate>
<dc:creator>${AUTHOR}</dc:creator>
<category>${esc(e.p.cat)}</category>
<description>${esc(e.x.r)}</description>
<content:encoded><![CDATA[${e.html.replace(/]]>/g, "]]]]><![CDATA[>")}]]></content:encoded>
${e.img ? `<enclosure url="${esc(e.img)}" length="0" type="${imgType(e.img)}"/>` : ""}
</item>`).join("\n")}
</channel>
</rss>
`;

  /* Atom 1.0 */
  const atom = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${lang}">
<title>${esc(siteName)} · Blog</title>
<subtitle>${esc(DESC[lang] || DESC.es)}</subtitle>
<id>${esc(BLOG + n.atom)}</id>
<link rel="self" type="application/atom+xml" href="${esc(BLOG + n.atom)}"/>
<link rel="alternate" type="text/html" href="${esc(homeFor(lang))}"/>
<updated>${updated}</updated>
<author><name>${AUTHOR}</name></author>
${entries.map(e => `<entry>
<title>${esc(e.x.t)}</title>
<link rel="alternate" type="text/html" href="${esc(e.link)}"/>
<id>${esc(e.id)}</id>
<published>${iso(e.p.fecha)}</published>
<updated>${iso(e.p.fecha)}</updated>
<category term="${esc(e.p.cat)}"/>
<summary>${esc(e.x.r)}</summary>
<content type="html">${esc(e.html)}</content>
</entry>`).join("\n")}
</feed>
`;

  /* JSON Feed 1.1 */
  const json = JSON.stringify({
    version: "https://jsonfeed.org/version/1.1",
    title: `${siteName} · Blog`,
    home_page_url: homeFor(lang),
    feed_url: BLOG + n.json,
    description: DESC[lang] || DESC.es,
    language: lang,
    authors: [{ name: AUTHOR }],
    items: entries.map(e => ({
      id: e.id, url: e.link, title: e.x.t, summary: e.x.r, content_html: e.html,
      ...(e.img ? { image: e.img } : {}),
      date_published: iso(e.p.fecha), tags: [e.p.cat],
      authors: [{ name: AUTHOR }], language: lang,
    })),
  }, null, 2) + "\n";

  fs.writeFileSync(path.join(blogDir, n.rss), rss);
  fs.writeFileSync(path.join(blogDir, n.atom), atom);
  fs.writeFileSync(path.join(blogDir, n.json), json);
  written.push({ lang, n, count: items.length });
}

/* ---- etiquetas de autodescubrimiento en index.html y articulo.html ---- */
const START = "<!-- feeds:inicio -->", END = "<!-- feeds:fin -->";
const tags = written.flatMap(({ lang, n }) => [
  `<link rel="alternate" type="application/rss+xml" title="${esc(siteName)} (RSS${lang !== LANGS[0] ? " " + lang : ""})" href="/blog/${n.rss}">`,
  `<link rel="alternate" type="application/atom+xml" title="${esc(siteName)} (Atom${lang !== LANGS[0] ? " " + lang : ""})" href="/blog/${n.atom}">`,
  `<link rel="alternate" type="application/feed+json" title="${esc(siteName)} (JSON Feed${lang !== LANGS[0] ? " " + lang : ""})" href="/blog/${n.json}">`,
]).join("\n");
for (const f of ["index.html", "articulo.html"]) {
  const fp = path.join(blogDir, f);
  if (!fs.existsSync(fp)) continue;
  let h = fs.readFileSync(fp, "utf8");
  const block = `${START}\n${tags}\n${END}`;
  h = h.includes(START)
    ? h.replace(new RegExp(START + "[\\s\\S]*?" + END), block)
    : h.replace("</head>", block + "\n</head>");
  fs.writeFileSync(fp, h);
}
for (const w of written) console.log(`${w.lang}: ${w.count} entradas → ${w.n.rss}, ${w.n.atom}, ${w.n.json}`);

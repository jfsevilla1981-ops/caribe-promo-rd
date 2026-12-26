# Caribe Promo RD: sitio estático con panel de administración

Sitio 100 % estático (HTML, JS y fotos) publicado con GitHub Pages en caribepromord.com.

- **Panel de administración:** `caribepromord.com/admin/`. Desde ahí se editan excursiones, precios, fotos, destinos, categorías, textos, contacto (WhatsApp y correo), preguntas frecuentes, créditos de fotos y el título/descripción para Google. Cada "Publicar" es un commit en `main`; GitHub Pages lo publica en 1 o 2 minutos.
- **Acceso al panel:** token de GitHub de grano fino con acceso solo a este repositorio y permiso *Contents: Read and write* (instrucciones en la pantalla de entrada). El token se guarda solo en el navegador.
- **Contenido:** `data.js` (`window.CPR`). Lo escribe el panel; no hace falta tocarlo a mano.
- **Fotos:** `img/*.webp`. El panel convierte las fotos subidas a WebP de 1600 px como máximo.
- **Vista previa:** `index.html?borrador=1` muestra el borrador guardado en el navegador del panel.
- **Idiomas:** español en `/` y traducciones en `/en/`, `/fr/`, `/pl/`, `/ru/` y `/pt/`. Todas las portadas cargan los mismos `style.css`, `app.js`, `data.js`, `i18n.js`, `reservas.js` y `hub.js`. Las traducciones del contenido están en `data.js` (`traducciones.<idioma>`) y se editan en el panel, sección *Traducciones*; lo que no está traducido se muestra en español. Los textos fijos de la interfaz (botones, filtros, formulario) están en `i18n.js`. Al cambiar de idioma se conservan `?ref=` de los socios QR y la sección abierta; el idioma elegido se recuerda en el navegador.
- **Blog:** un artículo por dirección e idioma: `/blog/<slug>/`, `/en/blog/<slug>/`, etc. Español e inglés están en `blog/posts.js`; francés, polaco, ruso y portugués en `blog/traducciones.js`. Las direcciones antiguas (`articulo.html?p=`) redirigen a las nuevas.
- **Páginas generadas:** las portadas, el blog, `404.html`, `sitemap.xml` y `llms.txt` salen de las plantillas de `herramientas/paginas.mjs`; no se editan a mano. Llevan el contenido completo en el HTML para que Google y los asistentes de inteligencia artificial lo lean sin ejecutar JavaScript. Tras cambiar el blog, `i18n.js` o las plantillas:
  `node herramientas/generar-idiomas.mjs && node scripts/generar-feeds.mjs blog https://caribepromord.com "Caribe Promo RD" es,en`
  Al publicar desde el panel, las portadas y `llms.txt` se regeneran solas.
- Créditos de fotos: página `#creditos` y `FUENTES.md`.

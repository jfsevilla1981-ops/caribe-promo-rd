# Caribe Promo RD: sitio estático con panel de administración

Sitio 100 % estático (HTML, JS y fotos) publicado con GitHub Pages en caribepromord.com.

- **Panel de administración:** `caribepromord.com/admin/`. Desde ahí se editan excursiones, precios, fotos, destinos, categorías, textos, contacto (WhatsApp y correo), preguntas frecuentes, créditos de fotos y el título/descripción para Google. Cada "Publicar" es un commit en `main`; GitHub Pages lo publica en 1 o 2 minutos.
- **Acceso al panel:** token de GitHub de grano fino con acceso solo a este repositorio y permiso *Contents: Read and write* (instrucciones en la pantalla de entrada). El token se guarda solo en el navegador.
- **Contenido:** `data.js` (`window.CPR`). Lo escribe el panel; no hace falta tocarlo a mano.
- **Fotos:** `img/*.webp`. El panel convierte las fotos subidas a WebP de 1600 px como máximo.
- **Vista previa:** `index.html?borrador=1` muestra el borrador guardado en el navegador del panel.
- **Idiomas:** español en `/` y traducciones en `/en/`, `/fr/`, `/pl/` y `/ru/`. Todas las páginas cargan los mismos `style.css`, `app.js`, `data.js`, `i18n.js`, `reservas.js` y `hub.js`. Las traducciones del contenido están en `data.js` (`traducciones.<idioma>`) y se editan en el panel, sección *Traducciones*; lo que no está traducido se muestra en español. Los textos fijos de la interfaz (botones, filtros, formulario) están en `i18n.js`. Al cambiar de idioma se conservan `?ref=` de los socios QR y la sección abierta; el idioma elegido se recuerda en el navegador.
- `index.html`, `404.html` y `<idioma>/index.html` se generan con `node herramientas/generar-idiomas.mjs` (solo hace falta si cambia la estructura del HTML; el panel actualiza el título y la descripción de cada idioma al publicar).
- Créditos de fotos: página `#creditos` y `FUENTES.md`.

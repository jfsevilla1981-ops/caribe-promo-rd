# Caribe Promo RD: sitio estático con panel de administración

Sitio 100 % estático (HTML, JS y fotos) publicado con GitHub Pages en caribepromord.com.

- **Panel de administración:** `caribepromord.com/admin/`. Desde ahí se editan excursiones, precios, fotos, destinos, categorías, textos, contacto (WhatsApp y correo), preguntas frecuentes, créditos de fotos y el título/descripción para Google. Cada "Publicar" es un commit en `main`; GitHub Pages lo publica en 1 o 2 minutos.
- **Acceso al panel:** token de GitHub de grano fino con acceso solo a este repositorio y permiso *Contents: Read and write* (instrucciones en la pantalla de entrada). El token se guarda solo en el navegador.
- **Contenido:** `data.js` (`window.CPR`). Lo escribe el panel; no hace falta tocarlo a mano.
- **Fotos:** `img/*.webp`. El panel convierte las fotos subidas a WebP de 1600 px como máximo.
- **Vista previa:** `index.html?borrador=1` muestra el borrador guardado en el navegador del panel.
- `404.html` es una copia de `index.html` (el panel actualiza ambos).
- Créditos de fotos: página `#creditos` y `FUENTES.md`.

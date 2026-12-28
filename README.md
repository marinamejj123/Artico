# Artico

Sitio web de ARTICO S.R.L. (React + Tailwind).

- `npm install` y luego `npm start` para verlo en tu computadora.
- `npm run build` genera la carpeta `build`, lista para publicar en GitHub Pages (rama `gh-pages`).

## Qué editar

- Teléfonos, WhatsApp, correo y redes: `src/data/empresa.js`
- Productos: `src/data/productos.js`

## Medir visitas

1. Crea una propiedad en https://analytics.google.com y copia su ID de medición (empieza con `G-`).
2. En la raíz del proyecto crea un archivo `.env.production` con esta línea:
   `REACT_APP_GA_ID=G-XXXXXXXXXX`
3. Vuelve a compilar y publicar.

Sin ese ID, el sitio funciona igual pero no mide nada ni muestra el aviso de cookies.
Eventos registrados: `clic_whatsapp`, `clic_telefono`, `clic_correo`, `solicitud_cotizacion`.

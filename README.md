# Unbranded Media & Marketing — sitio web

Next.js 16 (App Router) con exportación estática (`out/`), lista para Cloudflare Pages.
Todo el contenido, colores, fuentes, WhatsApp y SEO viven en `content/site.json`.

## Comandos

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera /out (HTML estático)
```

Cloudflare Pages: build command `npm run build`, output directory `out`.

## Qué editar en `content/site.json`

- `site.url`: dominio final (canónicas, sitemap, OG y JSON-LD salen de aquí).
- `site.googleAnalyticsId`: ID GA4 (vacío = sin analytics).
- `contact`: WhatsApp, email y redes (si se llenan, aparecen en footer y en `sameAs`).
- `services.items`: cada servicio genera su página `/servicios/<slug>/`.
- `projects.items[].image`: reemplazar las composiciones provisionales por fotos reales (WebP).
- `clients.items[].logo`: ruta a logo (si está vacío se muestra el nombre tipográfico).
- `*.bg`: colores (`c1`, `c2` en HEX) y forma (`rhombus`, `square`, `slit`, `triangle`, `bar`)
  que el fondo adopta al entrar a cada sección.

## Imágenes

`python3 scripts/generate_assets.py <carpeta_ttf>` regenera las imágenes provisionales,
`og-image.jpg` y los íconos. Tras publicar, refrescar la vista previa de WhatsApp en
https://developers.facebook.com/tools/debug/ (Scrape Again).

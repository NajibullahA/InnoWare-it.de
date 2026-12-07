# InnoWare-it.de

## Build and localization

`npm run build` builds the Vite application and prerenders the routes listed in
`src/routes.js` in German and English. German keeps the existing URLs; English
uses the `/en/` prefix. The build also generates `dist/sitemap.xml` from the same
route list. When adding a public route, update that list and refresh
`public/sitemap.xml` from the generated sitemap so it also stays correct during
development.

The generated directories contain `index.html` files. The hosting server must
serve directory indexes (or redirect extensionless paths to their trailing-slash
equivalents). The existing GitHub Pages fallback remains available for legacy
client-side routes.
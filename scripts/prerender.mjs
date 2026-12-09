import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { createServer } from 'vite';
import { LETTERCRAFT_PDF_URL } from '../src/lettercraftAssets.js';

try {
  await access(path.join('dist', LETTERCRAFT_PDF_URL.slice(1)));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  console.warn(`Warning: LetterCraft presentation is missing from dist${LETTERCRAFT_PDF_URL}; its download link will not work.`);
}
const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
  logLevel: 'error',
});
try {
  const [{ AppRoutes }, { LanguageProvider }, { translations }, { getSeoData, DEFAULT_IMAGE, SITE_URL }, { publicRoutes, localizedPath }] = await Promise.all([
    server.ssrLoadModule('/src/App.jsx'),
    server.ssrLoadModule('/src/contexts/LanguageContext.jsx'),
    server.ssrLoadModule('/src/i18n/translations.js'),
    server.ssrLoadModule('/src/seo.js'),
    server.ssrLoadModule('/src/routes.js'),
  ]);
  const template = await readFile('dist/index.html', 'utf8');
  const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
  const resolvePrerenderAssets = html => html.replace(/\/?src\/[^\s"'<>?#)]+/g, asset => {
    const source = asset.replace(/^\//, '');
    const built = manifest[source]?.file;
    if (!built) throw new Error(`Prerendered asset has no production manifest entry: ${asset}`);
    return `/${built}`;
  });
  const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const sitemap = [];
  for (const route of publicRoutes) {
    for (const language of ['de', 'en']) {
      const urlPath = localizedPath(route, language);
      const t = key => key.split('.').reduce((value, part) => value?.[part], translations[language]) || key;
      const seo = getSeoData(route, language, t);
      const app = React.createElement(LanguageProvider, { initialLanguage: language },
        React.createElement(StaticRouter, { location: urlPath, basename: language === 'en' ? '/en' : '/' },
          React.createElement(AppRoutes)));
      const content = resolvePrerenderAssets(renderToString(app));
      const meta = [
        ['name', 'description', seo.description], ['name', 'keywords', seo.keywords],
        ['name', 'robots', 'index, follow'], ['name', 'author', t('seo.organization.name')],
        ['property', 'og:type', 'website'], ['property', 'og:site_name', t('seo.organization.name')],
        ['property', 'og:title', seo.title], ['property', 'og:description', seo.description],
        ['property', 'og:url', seo.url], ['property', 'og:image', DEFAULT_IMAGE],
        ['property', 'og:locale', language === 'de' ? 'de_DE' : 'en_US'],
        ['name', 'twitter:card', 'summary_large_image'], ['name', 'twitter:title', seo.title],
        ['name', 'twitter:description', seo.description], ['name', 'twitter:image', DEFAULT_IMAGE],
      ].map(([kind, name, value]) => `<meta ${kind}="${name}" content="${escape(value)}">`).join('\n');
      const links = Object.entries(seo.alternates).map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${escape(href)}">`).join('\n');
      const schemas = Object.entries(seo.schemas).map(([id, data]) => `<script id="${id}" type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`).join('\n');
      const head = `<title>${escape(seo.title)}</title>\n${meta}\n<link rel="canonical" href="${escape(seo.url)}">\n${links}\n${schemas}`;
      let html = template.replace('<html lang="de">', `<html lang="${language}">`);
      html = html.replace(/<title>[\s\S]*?<\/title>/, '');
      html = html.replace(/<meta\s+(?:name="(?:description|keywords|author|robots|twitter:[^"]+)"|property="og:[^"]+")\s+[^>]*\/?>/g, '');
      html = html.replace(/<link rel="canonical"[^>]*\/?>/, '');
      html = html.replace('</head>', `${head}\n</head>`);
      html = html.replace('<div id="root"></div>', `<div id="root" data-prerender-path="${escape(urlPath)}">${content}</div>`);
      const directory = urlPath === '/' ? 'dist' : path.join('dist', urlPath.slice(1));
      await mkdir(directory, { recursive: true });
      await writeFile(path.join(directory, 'index.html'), html);
      const alternatives = Object.entries(seo.alternates).map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${escape(href)}"/>`).join('\n');
      sitemap.push(`  <url>\n    <loc>${escape(seo.url)}</loc>\n${alternatives}\n  </url>`);
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemap.join('\n')}\n</urlset>\n`;
  await writeFile('dist/sitemap.xml', xml);
  console.log(`Prerendered ${sitemap.length} localized pages for ${SITE_URL}.`);
} finally {
  await server.close();
}

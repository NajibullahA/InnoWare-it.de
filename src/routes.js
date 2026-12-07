export const publicRoutes = [
  '/', '/services', '/services/saas', '/services/infrastructure', '/services/webdev',
  '/services/ai', '/services/consulting', '/products', '/products/lettercraft-3d',
  '/products/ett', '/about', '/contact', '/careers', '/impressum', '/datenschutz',
];

export function languageForPath(pathname) {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'de';
}

export function localizedPath(pathname, language) {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return language === 'en' ? (clean === '/' ? '/en/' : `/en${clean}`) : clean;
}

export function withoutLanguage(pathname) {
  const path = languageForPath(pathname) === 'en' ? pathname.slice(3) || '/' : pathname;
  return path === '/' ? '/' : path.replace(/\/+$/, '');
}

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { DEFAULT_IMAGE, getSeoData } from '../seo';

function upsert(selector, tag, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement(tag);
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
}

export default function SEOManager() {
  const { pathname } = useLocation();
  const { language, t } = useLanguage();

  useEffect(() => {
    const data = getSeoData(pathname, language, t);
    document.documentElement.lang = language;
    document.title = data.title;
    const meta = {
      'description': data.description, 'keywords': data.keywords, 'robots': 'index, follow',
      'author': t('seo.organization.name'), 'twitter:card': 'summary_large_image',
      'twitter:title': data.title, 'twitter:description': data.description, 'twitter:image': DEFAULT_IMAGE,
    };
    const og = {
      'og:type': 'website', 'og:site_name': t('seo.organization.name'), 'og:title': data.title,
      'og:description': data.description, 'og:url': data.url, 'og:image': DEFAULT_IMAGE,
      'og:locale': language === 'de' ? 'de_DE' : 'en_US',
    };
    Object.entries(meta).forEach(([name, content]) => upsert(`meta[name="${name}"]`, 'meta', { name, content }));
    Object.entries(og).forEach(([property, content]) => upsert(`meta[property="${property}"]`, 'meta', { property, content }));
    upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: data.url });
    Object.entries(data.alternates).forEach(([hreflang, href]) =>
      upsert(`link[rel="alternate"][hreflang="${hreflang}"]`, 'link', { rel: 'alternate', hreflang, href }));
    ['organization-schema', 'website-schema', 'local-business-schema', 'service-schema', 'faq-schema', 'product-schema'].forEach(id => {
      const schema = data.schemas[id];
      if (!schema) {
        document.getElementById(id)?.remove();
        return;
      }
      upsert(`script[id="${id}"]`, 'script', { id, type: 'application/ld+json' });
      document.getElementById(id).textContent = JSON.stringify(schema);
    });
  }, [language, pathname, t]);
  return null;
}

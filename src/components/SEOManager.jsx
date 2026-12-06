import { useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const SITE_URL = 'https://innoware-it.de';
const DEFAULT_IMAGE = `${SITE_URL}/favicon-64x64.png`;
const SERVICE_IDS = new Set(['saas', 'infrastructure', 'webdev', 'ai', 'consulting']);

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

function upsertLink(rel, href, attributes = {}) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }

  element.setAttribute('href', href);
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

function upsertJsonLd(id, data) {
  let element = document.getElementById(id);

  if (!element) {
    element = document.createElement('script');
    element.id = id;
    element.type = 'application/ld+json';
    document.head.appendChild(element);
  }

  element.textContent = JSON.stringify(data);
}

function cleanPath(pathname) {
  if (pathname === '/') return '/';
  return pathname.replace(/\/$/, '');
}

export default function SEOManager() {
  const location = useLocation();
  const params = useParams();
  const { language, t } = useLanguage();

  useEffect(() => {
    const pathname = cleanPath(location.pathname);
    const pageSeo = t(`seo.pages.${pathname}`);
    const serviceId = params.serviceId || pathname.split('/services/')[1];
    const isServicePage = pathname.startsWith('/services/') && SERVICE_IDS.has(serviceId);
    const service = isServicePage ? t(`services.${serviceId}`) : null;
    const isProductPage = pathname.startsWith('/products/');
    const productKey = pathname.includes('lettercraft-3d') ? 'lettercraft3d' : pathname.includes('ett') ? 'ett' : null;

    let title = pageSeo?.title || t('seo.defaultTitle');
    let description = pageSeo?.description || t('seo.defaultDescription');
    let keywords = pageSeo?.keywords || t('seo.defaultKeywords');

    if (isServicePage) {
      title = service.seoTitle || `${service.name} | ${t('seo.serviceTitleSuffix')}`;
      description = service.seoDescription || service.description;
      keywords = service.seoKeywords || t('seo.defaultKeywords');
    }

    if (isProductPage && productKey) {
      const productName = t(`products.${productKey}.name`);
      const productDescription = t(`products.${productKey}.longDescription.summary`);
      title = `${productName} | ${t('seo.productTitleSuffix')}`;
      description = productDescription;
      keywords = t(`products.${productKey}.seoKeywords`) || t('seo.defaultKeywords');
    }

    const canonicalUrl = `${SITE_URL}${pathname === '/' ? '/' : pathname}`;
    const keywordContent = Array.isArray(keywords) ? keywords.join(', ') : keywords;

    document.documentElement.lang = language;
    document.title = title;

    upsertMeta('meta[name="description"]', { name: 'description', content: description });
    upsertMeta('meta[name="keywords"]', { name: 'keywords', content: keywordContent });
    upsertMeta('meta[name="robots"]', { name: 'robots', content: 'index, follow' });
    upsertMeta('meta[name="author"]', { name: 'author', content: t('seo.organization.name') });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: t('seo.organization.name') });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: DEFAULT_IMAGE });
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: language === 'de' ? 'de_DE' : 'en_US' });
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: DEFAULT_IMAGE });
    upsertLink('canonical', canonicalUrl);

    const organization = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: t('seo.organization.name'),
      url: SITE_URL,
      logo: DEFAULT_IMAGE,
      email: t('seo.organization.email'),
      telephone: t('seo.organization.phone'),
      address: {
        '@type': 'PostalAddress',
        streetAddress: t('seo.organization.streetAddress'),
        postalCode: t('seo.organization.postalCode'),
        addressLocality: t('seo.organization.addressLocality'),
        addressCountry: t('seo.organization.addressCountry'),
      },
    };

    const website = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: t('seo.organization.name'),
      url: SITE_URL,
      inLanguage: language,
      description: t('seo.defaultDescription'),
    };

    const localBusiness = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: t('seo.organization.name'),
      url: SITE_URL,
      image: DEFAULT_IMAGE,
      email: t('seo.organization.email'),
      telephone: t('seo.organization.phone'),
      address: organization.address,
    };

    upsertJsonLd('organization-schema', organization);
    upsertJsonLd('website-schema', website);
    upsertJsonLd('local-business-schema', localBusiness);

    if (isServicePage) {
      upsertJsonLd('service-schema', {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.name,
        description,
        provider: {
          '@type': 'Organization',
          name: t('seo.organization.name'),
          url: SITE_URL,
        },
        url: canonicalUrl,
      });
    } else {
      document.getElementById('service-schema')?.remove();
    }
  }, [language, location.pathname, params.serviceId, t]);

  return null;
}

import { localizedPath } from './routes';
import { MAP_EMBED_URL } from './map';

export const SITE_URL = 'https://innoware-it.de';
export const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;
const serviceIds = new Set(['saas', 'infrastructure', 'webdev', 'ai', 'consulting']);

export function getSeoData(pathname, language, t) {
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const page = t(`seo.pages.${path}`);
  const serviceId = path.startsWith('/services/') ? path.slice('/services/'.length) : '';
  const service = serviceIds.has(serviceId) ? t(`services.${serviceId}`) : null;
  const productKey = path === '/products/lettercraft-3d' ? 'lettercraft3d' : path === '/products/ett' ? 'ett' : null;
  const productSeo = productKey ? t(`stage2.productSeo.${productKey}`) : null;
  const title = service?.seoTitle || productSeo?.title || page?.title || t('seo.defaultTitle');
  const description = service?.seoDescription || productSeo?.description || page?.description || t('seo.defaultDescription');
  const keywords = service?.seoKeywords || (productKey ? t(`products.${productKey}.seoKeywords`) : page?.keywords) || t('seo.defaultKeywords');
  const url = `${SITE_URL}${localizedPath(path, language)}`;
  const alternates = {
    de: `${SITE_URL}${localizedPath(path, 'de')}`,
    en: `${SITE_URL}${localizedPath(path, 'en')}`,
    'x-default': `${SITE_URL}${localizedPath(path, 'de')}`,
  };
  const address = {
    '@type': 'PostalAddress',
    streetAddress: t('seo.organization.streetAddress'),
    postalCode: t('seo.organization.postalCode'),
    addressLocality: t('seo.organization.addressLocality'),
    addressCountry: t('seo.organization.addressCountry'),
  };
  const areaServed = 'Worldwide';
  const organization = {
    '@context': 'https://schema.org', '@type': 'Organization',
    name: t('seo.organization.name'), url: SITE_URL, logo: `${SITE_URL}/logo.png`,
    email: t('seo.organization.email'), telephone: t('seo.organization.phone'), address, areaServed,
  };
  const schemas = {
    'organization-schema': organization,
    'website-schema': {
      '@context': 'https://schema.org', '@type': 'WebSite', name: organization.name,
      url: SITE_URL, inLanguage: language, description: t('seo.defaultDescription'),
    },
    'local-business-schema': {
      '@context': 'https://schema.org', '@type': 'ProfessionalService', name: organization.name,
      url: SITE_URL, logo: organization.logo, image: DEFAULT_IMAGE, email: organization.email,
      telephone: organization.telephone, address, areaServed, hasMap: MAP_EMBED_URL,
    },
  };
  if (service) {
    schemas['service-schema'] = {
      '@context': 'https://schema.org', '@type': 'Service', name: service.name, description,
      provider: { '@type': 'Organization', name: organization.name, url: SITE_URL }, areaServed, url,
    };
    schemas['faq-schema'] = {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: t(`stage2.services.${serviceId}.faq`).map(({ question, answer }) => ({
        '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    };
  }
  if (productKey === 'lettercraft3d') {
    schemas['product-schema'] = {
      '@context': 'https://schema.org', '@type': 'SoftwareApplication',
      name: t('products.lettercraft3d.name'), description, url,
      applicationCategory: 'BusinessApplication',
      provider: { '@type': 'Organization', name: organization.name, url: SITE_URL },
    };
  }
  return { title, description, keywords: Array.isArray(keywords) ? keywords.join(', ') : keywords, url, alternates, schemas };
}

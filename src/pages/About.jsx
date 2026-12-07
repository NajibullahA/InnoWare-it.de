import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { ButtonLink, Card, Container, Heading, Section } from '../components/Primitives';
import DeliveryFlow from '../components/DeliveryFlow';

const serviceIds = ['saas', 'infrastructure', 'webdev', 'ai', 'consulting'];
const products = [
  { key: 'lettercraft3d', path: '/products/lettercraft-3d' },
  { key: 'ett', path: '/products/ett' },
];

export default function About() {
  const { t } = useLanguage();
  const copy = t('stage2.about');
  const labels = t('stage2.labels');
  return <div className="bg-white pt-20 text-primary">
    <section className="bg-gradient-to-br from-background to-secondary py-20 text-white md:py-28">
      <Container className="max-w-7xl"><p className="font-semibold text-accent">{copy.kicker}</p><h1 className="hero-heading mt-5 max-w-4xl">{copy.title}</h1><p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/85 md:text-xl">{t('about.description')}</p><ButtonLink to="/contact" className="mt-8">{t('hero.cta')} <ArrowRight size={18} /></ButtonLink></Container>
    </section>
    <Section id="about"><Container>
      <div className="max-w-3xl"><Heading>{t('about.title')}</Heading><p className="mt-6 text-lg leading-relaxed text-primary/75">{t('about.visualText')}</p><p className="mt-5 text-lg leading-relaxed text-primary/75">{t('hero.subheadline')}</p></div>
      <div className="mt-12"><DeliveryFlow /></div>
    </Container></Section>
    <Section className="bg-pale-blue"><Container><Heading>{copy.approachTitle}</Heading><p className="mt-5 max-w-3xl text-lg text-primary/75">{copy.approachIntro}</p><div className="mt-10 grid gap-5 md:grid-cols-3">{copy.approach.map((item, index) => <Card key={item.title} className="p-7"><span className="font-semibold">{String(index + 1).padStart(2, '0')}</span><h3 className="mt-5 text-xl font-bold">{item.title}</h3><p className="mt-3 text-primary/75">{item.description}</p></Card>)}</div></Container></Section>
    <Section><Container><Heading>{copy.servicesTitle}</Heading><div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{serviceIds.map(id => <Card key={id} className="p-6"><h3 className="text-xl font-bold">{t(`services.${id}.name`)}</h3><p className="mt-3 text-primary/75">{t(`services.${id}.summary`)}</p><Link to={`/services/${id}`} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">{labels.service} <ArrowRight size={18} /></Link></Card>)}</div></Container></Section>
    <Section className="bg-pale-blue"><Container><Heading>{copy.productsTitle}</Heading><div className="mt-10 grid gap-4 md:grid-cols-2">{products.map(product => <Card key={product.key} className="p-7"><h3 className="text-xl font-bold">{t(`products.${product.key}.name`)}</h3><p className="mt-3 text-primary/75">{t(`products.${product.key}.description`)}</p><Link to={product.path} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">{labels.product} <ArrowRight size={18} /></Link></Card>)}</div></Container></Section>
    <Section><Container className="max-w-7xl"><Heading>{copy.technologiesTitle}</Heading><p className="mt-5 max-w-3xl text-lg text-primary/75">{t('home.technologiesIntro')}</p><Link to="/#technologies" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">{labels.allTechnologies} <ArrowRight size={18} /></Link></Container></Section>
    <Section className="bg-gradient-to-br from-background to-secondary text-white"><Container><Heading>{t('contact.title')}</Heading><p className="mt-5 max-w-2xl text-lg text-white/85">{t('contact.description')}</p><ButtonLink to="/contact" className="mt-7">{t('contact.cta')} <ArrowRight size={18} /></ButtonLink></Container></Section>
  </div>;
}

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ButtonLink, Container, Heading, Section } from '../components/Primitives';

export default function Careers() {
  const { t } = useLanguage();
  return <div className="bg-white pt-20 text-primary">
    <section className="bg-gradient-to-br from-background to-secondary py-20 text-white md:py-28">
      <Container><p className="font-semibold text-accent">InnoWare IT Services</p><h1 className="hero-heading mt-5">{t('careers.title')}</h1><p className="mt-6 max-w-2xl text-lg text-white/85 md:text-xl">{t('careers.intro')}</p></Container>
    </section>
    <Section><Container><Heading>{t('careers.openings')}</Heading><p className="mt-6 max-w-3xl text-lg leading-relaxed text-primary/75">{t('careers.message')}</p><ButtonLink to="/contact" className="site-button-on-white mt-8">{t('careers.contact')} <ArrowRight size={18} /></ButtonLink></Container></Section>
  </div>;
}

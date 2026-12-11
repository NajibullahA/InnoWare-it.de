import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Brain, Check, Cloud, Code, Layers, Lightbulb, LineChart, MessageCircle, Monitor, Network, Server, Settings, ShieldCheck, Workflow } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ButtonLink, Card, Container, Heading, Section } from '../components/Primitives';
import RevealOnScroll from '../components/RevealOnScroll';

const serviceConfig = {
  saas: { icon: Cloud, nodes: [Monitor, Layers, Server], technologies: ['NestJS', 'GraphQL', 'MariaDB', 'Firebase', 'Docker'], related: ['webdev', 'consulting'], product: 'ett' },
  infrastructure: { icon: Server, nodes: [Monitor, Network, ShieldCheck], technologies: [], related: ['consulting', 'webdev'] },
  webdev: { icon: Code, nodes: [Monitor, Code, Layers], technologies: ['Angular', 'React', 'Vue.js', 'Svelte', 'TypeScript', 'PHP', 'Symfony', 'Twig', 'NestJS', 'Shopify', 'Shopware'], related: ['saas', 'ai'], product: 'lettercraft3d' },
  ai: { icon: Brain, nodes: [MessageCircle, Workflow, Settings], technologies: ['Python', 'NestJS', 'GraphQL'], related: ['saas', 'consulting'] },
  consulting: { icon: LineChart, nodes: [Lightbulb, Workflow, Layers], technologies: [], related: ['infrastructure', 'webdev'] },
};
const benefitIcons = [Check, Layers, Lightbulb];

function ServiceArtwork({ config, serviceId }) {
  const Icon = config.icon;
  return <div aria-hidden="true" className={`service-art service-art-${serviceId}`}>
    <div className="service-art-frame">
      <div className="service-art-top"><span /><span /><span /></div>
      <div className="service-art-content">
        <div className="service-art-main"><Icon size={48} strokeWidth={1.4} /></div>
        <div className="service-art-lines"><span /><span /><span /></div>
      </div>
      <div className="service-art-nodes">{config.nodes.map((Node, index) => <div key={index}><Node size={24} strokeWidth={1.6} /></div>)}</div>
    </div>
  </div>;
}

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const { t } = useLanguage();
  const config = serviceConfig[serviceId];
  if (!config) return <Navigate to="/services" replace />;
  const service = t(`services.${serviceId}`);
  const content = t(`stage2.services.${serviceId}`);
  const labels = t('stage2.labels');
  const productPath = config.product === 'ett' ? '/products/ett' : '/products/lettercraft-3d';

  return <div className="bg-white pt-20 text-primary">
    <section className="overflow-hidden bg-gradient-to-br from-background to-secondary py-16 text-white md:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div><Link to="/services" className="inline-flex min-h-11 items-center font-semibold text-white/85 hover:text-accent">{t('nav.solutions')} <ArrowRight className="ml-2" size={17} /></Link>
          <p className="mt-7 font-semibold text-accent">{service.name}</p>
          <h1 className="hero-heading mt-4">{service.hero}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">{service.description}</p>
          <ButtonLink to={serviceId === 'infrastructure' ? '/contact#contact-form' : '/contact'} className="mt-8">{serviceId === 'infrastructure' ? service.inquiryCta : t('contact.cta')} <ArrowRight size={18} /></ButtonLink>
        </div>
        <ServiceArtwork config={config} serviceId={serviceId} />
      </Container>
    </section>

    <Section className="bg-white"><Container className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
      <div><p className="mb-4 text-sm font-semibold">{labels.challenge}</p><Heading>{service.detail.introTitle}</Heading></div>
      <div className="max-w-3xl"><p className="text-xl leading-relaxed">{service.detail.problems}</p><p className="mt-5 text-lg leading-relaxed text-primary/75">{service.detail.intro}</p></div>
    </Container></Section>

    {serviceId === 'infrastructure' && <Section className="bg-pale-blue"><Container>
      <Heading>{service.careTitle}</Heading><p className="mt-5 max-w-3xl text-lg leading-relaxed">{service.careText}</p>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed">{service.serviceArea}</p>
      <ButtonLink to="/contact#contact-form" className="site-button-on-white mt-7">{service.inquiryCta} <ArrowRight size={18} /></ButtonLink>
    </Container></Section>}

    <Section className="bg-white pt-0"><Container>
      <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div><Heading>{labels.deliverables}</Heading><p className="mt-5 max-w-lg text-lg leading-relaxed text-primary/75">{service.detail.examples}</p></div>
        <ul className="grid gap-3 sm:grid-cols-2">{service.features.map(feature => <li key={feature} className="flex items-start gap-3 rounded-xl border border-primary/10 p-5"><Check aria-hidden="true" className="mt-0.5 shrink-0 text-primary" size={20} /><span className="font-medium">{feature}</span></li>)}</ul>
      </div>
    </Container></Section>

    <Section className="bg-pale-blue"><Container><Heading>{labels.benefits}</Heading><div className="mt-10 grid gap-5 md:grid-cols-3">
      {content.benefits.map((benefit, index) => { const Icon = benefitIcons[index]; return <Card key={benefit.title} className="p-7 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"><div className="inline-flex rounded-lg bg-primary p-3 text-accent"><Icon aria-hidden="true" size={22} /></div><h3 className="mt-6 text-xl font-bold">{benefit.title}</h3><p className="mt-3 leading-relaxed text-primary/75">{benefit.description}</p></Card>; })}
    </div></Container></Section>

    <Section className="bg-white"><Container><Heading>{labels.process}</Heading><p className="mt-5 max-w-3xl text-lg text-primary/75">{labels.processIntro}</p>
      <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{t('stage2.process').map((step, index) => <li key={step.title} className="border-t-2 border-primary/20 pt-5"><span className="text-sm font-bold">{String(index + 1).padStart(2, '0')}</span><h3 className="mt-4 text-xl font-bold">{step.title}</h3><p className="mt-3 text-primary/75">{step.description}</p></li>)}</ol>
    </Container></Section>

    {config.technologies.length > 0 && <Section className="bg-pale-blue"><Container>
      <Heading>{labels.technologies}</Heading><p className="mt-5 max-w-3xl text-lg text-primary/75">{labels.technologiesIntro}</p>
      <ul className="mt-7 flex flex-wrap gap-3">{config.technologies.map(tech => <li key={tech} className="rounded-full border border-primary/15 bg-white px-4 py-2 font-semibold">{tech}</li>)}</ul>
      <Link to="/#technologies" className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">{labels.allTechnologies} <ArrowRight size={18} /></Link>
    </Container></Section>}

    <Section className="bg-white"><Container className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
      <Heading>{labels.faq}</Heading><div className="divide-y divide-primary/15 border-y border-primary/15">{content.faq.map(item => <article key={item.question} className="py-6"><h3 className="text-lg font-bold">{item.question}</h3><p className="mt-3 leading-relaxed text-primary/75">{item.answer}</p></article>)}</div>
    </Container></Section>

    <Section className="bg-white pt-0"><Container><Heading>{labels.related}</Heading><div className="mt-8 grid gap-4 md:grid-cols-3">
      {config.related.map(id => <Card key={id} className="p-6"><h3 className="text-xl font-bold">{t(`services.${id}.name`)}</h3><p className="mt-3 text-primary/75">{t(`services.${id}.summary`)}</p><Link className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4" to={`/services/${id}`}>{labels.service} <ArrowRight size={18} /></Link></Card>)}
      {config.product && <Card className="p-6"><h3 className="text-xl font-bold">{t(`products.${config.product}.name`)}</h3><p className="mt-3 text-primary/75">{t(`products.${config.product}.description`)}</p><Link className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4" to={productPath}>{labels.product} <ArrowRight size={18} /></Link></Card>}
    </div></Container></Section>

    <Section className="bg-gradient-to-br from-background to-secondary text-white"><Container><RevealOnScroll><div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"><div className="max-w-2xl"><Heading>{t('contact.title')}</Heading><p className="mt-5 text-lg text-white/85">{t('contact.description')}</p></div><ButtonLink to="/contact">{t('contact.cta')} <ArrowRight size={18} /></ButtonLink></div></RevealOnScroll></Container></Section>
  </div>;
}

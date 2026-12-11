import React, { useState } from 'react';
import { ArrowRight, Brain, Cloud, Code, LineChart, Server } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import ServiceCard from './ServiceCard';
import AboutVisual from './AboutVisual';
import { ButtonLink, Card, Container, Heading, Section } from './Primitives';

const services = [
  { key: 'saas', icon: Cloud },
  { key: 'infrastructure', icon: Server },
  { key: 'webdev', icon: Code },
  { key: 'ai', icon: Brain },
  { key: 'consulting', icon: LineChart },
];

const technologies = [
  [['Angular', 'angular'], ['React', 'react'], ['Vue.js', 'vuedotjs'], ['Svelte', 'svelte'], ['TypeScript', 'typescript'], ['Twig', null]],
  [['Swift', 'swift'], ['Kotlin', 'kotlin'], ['React Native', 'react'], ['Ionic', 'ionic']],
  [['NestJS', 'nestjs'], ['PHP', 'php'], ['Symfony', 'symfony'], ['Python', 'python'], ['GraphQL', 'graphql']],
  [['MariaDB', 'mariadb'], ['Firebase', 'firebase']],
  [['Docker', 'docker'], ['Kubernetes', 'kubernetes']],
  [['Shopify', 'shopify'], ['Shopware', 'shopware'], ['BigBlueButton', 'bigbluebutton']],
];

function TechnologyGrid({ index, roles }) {
  return <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
    {technologies[index].map(([name, icon], itemIndex) => <li key={name} className="group rounded-xl border border-primary/10 bg-white p-5">
      {icon ? <span aria-hidden="true" className="block h-8 w-8 bg-primary transition-colors group-hover:bg-accent" style={{ mask: `url(/technology-icons/${icon}.svg) center / contain no-repeat`, WebkitMask: `url(/technology-icons/${icon}.svg) center / contain no-repeat` }} /> : <span aria-hidden="true" className="flex h-8 items-center font-bold">T</span>}
      <h4 className="mt-4 font-semibold">{name}</h4>
      <p className="mt-1 text-sm leading-relaxed text-primary/75">{roles[index][itemIndex]}</p>
    </li>)}
  </ul>;
}

function Technologies() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const categories = t('home.categories');
  const roles = t('home.roles');
  return <Section id="technologies" className="bg-pale-blue text-primary">
    <Container>
      <div className="max-w-3xl"><Heading>{t('home.technologiesTitle')}</Heading><p className="mt-5 text-lg text-primary/75">{t('home.technologiesIntro')}</p></div>
      <div className="mt-10 hidden md:block">
        <div className="mb-7 flex flex-wrap gap-2" aria-label={t('home.technologiesTitle')}>
          {categories.map((category, index) => <button key={category} type="button" aria-pressed={active === index} onClick={() => setActive(index)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${active === index ? 'border-primary bg-primary text-white' : 'border-primary/20 bg-white text-primary hover:border-primary'}`}>{category}</button>)}
        </div>
        <h3 className="sr-only">{categories[active]}</h3>
        <TechnologyGrid index={active} roles={roles} />
      </div>
      <div className="mt-10 space-y-9 md:hidden">{categories.map((category, index) => <div key={category}><h3 className="mb-4 text-lg font-bold">{category}</h3><TechnologyGrid index={index} roles={roles} /></div>)}</div>
    </Container>
  </Section>;
}

export default function HomeSections() {
  const { t } = useLanguage();
  const [selectedService, setSelectedService] = useState('saas');
  const details = t(`services.${selectedService || 'saas'}.detail`);
  return <>
    <section className="overflow-hidden bg-gradient-to-br from-background to-secondary pt-36 text-white md:pt-40">
      <Container className="grid grid-cols-1 items-center gap-12 pb-24 lg:grid-cols-[1.1fr_.9fr] lg:pb-32">
        <div className="min-w-0"><p className="mb-6 font-semibold text-accent">InnoWare IT Services · Hagen</p><h1 className="hero-heading">{t('hero.headline')}</h1><p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">{t('hero.homeIntro')}</p><div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><ButtonLink to="/contact#contact-form" className="w-full sm:w-auto">{t('hero.homeCta')} <ArrowRight size={18} /></ButtonLink><ButtonLink to="/services/infrastructure" secondary className="w-full sm:w-auto">{t('hero.supportCta')}</ButtonLink></div></div>
        <div aria-hidden="true" className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
          <div className="absolute inset-[8%] rounded-full border border-white/15" /><div className="absolute inset-[18%] rounded-full border border-accent/40" /><div className="absolute inset-[30%] rotate-45 rounded-3xl border border-white/30 bg-white/5" /><div className="absolute h-px w-full -rotate-45 bg-gradient-to-r from-transparent via-accent to-transparent" /><div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-accent/50 bg-background text-accent shadow-2xl"><Code size={42} strokeWidth={1.3} /></div><div className="absolute left-[13%] top-[25%] h-3 w-3 rounded-full bg-accent" /><div className="absolute bottom-[20%] right-[17%] h-3 w-3 rounded-full bg-accent" />
        </div>
      </Container>
    </section>
    <Section id="about" className="bg-white text-primary">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
        <div><p className="mb-5 text-sm font-semibold">{t('nav.about')}</p><Heading>{t('home.introduction')}</Heading><p className="mt-6 text-lg leading-relaxed text-primary/75">{t('about.description')}</p><p className="mt-5 text-lg leading-relaxed text-primary/75">{t('about.visualText')}</p></div>
        <AboutVisual />
      </Container>
    </Section>
    <Section id="solutions" className="bg-white text-primary">
      <Container><div className="max-w-3xl"><Heading>{t('services.title')}</Heading><p className="mt-5 text-lg text-primary/75">{t('services.subtitle')}</p></div>
        <ul className="mt-10 divide-y divide-primary/10 overflow-hidden rounded-xl border border-primary/10 md:hidden">
          {services.map(service => <li key={service.key}><ServiceCard serviceKey={service.key} icon={service.icon} variant="accordion" isSelected={selectedService === service.key} onSelect={() => setSelectedService(current => current === service.key ? null : service.key)} /></li>)}
        </ul>
        <div className="mt-10 hidden gap-3 md:grid md:grid-cols-2 lg:grid-cols-5">{services.map(service => <ServiceCard key={service.key} serviceKey={service.key} icon={service.icon} isSelected={(selectedService || 'saas') === service.key} onSelect={() => setSelectedService(service.key)} />)}</div>
        <div className="mt-4 hidden rounded-xl bg-pale-blue p-8 md:block" aria-live="polite">
          <h3 className="text-2xl font-bold">{details.introTitle}</h3><p className="mt-3 max-w-3xl leading-relaxed text-primary/75">{details.intro}</p>
          <Link to={`/services/${selectedService || 'saas'}`} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4">{t('services.viewDetails')} <ArrowRight size={18} /></Link>
        </div>
      </Container>
    </Section>
    <Technologies />
    <Section id="products" className="bg-white text-primary">
      <Container><Heading>{t('products.title')}</Heading><div className="mt-10 grid gap-6 md:grid-cols-2">{['lettercraft3d', 'ett'].map((product, index) => <Card key={product} className="overflow-hidden">
        <div aria-hidden="true" className="flex h-52 items-center justify-center bg-gradient-to-br from-background to-secondary text-white"><span className="text-6xl font-bold tracking-tight text-white/90">{index === 0 ? '3D' : 'ETT'}</span><span className="ml-4 h-16 w-16 rotate-45 rounded-xl border border-accent/70" /></div>
        <div className="p-7 md:p-9"><h3 className="text-2xl font-bold">{t(`products.${product}.name`)}</h3><p className="mt-4 text-primary/75">{t(`products.${product}.description`)}</p><p className="mt-4 font-semibold">{t(`products.${product}.homepageHighlights`)[0]}</p><Link className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4 hover:text-secondary" to={index === 0 ? '/products/lettercraft-3d' : '/products/ett'}>{t('products.homepageCta')} <ArrowRight size={18} /></Link></div>
      </Card>)}</div></Container>
    </Section>
  </>;
}

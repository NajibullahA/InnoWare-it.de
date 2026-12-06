import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock3,
  CreditCard,
  Download,
  FileText,
  Gauge,
  KeyRound,
  Lock,
  MonitorPlay,
  QrCode,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
  Utensils,
  Users,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import RevealOnScroll from './RevealOnScroll';
import DynamicHeroBackground from './DynamicHeroBackground';

const featureIcons = [
  Zap,
  ShieldCheck,
  Gauge,
  Lock,
  BadgeCheck,
  BarChart3,
  CreditCard,
  Sparkles,
];

const ettStepIcons = [QrCode, KeyRound, Clock3, Download];
const ettAudienceIcons = [Building2, Store, Users, Sparkles, Utensils, Truck];
const ettFeatureIcons = [Building2, Users, Clock3, ShieldCheck, BarChart3, Download, CalendarDays, Lock];
const ettDifferentiatorIcons = [Zap, Building2, Gauge, Sparkles, Store];
const ettHrIcons = [CalendarDays, ShieldCheck, ClipboardList, FileText, Users];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const yOffset = -80; // navbar height offset
  const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
  window.scrollTo({ top: y, behavior: 'smooth' });
}

function ETTLanding({ t, scrollToHomeContact }) {
  const landing = t('products.ett.landing');
  const whatsappUrl = 'https://wa.me/4917641527401';

  return (
    <div className="pt-20 bg-surface text-primary">
      <section className="relative overflow-hidden bg-background py-24 md:py-32">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
          <RevealOnScroll>
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/15 bg-accent/10 px-4 py-2 text-sm font-medium text-text-secondary">
                <Sparkles className="h-4 w-4 text-text-primary" />
                <span>{landing.hero.badge}</span>
              </div>

              <h1 className="font-serif text-4xl font-bold leading-tight text-text-primary md:text-6xl lg:text-7xl">
                {landing.hero.title}
              </h1>

              <p className="mt-7 text-xl leading-relaxed text-text-secondary md:text-2xl">
                {landing.hero.subtitle}
              </p>

              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-text-secondary/85">
                {landing.hero.supporting}
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button
                  type="button"
                  onClick={scrollToHomeContact}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-primary shadow-xl shadow-accent/10 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  {landing.cta.requestDemo}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={scrollToHomeContact}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-accent/25 bg-accent/10 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-text-primary transition-all hover:-translate-y-0.5 hover:border-accent/50"
                >
                  {landing.cta.contactUs}
                </button>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={150}>
            <div className="rounded-3xl border border-accent/10 bg-accent/[0.04] p-6 shadow-2xl shadow-primary/30 backdrop-blur">
              <div className="rounded-2xl bg-surface p-6 text-primary">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold uppercase tracking-wider text-primary/50">
                      {landing.hero.dashboardLabel}
                    </div>
                    <div className="mt-1 font-serif text-2xl font-bold">
                      {landing.hero.dashboardTitle}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-accent p-3 text-primary">
                    <QrCode className="h-7 w-7" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {landing.hero.stats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-primary/10 bg-white p-4">
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="mt-1 text-sm text-primary/60">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl bg-primary p-5 text-text-primary">
                  <div className="flex items-center gap-3">
                    <Clock3 className="h-5 w-5 text-accent" />
                    <span className="font-semibold">{landing.hero.liveStatus}</span>
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-accent/20">
                    <div className="h-2 w-4/5 rounded-full bg-accent" />
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="relative bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <RevealOnScroll>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary/50">{landing.howItWorks.kicker}</p>
              <h2 className="mt-3 font-serif text-3xl font-bold md:text-5xl">{landing.howItWorks.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-primary/65">{landing.howItWorks.subtitle}</p>
            </div>
          </RevealOnScroll>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {landing.howItWorks.steps.map((step, index) => {
              const Icon = ettStepIcons[index % ettStepIcons.length];
              return (
                <RevealOnScroll key={step.title} delay={index * 80}>
                  <div className="group h-full rounded-2xl border border-primary/10 bg-white p-6 shadow-lg shadow-primary/5 transition-all hover:-translate-y-1 hover:shadow-2xl">
                    <div className="mb-6 flex items-center justify-between">
                      <div className="rounded-2xl bg-accent p-3 text-primary">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-sm font-bold text-primary/30">0{index + 1}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold">{step.title}</h3>
                    <p className="mt-3 text-primary/65">{step.description}</p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <RevealOnScroll>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-primary/50">{landing.audience.kicker}</p>
                <h2 className="mt-3 font-serif text-3xl font-bold md:text-5xl">{landing.audience.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-primary/65">{landing.audience.subtitle}</p>
                <div className="mt-8 rounded-2xl bg-primary p-6 text-lg font-semibold text-text-primary">
                  {landing.audience.statement}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {landing.audience.items.map((item, index) => {
                  const Icon = ettAudienceIcons[index % ettAudienceIcons.length];
                  return (
                    <div key={item} className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-surface p-5">
                      <span className="rounded-xl bg-accent p-2.5 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-semibold">{item}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <RevealOnScroll>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary/50">{landing.features.kicker}</p>
              <h2 className="mt-3 font-serif text-3xl font-bold md:text-5xl">{landing.features.title}</h2>
              <p className="mt-5 text-lg text-primary/65">{landing.features.subtitle}</p>
            </div>
          </RevealOnScroll>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {landing.features.items.map((item, index) => {
              const Icon = ettFeatureIcons[index % ettFeatureIcons.length];
              return (
                <RevealOnScroll key={item.title} delay={index * 50}>
                  <div className="h-full rounded-2xl border border-primary/10 bg-white p-6 shadow-lg shadow-primary/5 transition-all hover:-translate-y-1 hover:shadow-2xl">
                    <div className="mb-5 inline-flex rounded-2xl bg-accent p-3 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-xl font-bold">{item.title}</h3>
                    <p className="mt-3 text-primary/65">{item.description}</p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-background py-24 text-text-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <RevealOnScroll>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-text-secondary">{landing.differentiators.kicker}</p>
              <h2 className="mt-3 font-serif text-3xl font-bold md:text-5xl">{landing.differentiators.title}</h2>
            </div>
          </RevealOnScroll>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
            {landing.differentiators.items.map((item, index) => {
              const Icon = ettDifferentiatorIcons[index % ettDifferentiatorIcons.length];
              return (
                <RevealOnScroll key={item.title} delay={index * 60}>
                  <div className="h-full rounded-2xl border border-accent/10 bg-accent/[0.06] p-6 transition-all hover:-translate-y-1 hover:border-accent/25">
                    <Icon className="mb-5 h-7 w-7" />
                    <h3 className="font-serif text-xl font-bold">{item.title}</h3>
                    <p className="mt-3 text-text-secondary">{item.description}</p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-12">
          <RevealOnScroll>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary/50">{landing.hr.kicker}</p>
              <h2 className="mt-3 font-serif text-3xl font-bold md:text-5xl">{landing.hr.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-primary/65">{landing.hr.subtitle}</p>
              <div className="mt-8 inline-flex rounded-2xl bg-primary px-6 py-4 font-semibold text-text-primary">
                {landing.hr.statement}
              </div>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {landing.hr.items.map((item, index) => {
              const Icon = ettHrIcons[index % ettHrIcons.length];
              return (
                <RevealOnScroll key={item} delay={index * 70}>
                  <div className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-surface p-5 shadow-sm">
                      <span className="rounded-xl bg-accent p-2.5 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-semibold">{item}</span>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <RevealOnScroll>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary/50">{landing.pricing.kicker}</p>
              <h2 className="mt-3 font-serif text-3xl font-bold md:text-5xl">{landing.pricing.title}</h2>
              <p className="mt-5 text-lg text-primary/65">{landing.pricing.subtitle}</p>
            </div>
          </RevealOnScroll>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {landing.pricing.plans.map((plan) => (
              <RevealOnScroll key={plan.name}>
                <div className={`relative h-full rounded-3xl border p-8 shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl ${plan.featured ? 'border-primary bg-primary text-text-primary' : 'border-primary/10 bg-white text-primary'}`}>
                  {plan.badge && (
                    <div className={`mb-5 inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${plan.featured ? 'bg-accent text-primary' : 'bg-primary/10 text-primary'}`}>
                      {plan.badge}
                    </div>
                  )}
                  <h3 className="font-serif text-2xl font-bold">{plan.name}</h3>
                  <div className="mt-5 text-4xl font-bold">{plan.price}</div>
                  <p className={`mt-3 ${plan.featured ? 'text-text-secondary' : 'text-primary/60'}`}>{plan.description}</p>
                  <ul className="mt-8 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                        <span className={plan.featured ? 'text-text-secondary' : 'text-primary/70'}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={scrollToHomeContact}
                    className={`mt-10 w-full rounded-xl px-6 py-4 text-sm font-semibold uppercase tracking-wider transition-all ${plan.featured ? 'bg-accent text-primary hover:shadow-xl' : 'bg-primary text-text-primary hover:shadow-xl hover:shadow-primary/15'}`}
                  >
                    {plan.cta}
                  </button>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-background py-24 text-text-primary">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <RevealOnScroll>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">{landing.finalCta.title}</h2>
            <p className="mt-5 text-xl text-text-secondary">{landing.finalCta.subtitle}</p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <button type="button" onClick={scrollToHomeContact} className="rounded-xl bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-wider text-primary">
                {landing.cta.requestDemo}
              </button>
              <button type="button" onClick={scrollToHomeContact} className="rounded-xl border border-accent/25 px-8 py-4 text-sm font-semibold uppercase tracking-wider">
                {landing.cta.contactUs}
              </button>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="rounded-xl border border-accent/50 bg-accent/10 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-text-primary transition-colors hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                {landing.cta.whatsapp}
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}

export default function ProductDetailLayout({ productKey, liveDemoUrl }) {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const featureItems = t(`products.${productKey}.featureGrid`);
  const galleryItems = t(`products.${productKey}.gallery`);
  const hasLiveDemo = Boolean(liveDemoUrl);
  const scrollToHomeContact = () => {
    navigate('/contact');
    setTimeout(() => scrollToId('contact'), 150);
  };

  if (productKey === 'ett') {
    return <ETTLanding t={t} scrollToHomeContact={scrollToHomeContact} />;
  }

  return (
    <div className="pt-20">
      {/* 1) HERO */}
      <DynamicHeroBackground variant="default" particles={true}>
        <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden">
          <div className="relative max-w-6xl mx-auto px-6 lg:px-12 text-center">
            <RevealOnScroll>
              <div className="inline-flex items-center justify-center space-x-2 mb-8">
                <div className="h-px w-10 bg-gradient-to-r from-transparent to-accent/30" />
                <span className="text-xs md:text-sm font-sans text-text-primary/70 uppercase tracking-[0.25em]">
                  {t('products.badge')}
                </span>
                <div className="h-px w-10 bg-gradient-to-l from-transparent to-accent/30" />
              </div>

              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary leading-tight">
                {t(`products.${productKey}.name`)}
              </h1>

              <p className="mt-6 text-lg md:text-xl text-text-primary/80 font-light">
                {t(`products.${productKey}.tagline`)}
              </p>

              <p className="mt-8 text-xl md:text-2xl text-text-secondary font-light leading-relaxed max-w-4xl mx-auto">
                {t(`products.${productKey}.description`)}
              </p>

              <div className="mt-12 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
                {hasLiveDemo && (
                  <a
                    href={liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="relative px-8 py-4 bg-accent text-primary font-sans font-semibold text-sm uppercase tracking-wider rounded group overflow-hidden hover:shadow-2xl transition-all hover:transform hover:scale-[1.02]"
                  >
                    <span className="relative z-10 inline-flex items-center justify-center gap-2">
                      <MonitorPlay className="w-4 h-4" />
                      {t('products.cta.liveDemo')}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => scrollToId('pricing')}
                  className="px-8 py-4 bg-accent/10 text-text-primary border border-accent/20 rounded font-sans font-semibold text-sm uppercase tracking-wider hover:bg-accent/15 hover:border-accent/40 transition"
                >
                  {t('products.cta.viewPricing')}
                </button>

                <button
                  type="button"
                  onClick={scrollToHomeContact}
                  className="px-8 py-4 bg-transparent text-text-primary border border-accent/30 rounded font-sans font-semibold text-sm uppercase tracking-wider hover:border-accent/60 transition"
                >
                  {t('products.cta.contactUs')}
                </button>
              </div>

              <div className="mt-10 text-sm text-text-secondary/80">
                <Link to="/" className="hover:text-text-primary transition">
                  {t('products.backToHome')}
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      </DynamicHeroBackground>

      <div className="h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      {/* 2) VIDEO */}
      <section className="relative py-24 bg-surface text-primary overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <RevealOnScroll>
            <div className="flex items-end justify-between gap-6 flex-wrap">
              <div>
                <div className="text-sm font-sans uppercase tracking-wider text-primary/60">
                  {t('products.video.kicker')}
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mt-2">
                  {t('products.video.title')}
                </h2>
              </div>
              <div className="text-sm text-primary/60 max-w-xl">
                {t('products.video.subtitle')}
              </div>
            </div>

            <div className="mt-10 rounded-xl bg-secondary border border-accent/5 overflow-hidden shadow-2xl shadow-primary/10">
              <div className="aspect-video w-full flex items-center justify-center bg-[radial-gradient(120%_120%_at_50%_30%,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0)_60%)]">
                <div className="text-center px-8">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 border border-accent/20 mb-4">
                    <MonitorPlay className="w-6 h-6 text-text-primary" />
                  </div>
                  <div className="text-text-primary font-semibold">
                    {t('products.video.placeholderTitle')}
                  </div>
                  <div className="text-text-secondary mt-2">
                    {t('products.video.placeholderHint')}
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      {/* 3) GALLERY */}
      <section className="relative py-24 bg-surface text-primary overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <RevealOnScroll>
            <div>
              <div className="text-sm font-sans uppercase tracking-wider text-primary/60">
                {t('products.gallery.kicker')}
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mt-2">
                {t('products.gallery.title')}
              </h2>
              <p className="mt-4 text-primary/60 max-w-3xl">
                {t('products.gallery.subtitle')}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(Array.isArray(galleryItems) ? galleryItems : Array.from({ length: 6 })).map((_, idx) => (
                <div
                  key={idx}
                  className="group relative rounded-xl bg-secondary border border-accent/5 overflow-hidden shadow-2xl shadow-primary/10 hover:-translate-y-0.5 transition-all duration-500"
                >
                  <div className="aspect-[4/3] bg-[linear-gradient(135deg,rgba(255,255,255,0.10),rgba(255,255,255,0.02),rgba(255,255,255,0.08))]" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-sm text-text-primary/90">
                      {t('products.gallery.placeholderCaption')} {idx + 1}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      {/* 4) LONG DESCRIPTION */}
      <section className="relative py-24 bg-surface text-primary overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <RevealOnScroll>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5">
                <div className="text-sm font-sans uppercase tracking-wider text-primary/60">
                  {t('products.longDescription.kicker')}
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mt-2">
                  {t('products.longDescription.title')}
                </h2>
                <p className="mt-4 text-primary/60">
                  {t(`products.${productKey}.longDescription.summary`)}
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl bg-secondary border border-accent/5 p-8 md:p-10 shadow-2xl shadow-primary/10 space-y-10">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-text-primary">
                      {t('products.longDescription.overviewTitle')}
                    </h3>
                    {t(`products.${productKey}.longDescription.overview`).map((p, idx) => (
                      <p key={idx} className="mt-4 text-text-secondary leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-bold text-text-primary">
                      {t('products.longDescription.benefitsTitle')}
                    </h3>
                    <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                      {t(`products.${productKey}.longDescription.benefits`).map((b, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center">
                            <BadgeCheck className="w-4 h-4 text-text-primary" />
                          </div>
                          <span className="text-text-secondary">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-bold text-text-primary">
                      {t('products.longDescription.useCasesTitle')}
                    </h3>
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                      {t(`products.${productKey}.longDescription.useCases`).map((u, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg border border-accent/10 bg-accent/5 px-4 py-3 text-text-secondary"
                        >
                          {u}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-bold text-text-primary">
                      {t('products.longDescription.detailsTitle')}
                    </h3>
                    {t(`products.${productKey}.longDescription.details`).map((p, idx) => (
                      <p key={idx} className="mt-4 text-text-secondary leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      {/* 5) FEATURES */}
      <section className="relative py-24 bg-surface text-primary overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <RevealOnScroll>
            <div className="text-center">
              <div className="text-sm font-sans uppercase tracking-wider text-primary/60">
                {t('products.features.kicker')}
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mt-2">
                {t('products.features.title')}
              </h2>
              <p className="mt-4 text-primary/60 max-w-3xl mx-auto">
                {t('products.features.subtitle')}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(Array.isArray(featureItems) ? featureItems : []).map((item, idx) => {
                const Icon = featureIcons[idx % featureIcons.length];
                return (
                  <div
                    key={idx}
                    className="group rounded-xl bg-secondary border border-accent/5 p-8 shadow-2xl shadow-primary/10 hover:-translate-y-0.5 transition-all duration-500"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 border border-accent/20 mb-6">
                      <Icon className="w-5 h-5 text-text-primary" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      {/* 6) PRICING */}
      <section id="pricing" className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-6 lg:px-12 relative">
          <RevealOnScroll>
            <div className="text-center mb-12">
              <div className="text-sm font-sans uppercase tracking-wider text-text-primary/70">
                {t('products.pricing.kicker')}
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-primary mt-2">
                {t('products.pricing.title')}
              </h2>
              <p className="mt-4 text-text-secondary max-w-3xl mx-auto">
                {t('products.pricing.subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {t('products.pricing.plans').map((plan, idx) => (
                <div
                  key={idx}
                  className={`relative rounded-xl border p-8 shadow-2xl transition-all duration-500 ${
                    plan.featured
                      ? 'bg-secondary border-accent/30 ring-1 ring-accent/20'
                      : 'bg-secondary border-accent/10'
                  }`}
                >
                  {plan.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-accent text-primary text-xs font-semibold tracking-wider uppercase">
                      {t('products.pricing.featuredBadge')}
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-text-primary">
                        {plan.name}
                      </h3>
                      <p className="mt-2 text-text-secondary/80">{plan.description}</p>
                    </div>
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10 border border-accent/20">
                      <CreditCard className="w-5 h-5 text-accent" />
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="text-4xl font-bold text-text-primary">
                      {plan.price}
                    </div>
                    <div className="mt-2 text-sm text-text-secondary/80">
                      {plan.billingNote}
                    </div>
                  </div>

                  <ul className="mt-8 space-y-3">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center">
                          <BadgeCheck className="w-4 h-4 text-accent" />
                        </div>
                        <span className="text-text-secondary">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={scrollToHomeContact}
                    className={`mt-10 w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded font-sans font-semibold text-sm uppercase tracking-wider transition-all ${
                      plan.featured
                        ? 'bg-accent text-primary hover:shadow-2xl'
                        : 'bg-accent/10 text-text-primary border border-accent/20 hover:bg-accent/15 hover:border-accent/40'
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 7) LIVE DEMO (optional) */}
      {hasLiveDemo && (
        <>
          <div className="h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
          <section className="relative py-24 bg-surface text-primary overflow-hidden">
            <div className="max-w-6xl mx-auto px-6 lg:px-12">
              <RevealOnScroll>
                <div className="rounded-xl bg-secondary border border-accent/5 p-10 md:p-12 shadow-2xl shadow-primary/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                  <div>
                    <div className="text-sm font-sans uppercase tracking-wider text-text-secondary/80">
                      {t('products.liveDemo.kicker')}
                    </div>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-text-primary mt-2">
                      {t('products.liveDemo.title')}
                    </h2>
                    <p className="mt-4 text-text-secondary max-w-2xl">
                      {t('products.liveDemo.subtitle')}
                    </p>
                  </div>

                  <a
                    href={liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-accent text-primary font-sans font-semibold text-sm uppercase tracking-wider rounded group overflow-hidden hover:shadow-2xl transition-all hover:transform hover:scale-[1.02]"
                  >
                    <span className="relative z-10">{t('products.liveDemo.cta')}</span>
                    <ArrowRight className="w-4 h-4 relative z-10" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer" />
                  </a>
                </div>
              </RevealOnScroll>
            </div>
          </section>
        </>
      )}

      <div className="h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      {/* 8) CONTACT CTA */}
      <section className="relative py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <RevealOnScroll>
            <div className="inline-flex items-center justify-center space-x-2 mb-6">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-accent/30" />
              <Sparkles className="w-5 h-5 text-text-primary/60" />
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-accent/30" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-text-primary mb-6">
              {t('products.contactCta.title')}
            </h2>
            <p className="text-xl text-text-secondary mb-10">
              {t('products.contactCta.subtitle')}
            </p>
            <button
              type="button"
              onClick={scrollToHomeContact}
              className="relative px-10 py-4 bg-accent text-primary font-sans font-semibold text-sm uppercase tracking-wider rounded group overflow-hidden hover:shadow-2xl transition-all hover:transform hover:scale-105"
            >
              <span className="relative z-10">{t('products.contactCta.cta')}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer" />
            </button>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}

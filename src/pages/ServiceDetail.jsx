import React from 'react';
import { useNavigate, useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Check,
  CheckCircle2,
  Cloud,
  Code,
  LineChart,
  MessageCircle,
  MonitorPlay,
  Phone,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import RevealOnScroll from '../components/RevealOnScroll';

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const yOffset = -80;
  const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
  window.scrollTo({ top: y, behavior: 'smooth' });
}

const serviceArtwork = {
  saas: { icon: Cloud, nodes: [Users, Server, CheckCircle2] },
  infrastructure: { icon: Server, nodes: [MonitorPlay, ShieldCheck, Check] },
  webdev: { icon: Code, nodes: [MonitorPlay, Phone, ArrowRight] },
  ai: { icon: Brain, nodes: [MessageCircle, Sparkles, Zap] },
  consulting: { icon: LineChart, nodes: [CheckCircle2, Users, ArrowRight] },
};

function ServiceArtwork({ serviceId }) {
  const artwork = serviceArtwork[serviceId];
  const MainIcon = artwork.icon;
  const positions = ['left-[1%] top-[24%]', 'right-[1%] top-[16%]', 'right-[10%] bottom-[4%]'];

  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[1.12] w-full max-w-[32rem]">
      <div className="absolute inset-5 rounded-[2rem] border border-white/10 bg-gradient-to-br from-secondary/30 via-white/[0.025] to-primary/80" />
      <div className="absolute inset-[18%] rounded-full border border-dashed border-accent/25" />
      <div className="absolute left-[24%] top-[30%] h-px w-[25%] rotate-[25deg] bg-gradient-to-r from-accent/70 to-transparent" />
      <div className="absolute right-[20%] top-[29%] h-px w-[24%] -rotate-[22deg] bg-gradient-to-r from-transparent to-accent/70" />
      <div className="absolute bottom-[22%] left-[42%] h-[20%] w-px rotate-[-18deg] bg-gradient-to-b from-accent/70 to-transparent" />

      <div className="absolute left-1/2 top-1/2 z-10 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[1.75rem] border border-accent/50 bg-accent/10 text-accent shadow-[0_0_48px_rgba(41,182,209,0.12)] md:h-32 md:w-32">
        <MainIcon className="h-14 w-14" strokeWidth={1.4} />
      </div>

      {artwork.nodes.map((NodeIcon, index) => (
        <div
          key={`${serviceId}-${index}`}
          className={`absolute z-20 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-primary/80 text-accent shadow-lg shadow-primary/25 backdrop-blur-sm md:h-16 md:w-16 ${positions[index]}`}
        >
          <NodeIcon className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1.6} />
        </div>
      ))}

      <div className="absolute bottom-[12%] left-[11%] h-2 w-2 rounded-full bg-accent" />
      <div className="absolute right-[19%] top-[9%] h-1.5 w-1.5 rounded-full bg-accent/70" />
    </div>
  );
}

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const supportedServices = ['saas', 'infrastructure', 'webdev', 'ai', 'consulting'];
  const features = t(`services.${serviceId}.features`);
  const processSteps = t(`services.${serviceId}.processSteps`);

  const scrollToHomeContact = () => {
    navigate('/contact');
    setTimeout(() => scrollToId('contact'), 150);
  };

  if (!supportedServices.includes(serviceId)) {
    return <Navigate to="/services" replace />;
  }

  const steps = Array.isArray(processSteps) ? processSteps : [];

  return (
    <div className="pt-20 bg-white text-primary">
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary to-background text-text-primary">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_38%,rgba(41,182,209,0.08)_38.2%,transparent_38.6%,transparent_68%,rgba(255,255,255,0.035)_68.2%,transparent_68.5%)]" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-12 md:gap-10 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:py-20">
          <RevealOnScroll>
            <div className="max-w-2xl">
              <Link
                to="/services"
                className="group mb-9 inline-flex items-center gap-2 rounded text-sm font-semibold text-text-secondary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                <span>{t('nav.solutions')}</span>
              </Link>

              <div className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase text-accent">
                <span className="h-px w-8 bg-accent" />
                <span>{t(`services.${serviceId}.name`)}</span>
              </div>

              <h1 className="font-serif text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
                {t(`services.${serviceId}.hero`)}
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary md:text-xl">
                {t(`services.${serviceId}.description`)}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={scrollToHomeContact}
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-bold text-primary transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  <span>{t('contact.cta')}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
                <a
                  href="https://wa.me/4917641527401"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-accent/55 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{t('contact.whatsappCta')}</span>
                </a>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={100}>
            <ServiceArtwork serviceId={serviceId} />
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-white py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <RevealOnScroll>
            <div className="mb-8 max-w-2xl">
              <p className="text-sm font-bold uppercase text-secondary">{t(`services.${serviceId}.name`)}</p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-primary md:text-4xl">
                {t('serviceDetail.featuresTitle')}
              </h2>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(Array.isArray(features) ? features : []).map((feature, index) => (
              <RevealOnScroll key={feature} delay={index * 35}>
                <article className="group flex h-full min-h-28 items-start gap-4 rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/70 hover:shadow-md">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-pale-blue text-accent transition-colors group-hover:bg-accent group-hover:text-primary">
                    <Check className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <p className="pt-1 text-base font-medium leading-relaxed text-primary">{feature}</p>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-pale-blue py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <RevealOnScroll>
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 text-sm font-bold uppercase text-secondary">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span>{t(`services.${serviceId}.name`)}</span>
              </div>
              <h2 className="font-serif text-3xl font-bold text-primary md:text-4xl">
                {t(`services.${serviceId}.process`)}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-primary/75">
                {t(`services.${serviceId}.processIntro`)}
              </p>
            </div>
          </RevealOnScroll>

          <div className="relative mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="absolute left-[10%] right-[10%] top-6 hidden h-px bg-accent/50 lg:block" aria-hidden="true" />
            {steps.map((step, index) => (
              <RevealOnScroll key={step.title} delay={index * 45}>
                <article className="relative h-full rounded-lg border border-primary/10 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-md">
                  <div className="relative z-10 mb-5 flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-pale-blue bg-accent text-sm font-extrabold text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px flex-1 bg-accent/35 lg:hidden" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-primary">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary/70">{step.description}</p>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-secondary to-primary py-14 text-white md:py-16">
        <div className="absolute -right-20 top-0 h-72 w-72 rounded-full border border-accent/15" aria-hidden="true" />
        <div className="absolute -right-8 top-12 h-48 w-48 rounded-full border border-white/10" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-7 px-6 md:flex-row md:items-center md:justify-between lg:px-12">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase text-accent">{t(`services.${serviceId}.name`)}</p>
            <h2 className="font-serif text-3xl font-bold text-white md:text-4xl">{t('contact.title')}</h2>
            <p className="mt-3 text-lg leading-relaxed text-text-secondary">{t('contact.description')}</p>
          </div>
          <button
            type="button"
            onClick={scrollToHomeContact}
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-accent px-7 py-3 text-sm font-bold text-primary transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            <span>{t('contact.cta')}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;

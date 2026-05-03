import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import emailjs from 'emailjs-com';
import { useLanguage } from '../contexts/LanguageContext';
import RevealOnScroll from '../components/RevealOnScroll';
import ServiceCard from '../components/ServiceCard';
import DynamicHeroBackground from '../components/DynamicHeroBackground';
import {
  AlertCircle,
  ArrowRight,
  Cloud,
  Code,
  Brain,
  Check,
  CheckCircle2,
  LineChart,
  Mail,
  Megaphone,
  MessageCircle,
  Palette,
  Phone,
  Camera,
  Send,
  Server,
  Sparkles,
} from 'lucide-react';
// import aboutImage from '../assets/logo.png';

const Home = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactEmail = 'info@innoware-it.de';
  const contactPhone = '+49 176 41527401';
  const whatsappUrl = 'https://wa.me/4917641527401';

  useEffect(() => {
    const sectionByPath = {
      '/services': 'solutions',
      '/creative': 'creative',
      '/infrastructure': 'infrastructure',
      '/products': 'products',
      '/about': 'about',
      '/contact': 'contact',
    };
    const sectionId = sectionByPath[location.pathname];

    if (!sectionId) return;

    const timeout = window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }, 100);

    return () => window.clearTimeout(timeout);
  }, [location.pathname]);

  const validateContactForm = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.name.trim()) {
      nextErrors.name = t('contact.form.errors.name');
    }

    if (!form.email.trim()) {
      nextErrors.email = t('contact.form.errors.email');
    } else if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = t('contact.form.errors.emailInvalid');
    }

    if (!form.message.trim()) {
      nextErrors.message = t('contact.form.errors.message');
    }

    return nextErrors;
  };

  const handleContactChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((current) => ({
        ...current,
        [name]: '',
      }));
    }
  };

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateContactForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: '', message: '' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      await emailjs.send(
        'service_jdxbgfz',
        'Innoware-Temp',
        {
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.company.trim(),
          message: form.message.trim(),
        },
        'kAkhq0mgLJ_-Dlm3M'
      );

      setForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
      });
      setErrors({});
      setStatus({ type: 'success', message: t('contact.form.success') });
    } catch (error) {
      setStatus({ type: 'error', message: t('contact.form.error') });
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = {
    solutions: [
      { key: 'saas', icon: Cloud, featured: true },
      { key: 'webdev', icon: Code, featured: true },
      { key: 'ai', icon: Brain, featured: false },
      { key: 'consulting', icon: LineChart, featured: false },
    ],
    creative: [
      { key: 'marketing', icon: Megaphone, featured: true },
      { key: 'design', icon: Palette, featured: false },
    ],
    infrastructure: [
      { key: 'storytelling', icon: Camera, featured: false },
      { key: 'infrastructure', icon: Server, featured: false },
    ],
  };

  return (
    <div id="top">
      <DynamicHeroBackground variant="default" particles={true}>
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="relative max-w-5xl mx-auto px-6 text-center">
            <RevealOnScroll>
              <div className="flex items-center justify-center mb-6 space-x-2">
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent/30" />
                <Sparkles className="w-5 h-5 text-text-primary/60" />
                <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent/30" />
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={100}>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary mb-6 leading-tight animate-slide-down">
                {t('hero.headline')}
              </h1>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
              <p className="text-xl md:text-2xl text-text-secondary mb-12 font-light leading-relaxed">
                {t('hero.subheadline')}
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={400}>
              <Link
                to="/contact"
                className="inline-block px-10 py-4 bg-accent text-primary font-sans font-semibold text-sm uppercase tracking-wider rounded group relative overflow-hidden hover:shadow-2xl transition-all hover:transform hover:scale-105"
              >
                <span className="relative z-10">{t('hero.cta')}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer" />
              </Link>
            </RevealOnScroll>
          </div>

          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-accent/30 rounded-full flex items-start justify-center p-2">
              <div className="w-1 h-3 bg-accent/50 rounded-full" />
            </div>
          </div>
        </section>
      </DynamicHeroBackground>

      <div className="h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <section id="solutions" className="relative py-32 bg-surface text-primary overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          <RevealOnScroll>
            <div className="text-center mb-20">
              <div className="inline-flex items-center justify-center space-x-2 mb-4">
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary/30" />
                <span className="text-sm font-sans text-primary uppercase tracking-wider">{t('nav.solutions')}</span>
                <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary/30" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
                {t('nav.solutions')}
              </h2>
              <p className="text-xl text-primary/60 font-light">
                {t('services.subtitle')}
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {services.solutions.map((service, index) => (
              <RevealOnScroll key={service.key} delay={index * 100}>
                <ServiceCard
                  serviceKey={service.key}
                  icon={service.icon}
                  featured={service.featured}
                />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <section id="creative" className="relative py-32 bg-surface text-primary overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          <RevealOnScroll>
            <div className="text-center mb-20">
              <div className="inline-flex items-center justify-center space-x-2 mb-4">
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary/30" />
                <span className="text-sm font-sans text-primary uppercase tracking-wider">{t('nav.creative')}</span>
                <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary/30" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
                {t('nav.creative')}
              </h2>
              <p className="text-xl text-primary/60 font-light">
                {t('services.subtitle')}
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.creative.map((service, index) => (
              <RevealOnScroll key={service.key} delay={index * 100}>
                <ServiceCard
                  serviceKey={service.key}
                  icon={service.icon}
                  featured={service.featured}
                />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <section id="infrastructure" className="relative py-32 bg-surface text-primary overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          <RevealOnScroll>
            <div className="text-center mb-20">
              <div className="inline-flex items-center justify-center space-x-2 mb-4">
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary/30" />
                <span className="text-sm font-sans text-primary/60 uppercase tracking-wider">{t('nav.infrastructure')}</span>
                <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary/30" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
                {t('nav.infrastructure')}
              </h2>
              <p className="text-xl text-primary/60 font-light">
                {t('services.subtitle')}
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.infrastructure.map((service, index) => (
              <RevealOnScroll key={service.key} delay={index * 100}>
                <ServiceCard
                  serviceKey={service.key}
                  icon={service.icon}
                  featured={service.featured}
                />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <section id="products" className="relative py-32 bg-surface text-primary overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          <RevealOnScroll>
            <div className="text-center mb-20">
              <div className="inline-flex items-center justify-center space-x-2 mb-4">
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary/30" />
                <span className="text-sm font-sans text-primary uppercase tracking-wider">{t('nav.products')}</span>
                <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary/30" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
                {t('products.title')}
              </h2>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <RevealOnScroll>
              <Link
                to="/products/lettercraft-3d"
                className="group relative block h-full overflow-hidden rounded-2xl border border-primary/10 bg-white p-8 shadow-lg shadow-primary/5 transition-all duration-500 hover:-translate-y-1 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary/40 to-transparent opacity-70" />
                <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-primary/5 blur-3xl" />

                <div className="relative z-10">
                  <div className="mb-7 flex items-start justify-between gap-5">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-text-primary shadow-lg shadow-primary/10 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                      <Sparkles className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-primary/10 bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary/55">
                      {t('products.homepageBadge')}
                    </span>
                  </div>

                  <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary/50">
                    {t('products.lettercraft3d.tagline')}
                  </p>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-primary mb-4">
                    {t('products.lettercraft3d.name')}
                  </h3>
                  <p className="text-primary/65 leading-relaxed">
                    {t('products.lettercraft3d.description')}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {(t('products.lettercraft3d.homepageHighlights') || []).slice(0, 3).map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-full bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary/70 ring-1 ring-primary/10"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold uppercase tracking-wider text-text-primary transition-all duration-300 group-hover:gap-4 group-hover:shadow-xl group-hover:shadow-primary/15">
                    <span>{t('products.homepageCta')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </RevealOnScroll>

            <RevealOnScroll delay={100}>
              <Link
                to="/products/ett"
                className="group relative block h-full overflow-hidden rounded-2xl border border-primary/10 bg-white p-8 shadow-lg shadow-primary/5 transition-all duration-500 hover:-translate-y-1 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary/40 to-transparent opacity-70" />
                <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-primary/5 blur-3xl" />

                <div className="relative z-10">
                  <div className="mb-7 flex items-start justify-between gap-5">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-text-primary shadow-lg shadow-primary/10 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                      <LineChart className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-primary/10 bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary/55">
                      {t('products.homepageBadge')}
                    </span>
                  </div>

                  <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary/50">
                    {t('products.ett.tagline')}
                  </p>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-primary mb-4">
                    {t('products.ett.name')}
                  </h3>
                  <p className="text-primary/65 leading-relaxed">
                    {t('products.ett.description')}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {(t('products.ett.homepageHighlights') || []).slice(0, 3).map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-full bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary/70 ring-1 ring-primary/10"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold uppercase tracking-wider text-text-primary transition-all duration-300 group-hover:gap-4 group-hover:shadow-xl group-hover:shadow-primary/15">
                    <span>{t('products.homepageCta')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <section id="about" className="relative py-32 bg-surface text-primary overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          <RevealOnScroll>
            <div className="grid grid-cols-1 lg:grid-cols-[1.03fr_0.97fr] gap-12 lg:gap-16 items-center">
              <div>
                <div className="inline-flex items-center space-x-3 mb-6">
                  <Sparkles className="w-5 h-5 text-primary/60" />
                  <div className="h-px w-16 bg-gradient-to-r from-primary/30 to-transparent" />
                </div>

                <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary tracking-tight">
                  {t('about.title')}
                </h2>

                <p className="mt-6 text-lg md:text-xl text-primary/65 leading-relaxed max-w-3xl">
                  {t('about.description')}
                </p>

                <div className="mt-10 grid grid-cols-3 gap-3 max-w-2xl">
                  {(t('about.stats') || []).map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-primary/10 bg-white/80 p-4 shadow-sm">
                      <div className="font-serif text-2xl md:text-3xl font-bold text-primary">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-xs md:text-sm text-primary/55">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(t('about.strengths') || []).map((item) => (
                    <div
                      key={item.title}
                      className="group rounded-2xl border border-primary/10 bg-white p-5 shadow-lg shadow-primary/5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-2xl"
                    >
                      <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/15">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-primary/65 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent blur-2xl" />
                <div className="relative rounded-3xl border border-primary/10 bg-white/65 backdrop-blur-md p-4 shadow-2xl shadow-primary/10">
                  <div className="overflow-hidden rounded-2xl border border-primary/10 bg-primary/5">
                    <img
                      src="/about-image.png"
                      alt={t('about.imageAlt')}
                      className="w-full h-auto rounded-xl object-cover"
                      loading="lazy"
                      width="1200"
                      height="900"
                    />
                  </div>
                  <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-primary/10 bg-white/90 p-5 shadow-xl shadow-primary/10 backdrop-blur">
                    <p className="text-sm font-semibold uppercase tracking-wider text-primary/50">
                      {t('about.visualBadge')}
                    </p>
                    <p className="mt-2 text-primary/75 leading-relaxed">
                      {t('about.visualText')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <section id="contact" className="relative py-32 bg-background overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          <RevealOnScroll>
            <div className="max-w-3xl mx-auto text-center mb-16">
              <div className="inline-flex items-center justify-center space-x-2 mb-6">
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-accent/30" />
                <Sparkles className="w-5 h-5 text-text-primary/60" />
                <div className="h-px w-8 bg-gradient-to-l from-transparent to-accent/30" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-text-primary mb-6">
                {t('contact.title')}
              </h2>
              <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
                {t('contact.description')}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-10 items-stretch">
              <div className="rounded-2xl border border-accent/10 bg-secondary/80 p-7 md:p-9 shadow-2xl shadow-primary/30 backdrop-blur">
                <div className="mb-8">
                  <p className="text-sm font-sans uppercase tracking-wider text-text-secondary mb-3">
                    {t('contact.info.kicker')}
                  </p>
                  <h3 className="font-serif text-3xl font-bold text-text-primary mb-4">
                    {t('contact.info.title')}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {t('contact.info.description')}
                  </p>
                </div>

                <div className="space-y-4">
                  <a
                    href={`mailto:${contactEmail}`}
                    className="group flex items-center gap-4 rounded-xl border border-accent/10 bg-background/50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-accent/10 focus:outline-none focus:ring-2 focus:ring-accent/50"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary transition-transform duration-300 group-hover:scale-105">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-text-secondary">{t('contact.info.email')}</span>
                      <span className="block font-medium text-text-primary">{contactEmail}</span>
                    </span>
                  </a>

                  <a
                    href="tel:+4917641527401"
                    className="group flex items-center gap-4 rounded-xl border border-accent/10 bg-background/50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-accent/10 focus:outline-none focus:ring-2 focus:ring-accent/50"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary transition-transform duration-300 group-hover:scale-105">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-text-secondary">{t('contact.info.phone')}</span>
                      <span className="block font-medium text-text-primary">{contactPhone}</span>
                    </span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300/40 hover:bg-emerald-400/15 focus:outline-none focus:ring-2 focus:ring-emerald-300/50"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-primary transition-transform duration-300 group-hover:scale-105">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-emerald-100/80">{t('contact.info.whatsapp')}</span>
                      <span className="block font-medium text-text-primary">{t('contact.whatsappCta')}</span>
                    </span>
                  </a>
                </div>

                <div className="mt-8 rounded-xl border border-accent/10 bg-accent/5 p-4 text-sm text-text-secondary">
                  {t('contact.info.responseNote')}
                </div>
              </div>

              <form
                onSubmit={handleContactSubmit}
                className="rounded-2xl border border-accent/10 bg-surface p-7 md:p-9 text-primary shadow-2xl shadow-primary/30"
                noValidate
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-primary">
                      {t('contact.form.nameLabel')}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleContactChange}
                      placeholder={t('contact.form.namePlaceholder')}
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-primary shadow-sm transition-all duration-300 placeholder:text-primary/35 focus:border-primary/30 focus:outline-none focus:ring-4 focus:ring-primary/10"
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-2 text-sm text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-primary">
                      {t('contact.form.emailLabel')}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleContactChange}
                      placeholder={t('contact.form.emailPlaceholder')}
                      required
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-primary shadow-sm transition-all duration-300 placeholder:text-primary/35 focus:border-primary/30 focus:outline-none focus:ring-4 focus:ring-primary/10"
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-2 text-sm text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="mb-2 block text-sm font-semibold text-primary">
                      {t('contact.form.phoneLabel')}
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleContactChange}
                      placeholder={t('contact.form.phonePlaceholder')}
                      className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-primary shadow-sm transition-all duration-300 placeholder:text-primary/35 focus:border-primary/30 focus:outline-none focus:ring-4 focus:ring-primary/10"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="mb-2 block text-sm font-semibold text-primary">
                      {t('contact.form.companyLabel')}
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={handleContactChange}
                      placeholder={t('contact.form.companyPlaceholder')}
                      className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-primary shadow-sm transition-all duration-300 placeholder:text-primary/35 focus:border-primary/30 focus:outline-none focus:ring-4 focus:ring-primary/10"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-primary">
                    {t('contact.form.messageLabel')}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleContactChange}
                    placeholder={t('contact.form.messagePlaceholder')}
                    rows={6}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="w-full resize-none rounded-xl border border-primary/10 bg-white px-4 py-3 text-primary shadow-sm transition-all duration-300 placeholder:text-primary/35 focus:border-primary/30 focus:outline-none focus:ring-4 focus:ring-primary/10"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-2 text-sm text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status.message && (
                  <div
                    className={`mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                      status.type === 'success'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-red-200 bg-red-50 text-red-700'
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 text-sm font-semibold uppercase tracking-wider text-text-primary shadow-xl shadow-primary/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                    <span>{isSubmitting ? t('contact.form.sending') : t('contact.form.submit')}</span>
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-50 px-7 py-4 text-sm font-semibold uppercase tracking-wider text-emerald-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-emerald-100 focus:outline-none focus:ring-4 focus:ring-emerald-500/20"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t('contact.whatsappCta')}</span>
                  </a>
                </div>
              </form>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
};

export default Home;

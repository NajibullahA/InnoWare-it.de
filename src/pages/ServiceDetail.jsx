import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, MessageCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import RevealOnScroll from '../components/RevealOnScroll';

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const yOffset = -80;
  const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
  window.scrollTo({ top: y, behavior: 'smooth' });
}

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const features = t(`services.${serviceId}.features`);
  const processSteps = t(`services.${serviceId}.processSteps`);

  const scrollToHomeContact = () => {
    navigate('/contact');
    setTimeout(() => scrollToId('contact'), 150);
  };

  return (
    <div className="pt-20 bg-surface text-primary">
      <section className="relative min-h-[62vh] flex items-center justify-center overflow-hidden bg-surface">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/15 to-transparent" />
          <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <RevealOnScroll>
            <Link
              to="/services"
              className="inline-flex items-center space-x-2 text-primary/55 hover:text-primary transition-colors mb-8 text-sm uppercase tracking-wider group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>{t('nav.solutions')}</span>
            </Link>

            <div className="flex items-center justify-center mb-6 space-x-2">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/30" />
              <Sparkles className="w-5 h-5 text-primary/55" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/30" />
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6 leading-tight">
              {t(`services.${serviceId}.hero`)}
            </h1>

            <p className="text-lg md:text-xl text-primary/65 font-light leading-relaxed max-w-4xl mx-auto">
              {t(`services.${serviceId}.description`)}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              <button
                type="button"
                onClick={scrollToHomeContact}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-wider text-text-primary shadow-xl shadow-primary/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-primary/20"
              >
                <span>{t('contact.cta')}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href="https://wa.me/4917641527401"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-50 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-emerald-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-emerald-100 focus:outline-none focus:ring-4 focus:ring-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t('contact.whatsappCta')}</span>
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

      <section className="relative py-24 bg-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-6 lg:px-12 relative">
          <RevealOnScroll>
            <div className="inline-flex items-center justify-center space-x-2 mb-8 w-full">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/15" />
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary whitespace-nowrap">
                {t('serviceDetail.featuresTitle')}
              </h2>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/15" />
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {(Array.isArray(features) ? features : []).map((feature, index) => (
              <RevealOnScroll key={index} delay={index * 50}>
                <div className="group flex items-start space-x-4 rounded-xl border border-primary/10 bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:bg-white hover:shadow-xl">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-text-primary flex items-center justify-center mt-0.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Check className="w-4 h-4" />
                  </div>
                  <p className="text-primary/70 leading-relaxed group-hover:text-primary transition-colors">{feature}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

      <section className="relative py-24 bg-surface overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 lg:px-12 relative">
          <RevealOnScroll>
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center justify-center space-x-2 mb-8">
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary/30" />
                <Sparkles className="w-5 h-5 text-primary/55" />
                <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary/30" />
              </div>

              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-5">
                {t(`services.${serviceId}.process`)}
              </h2>

              <p className="text-primary/65 text-lg md:text-xl leading-relaxed">
                {t(`services.${serviceId}.processIntro`)}
              </p>
            </div>
          </RevealOnScroll>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {(Array.isArray(processSteps) ? processSteps : []).map((step, index) => (
              <RevealOnScroll key={step.title} delay={index * 75}>
                <div className="group h-full rounded-2xl border border-primary/10 bg-white p-7 shadow-lg shadow-primary/5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-2xl">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-semibold text-text-primary shadow-sm">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-primary/15 to-transparent" />
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-primary mb-3">
                    {step.title}
                  </h3>
                  <p className="text-primary/65 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="h-1 bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

      <section className="relative py-24 bg-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <RevealOnScroll>
            <div className="inline-flex items-center justify-center space-x-2 mb-6">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary/30" />
              <Sparkles className="w-5 h-5 text-primary/55" />
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary/30" />
            </div>

            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-6">
              {t('contact.title')}
            </h2>
            <p className="text-xl text-primary/65 mb-10">
              {t('contact.description')}
            </p>
            <button
              type="button"
              onClick={scrollToHomeContact}
              className="group relative inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-10 py-4 text-sm font-semibold uppercase tracking-wider text-text-primary shadow-xl shadow-primary/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-primary/20"
            >
              <span className="relative z-10">{t('contact.cta')}</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;

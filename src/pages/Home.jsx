import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import emailjs from 'emailjs-com';
import { useLanguage } from '../contexts/LanguageContext';
import RevealOnScroll from '../components/RevealOnScroll';
import HomeSections from '../components/HomeSections';
import ContactMap from '../components/ContactMap';
import { CONTACT_PHONES, WHATSAPP_URL } from '../contact';
import { preferredScrollBehavior } from '../components/scrollBehavior';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';

const Home = () => {
  const { t, language } = useLanguage();
  const location = useLocation();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    source: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactEmail = 'info@innoware-it.de';

  useEffect(() => {
    setErrors({});
  }, [language]);

  useEffect(() => {
    const sectionByPath = {
      '/services': 'solutions',
      '/products': 'products',
      '/about': 'about',
      '/contact': 'contact',
    };
    const sectionId = sectionByPath[location.pathname];

    if (!sectionId || location.hash) return;

    const timeout = window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: preferredScrollBehavior() });
    }, 100);

    return () => window.clearTimeout(timeout);
  }, [location.pathname, location.hash]);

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

    if (!form.source) {
      nextErrors.source = t('contact.form.errors.source');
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
          source: t(`contact.form.sourceOptions.${form.source}`),
          message: form.message.trim(),
        },
        'kAkhq0mgLJ_-Dlm3M'
      );

      setForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        source: '',
        message: '',
      });
      setErrors({});
      setStatus({ type: 'success', message: 'success' });
    } catch (error) {
      setStatus({ type: 'error', message: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="top">
      <HomeSections />

      <section id="contact" className="relative py-20 md:py-24 bg-background overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 max-w-[75%] sm:max-w-none h-96 bg-accent/3 rounded-full blur-3xl" />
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
              <h3 className="mt-8 text-xl font-bold">{t('serviceArea.title')}</h3>
              <p className="mt-3 text-lg leading-relaxed text-white/85">{t('serviceArea.description')}</p>
              <a href="#contact-form" className="site-button site-button-primary mt-7">{t('contact.cta')}</a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-10 items-stretch">
              <div className="rounded-2xl border border-accent/10 bg-white/5 p-7 md:p-9 shadow-2xl shadow-primary/30 backdrop-blur">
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

                  <div
                    className="group flex items-center gap-4 rounded-xl border border-accent/10 bg-background/50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-accent/10 focus:outline-none focus:ring-2 focus:ring-accent/50"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary transition-transform duration-300 group-hover:scale-105">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-text-secondary">{t('contact.info.phone')}</span>
                      {CONTACT_PHONES.map((phone) => (
                        <a key={phone} className="block font-medium text-text-primary hover:text-accent" href={`tel:${phone.replace(/\s/g, '')}`}>
                          {phone}
                        </a>
                      ))}
                    </span>
                  </div>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-xl border border-accent/25 bg-accent/10 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/15 focus:outline-none focus:ring-2 focus:ring-accent/50"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary transition-transform duration-300 group-hover:scale-105">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-accent">{t('contact.info.whatsapp')}</span>
                      <span className="block font-medium text-text-primary">{t('contact.whatsappCta')}</span>
                    </span>
                  </a>
                </div>

                <ContactMap />
              </div>

              <form
                id="contact-form"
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
                      className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-primary shadow-sm transition-all duration-300 placeholder:text-primary/65 focus:border-primary/30 focus:outline-none focus:ring-4 focus:ring-primary/10"
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-2 text-sm font-semibold text-primary">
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
                      className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-primary shadow-sm transition-all duration-300 placeholder:text-primary/65 focus:border-primary/30 focus:outline-none focus:ring-4 focus:ring-primary/10"
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-2 text-sm font-semibold text-primary">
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
                      className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-primary shadow-sm transition-all duration-300 placeholder:text-primary/65 focus:border-primary/30 focus:outline-none focus:ring-4 focus:ring-primary/10"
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
                      className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-primary shadow-sm transition-all duration-300 placeholder:text-primary/65 focus:border-primary/30 focus:outline-none focus:ring-4 focus:ring-primary/10"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="contact-source" className="mb-2 block text-sm font-semibold text-primary">
                    {t('contact.form.sourceLabel')}
                  </label>
                  <select
                    id="contact-source"
                    name="source"
                    value={form.source}
                    onChange={handleContactChange}
                    required
                    aria-invalid={Boolean(errors.source)}
                    aria-describedby={errors.source ? 'contact-source-error' : undefined}
                    className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-primary shadow-sm transition-all duration-300 focus:border-primary/30 focus:outline-none focus:ring-4 focus:ring-primary/10"
                  >
                    <option value="">{t('contact.form.sourcePlaceholder')}</option>
                    {Object.entries(t('contact.form.sourceOptions')).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                  {errors.source && <p id="contact-source-error" className="mt-2 text-sm font-semibold text-primary">{errors.source}</p>}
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
                    className="w-full resize-none rounded-xl border border-primary/10 bg-white px-4 py-3 text-primary shadow-sm transition-all duration-300 placeholder:text-primary/65 focus:border-primary/30 focus:outline-none focus:ring-4 focus:ring-primary/10"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-2 text-sm font-semibold text-primary">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status.message && (
                  <div
                    className={`mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                      status.type === 'success'
                        ? 'border-accent/30 bg-pale-blue text-primary'
                        : 'border-primary/30 bg-pale-blue text-primary'
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{t(`contact.form.${status.message}`)}</span>
                  </div>
                )}

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative inline-flex items-center justify-center gap-2 rounded-md bg-accent px-7 py-4 text-sm font-semibold uppercase tracking-wider text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-white focus:outline-none focus:ring-4 focus:ring-accent/25 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                    <span>{isSubmitting ? t('contact.form.sending') : t('contact.form.submit')}</span>
                  </button>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary/20 bg-white px-7 py-4 text-sm font-semibold uppercase tracking-wider text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-pale-blue focus:outline-none focus:ring-4 focus:ring-accent/25"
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

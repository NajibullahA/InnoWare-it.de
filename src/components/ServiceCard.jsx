import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const ServiceCard = ({ serviceKey, icon: Icon, featured = false }) => {
  const { t } = useLanguage();
  const highlights = t(`services.${serviceKey}.cardHighlights`);

  return (
    <article
      className={`group relative h-full overflow-hidden rounded-2xl border border-primary/10 bg-white p-7 shadow-lg shadow-primary/5 transition-all duration-500 hover:-translate-y-1 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10 ${
        featured ? 'md:col-span-2 lg:col-span-1' : ''
      }`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary/40 to-transparent opacity-70" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-primary/5 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10">
        <div className="mb-7 flex items-start justify-between gap-5">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-text-primary shadow-lg shadow-primary/10 transition-all duration-300 group-hover:-rotate-3 group-hover:scale-105">
            <Icon
              className="h-7 w-7"
              strokeWidth={1.6}
            />
          </div>
          <span className="rounded-full border border-primary/10 bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary/55">
            {featured ? t('services.cardBadgeFeatured') : t('services.cardBadge')}
          </span>
        </div>

        <h3 className="font-serif mb-4 text-2xl md:text-3xl font-bold text-primary transition-colors duration-300 group-hover:text-primary">
          {t(`services.${serviceKey}.name`)}
        </h3>

        <p className="mb-6 text-primary/65 leading-relaxed">
          {t(`services.${serviceKey}.summary`)}
        </p>

        {Array.isArray(highlights) && (
          <div className="mb-7 flex flex-wrap gap-2">
            {highlights.slice(0, 3).map((highlight) => (
              <span
                key={highlight}
                className="rounded-full bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary/70 ring-1 ring-primary/10"
              >
                {highlight}
              </span>
            ))}
          </div>
        )}

        <Link
          to={`/services/${serviceKey}`}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold uppercase tracking-wider text-text-primary transition-all duration-300 hover:gap-4 hover:shadow-xl hover:shadow-primary/15 focus:outline-none focus:ring-4 focus:ring-primary/15"
        >
          <span>{t('services.viewDetails')}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
};

export default ServiceCard;

import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const ServiceCard = ({ serviceKey, icon: Icon, isSelected, onSelect, variant = 'card' }) => {
  const { t } = useLanguage();
  const isAccordion = variant === 'accordion';
  const panelId = `service-preview-${serviceKey}`;

  if (isAccordion) {
    const details = t(`services.${serviceKey}.detail`);

    return (
      <article>
        <button
          type="button"
          aria-expanded={isSelected}
          aria-controls={panelId}
          onClick={onSelect}
          className={`flex min-h-16 w-full items-center gap-3 border-l-4 px-4 py-3 text-left text-primary transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${isSelected ? 'border-accent bg-pale-blue' : 'border-transparent bg-white hover:bg-pale-blue/60'}`}
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent/15 text-primary">
            <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1 text-base font-semibold leading-snug">
            {t(`services.${serviceKey}.name`)}
          </span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-accent transition-transform duration-200 ${isSelected ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>

        <div
          id={panelId}
          aria-hidden={!isSelected}
          className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${isSelected ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-accent/20 bg-white px-4 pb-4 pt-3 pl-16">
              <h3 className="text-sm font-bold text-primary">{details.introTitle}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-primary/70">{details.intro}</p>
              <Link
                to={`/services/${serviceKey}`}
                tabIndex={isSelected ? 0 : -1}
                className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-accent/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span>{t('services.viewDetails')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onSelect}
      onFocus={onSelect}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') onSelect();
      }}
      className={`group relative flex h-full min-h-44 w-full flex-col items-start rounded-lg border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
        isSelected
          ? 'border-accent bg-primary text-text-primary shadow-md'
          : 'border-primary/10 bg-white text-primary hover:-translate-y-0.5 hover:border-accent hover:bg-primary hover:text-text-primary hover:shadow-md'
      }`}
    >
      <span className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md ${isSelected ? 'bg-accent/15 text-accent' : 'bg-pale-blue text-secondary group-hover:bg-white/10 group-hover:text-accent'}`}>
        <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="text-base font-bold leading-snug">
          {t(`services.${serviceKey}.name`)}
      </span>
      <span className={`mt-2 text-sm leading-relaxed ${isSelected ? 'text-text-secondary' : 'text-primary/65 group-hover:text-text-secondary'}`}>
        {t(`services.${serviceKey}.summary`)}
      </span>
    </button>
  );
};

export default ServiceCard;

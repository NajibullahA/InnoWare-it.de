import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Impressum = () => {
  const { t } = useLanguage();

  return (
    <div className="pt-20">
      <div className="max-w-4xl mx-auto px-6 py-16 bg-surface text-primary">
        <h1 className="text-3xl font-serif font-bold mb-8">
          {t('impressum.title')}
        </h1>

        <div className="space-y-6 text-primary/70 leading-relaxed">
          <p className="text-primary/80">{t('impressum.company')}</p>
          <p>{t('impressum.owner')}</p>
          <p>{t('impressum.legalForm')}</p>
          <p>{t('impressum.address')}</p>
          <p>
            {t('impressum.labels.email')}
            {': '}
            <a
              className="text-primary hover:text-primary/90 underline underline-offset-4"
              href={`mailto:${t('impressum.email')}`}
            >
              {t('impressum.email')}
            </a>
            {' · '}
            {t('impressum.labels.phone')}
            {': '}
            <a
              className="text-primary hover:text-primary/90 underline underline-offset-4"
              href={`tel:${String(t('impressum.phone')).replace(/\s/g, '')}`}
            >
              {t('impressum.phone')}
            </a>
          </p>
          <p>{t('impressum.vat')}</p>
          <p>{t('impressum.responsible')}</p>
        </div>
      </div>
    </div>
  );
};

export default Impressum;

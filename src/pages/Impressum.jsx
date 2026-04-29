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
          <p>{t('impressum.company')}</p>
          <p>{t('impressum.address')}</p>
          <p>{t('impressum.contact')}</p>
          <p>{t('impressum.vat')}</p>
        </div>
      </div>
    </div>
  );
};

export default Impressum;

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Datenschutz = () => {
  const { t } = useLanguage();

  return (
    <div className="pt-20">
      <div className="max-w-4xl mx-auto px-6 py-16 bg-surface text-primary">
        <h1 className="text-3xl font-serif font-bold mb-8">
          {t('privacy.title')}
        </h1>

        <div className="space-y-6 text-primary/70 leading-relaxed">
          <p>{t('privacy.intro')}</p>
          <p>{t('privacy.hosting')}</p>
          <p>{t('privacy.data')}</p>
          <p>{t('privacy.tracking')}</p>
          <p>
            {t('privacy.contact')}{' '}
            <a
              className="text-primary hover:text-primary/90 underline underline-offset-4"
              href={`mailto:${t('privacy.email')}`}
            >
              {t('privacy.email')}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Datenschutz;

import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n/translations';
import { languageForPath, localizedPath, withoutLanguage } from '../routes';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children, initialLanguage }) => {
  const [language, setLanguageState] = useState(() => initialLanguage || languageForPath(window.location.pathname));

  useEffect(() => {
    const syncLanguage = () => setLanguageState(languageForPath(window.location.pathname));
    window.addEventListener('popstate', syncLanguage);
    return () => window.removeEventListener('popstate', syncLanguage);
  }, []);

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[language];

    for (const k of keys) {
      value = value?.[k];
    }

    return value || key;
  };

  const setLanguage = (next) => {
    if (next !== 'de' && next !== 'en') throw new Error(`Unsupported language: ${next}`);
    const { pathname, search, hash } = window.location;
    window.history.pushState(window.history.state, '', `${localizedPath(withoutLanguage(pathname), next)}${search}${hash}`);
    setLanguageState(next);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };
  const toggleLanguage = () => setLanguage(language === 'de' ? 'en' : 'de');

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

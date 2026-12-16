import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { CONTACT_PHONES } from '../contact';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-white/15 bg-background text-white">
      <div className="site-container py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div><p className="text-xl font-bold">InnoWare IT Services</p><p className="mt-4 text-white/75">{t('impressum.address')}</p><p className="mt-1 text-white/75">{t('home.location')}</p><a className="mt-3 block text-white/75 hover:text-accent" href={`mailto:${t('impressum.email')}`}>{t('impressum.email')}</a>{CONTACT_PHONES.map(phone => <a key={phone} className="mt-2 block text-white/75 hover:text-accent" href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>)}</div>
          <div><h2 className="font-semibold">{t('footer.services')}</h2><ul className="mt-4 space-y-3 text-sm text-white/75">{['saas', 'infrastructure', 'webdev', 'ai', 'consulting'].map(key => <li key={key}><Link className="hover:text-accent" to={`/services/${key}`}>{t(`services.${key}.name`)}</Link></li>)}</ul></div>
          <div><h2 className="font-semibold">{t('footer.products')}</h2><ul className="mt-4 space-y-3 text-sm text-white/75"><li><Link className="hover:text-accent" to="/products/lettercraft-3d">LetterCraft 3D</Link></li><li><Link className="hover:text-accent" to="/products/ett">ETT</Link></li></ul></div>
          <div><h2 className="font-semibold">{t('home.company')}</h2><ul className="mt-4 space-y-3 text-sm text-white/75"><li><Link className="hover:text-accent" to="/about">{t('nav.about')}</Link></li><li><Link className="hover:text-accent" to="/careers">{t('nav.careers')}</Link></li><li><Link className="hover:text-accent" to="/#technologies">{t('nav.technologies')}</Link></li><li><Link className="hover:text-accent" to="/contact">{t('nav.contact')}</Link></li></ul></div>
          <div><h2 className="font-semibold">{t('home.legal')}</h2><ul className="mt-4 space-y-3 text-sm text-white/75"><li><Link className="hover:text-accent" to="/impressum">{t('footer.impressum')}</Link></li><li><Link className="hover:text-accent" to="/datenschutz">{t('footer.privacy')}</Link></li></ul></div>
        </div>
        <p suppressHydrationWarning className="mt-14 border-t border-white/15 pt-6 text-sm text-white/75">© {new Date().getFullYear()} InnoWare IT Services. {t('footer.rights')}.</p>
      </div>
    </footer>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import logo from '../assets/logo.png';
import { preferredScrollBehavior } from './scrollBehavior';

export default function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = event => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const items = [
    { key: 'solutions', path: '/services', id: 'solutions' },
    { key: 'technologies', path: '/#technologies', id: 'technologies' },
    { key: 'products', path: '/products', id: 'products' },
    { key: 'about', path: '/about' },
    { key: 'careers', path: '/careers' },
    { key: 'contact', path: '/contact', id: 'contact' },
  ];
  const select = (item) => {
    setOpen(false);
    if ((item.key === 'about' || item.key === 'careers') && pathname === item.path) {
      window.scrollTo({ top: 0, behavior: preferredScrollBehavior() });
    } else if (pathname === item.path || (item.key === 'technologies' && pathname === '/')) {
      document.getElementById(item.id)?.scrollIntoView({ behavior: preferredScrollBehavior() });
    }
  };
  const languageButton = (
    <button type="button" onClick={toggleLanguage} className="min-h-11 rounded px-3 font-semibold text-white hover:text-accent" aria-label={language === 'de' ? t('nav.switchToEnglish') : t('nav.switchToGerman')}>
      {language === 'de' ? 'EN' : 'DE'}
    </button>
  );

  return (
    <header className={`fixed inset-x-0 top-0 z-50 bg-background text-white transition-shadow ${scrolled ? 'shadow-lg' : ''}`}>
      <nav className="site-container" aria-label={t('seo.primaryNavigation')}>
        <div className="flex h-20 items-center justify-between gap-5">
          <Link to="/" onClick={() => { setOpen(false); if (pathname === '/') window.scrollTo({ top: 0, behavior: preferredScrollBehavior() }); }} aria-label="InnoWare IT Services" className="overflow-hidden rounded bg-white">
            <img src={logo} alt="InnoWare IT Services" className="h-16 w-16 object-contain" width="64" height="64" />
          </Link>
          <div className="hidden items-center gap-1 lg:flex">
            {items.map((item) => (
              <Link key={item.key} to={item.path} onClick={() => select(item)} aria-current={pathname === item.path ? 'page' : undefined}
                className={item.key === 'contact' ? 'site-button site-button-primary ml-3' : `rounded px-3 py-3 text-sm font-medium hover:text-accent ${pathname === item.path ? 'text-accent' : 'text-white'}`}>
                {t(`nav.${item.key}`)}
              </Link>
            ))}
            {languageButton}
          </div>
          <button ref={menuButtonRef} type="button" onClick={() => setOpen(!open)} className="rounded p-3 lg:hidden" aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')} aria-expanded={open} aria-controls="mobile-menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && <div id="mobile-menu" className="border-t border-white/20 pb-5 lg:hidden">
          {items.map((item) => <Link key={item.key} to={item.path} onClick={() => select(item)} className="block rounded px-3 py-3 font-medium hover:bg-white/10">{t(`nav.${item.key}`)}</Link>)}
          {languageButton}
        </div>}
      </nav>
    </header>
  );
}

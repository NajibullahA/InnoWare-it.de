import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logo from "../assets/logo.png";
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  const navigate = useNavigate();
  const location = useLocation();
  const isServicePage = location.pathname.startsWith('/services/');
  const forceDarkHeader = location.pathname === '/products/ett';
  const useLightHeader = isServicePage;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id, path = '/') => {
    const scroll = () => {
      const el = document.getElementById(id);
      if (el) {
        const yOffset = -80; // navbar height offset
        const y =
          el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    };

    if (location.pathname !== path) {
      navigate(path);
      setTimeout(scroll, 150);
    } else {
      scroll();
    }

    setMobileMenuOpen(false);
  };

  const navItems = [
    { key: 'solutions', id: 'solutions', path: '/services' },
    { key: 'products', id: 'products', path: '/products' },
    { key: 'about', id: 'about', path: '/about' },
    { key: 'contact', id: 'contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        useLightHeader
          ? 'bg-surface/95 text-primary border-b border-primary/10 shadow-sm backdrop-blur-md'
          : forceDarkHeader
          ? 'bg-background/95 backdrop-blur-md shadow-xl'
          : scrolled
          ? 'bg-background/95 backdrop-blur-md shadow-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12" aria-label={t('seo.primaryNavigation')}>
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => scrollToSection('top', '/')}
            className={`flex items-center gap-3 focus:outline-none focus-visible:ring-2 rounded ${
              useLightHeader
                ? 'text-primary focus-visible:ring-primary/30'
                : 'text-text-primary focus-visible:ring-accent/40'
            }`}
            aria-label="InnoWare Home"
          >
            <img
              src={logo}
              alt="InnoWare Logo"
              className="h-14 md:h-16 w-auto"
              width="64"
              height="64"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.key}
                to={item.path}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection(item.id, item.path);
                }}
                className={`px-3 py-2 text-sm uppercase tracking-wider transition ${
                  useLightHeader
                    ? 'text-primary/60 hover:text-primary'
                    : 'text-text-secondary hover:text-text-primary'
                } rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current`}
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}

            <button
              onClick={toggleLanguage}
              className={`ml-6 px-4 py-2 text-sm rounded transition ${
                useLightHeader
                  ? 'text-primary border border-primary/20 hover:border-primary/50'
                  : 'text-text-primary border border-accent/30 hover:border-accent/60'
              } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current`}
              aria-label={language === 'de' ? t('nav.switchToEnglish') : t('nav.switchToGerman')}
            >
              {language === 'de' ? 'EN' : 'DE'}
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden rounded p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current ${useLightHeader ? 'text-primary' : 'text-text-primary'}`}
            aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className={`lg:hidden border-t ${
            useLightHeader
              ? 'bg-surface border-primary/10'
              : 'bg-background border-accent/10'
          }`}
        >
          <div className="px-6 py-6 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.key}
                to={item.path}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection(item.id, item.path);
                }}
                className={`block w-full text-left uppercase tracking-wider transition ${
                  useLightHeader
                    ? 'text-primary/60 hover:text-primary'
                    : 'text-text-secondary hover:text-text-primary'
                } rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current`}
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}

            <button
              onClick={() => {
                toggleLanguage();
                setMobileMenuOpen(false);
              }}
              className={`w-full mt-4 px-4 py-2 rounded ${
                useLightHeader
                  ? 'text-primary border border-primary/20'
                  : 'text-text-primary border border-accent/30'
              } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current`}
              aria-label={language === 'de' ? t('nav.switchToEnglish') : t('nav.switchToGerman')}
            >
              {language === 'de' ? 'EN' : 'DE'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

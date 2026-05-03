import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-surface border-t border-primary/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">

          {/* Company name */}
          <div className="text-2xl font-serif font-bold text-primary">
            InnoWare IT Services
          </div>

          {/* Footer links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-primary/60">
            <Link
              to="/services"
              className="hover:text-primary transition-colors"
            >
              {t('footer.services')}
            </Link>

            <Link
              to="/products"
              className="hover:text-primary transition-colors"
            >
              {t('footer.products')}
            </Link>

            <Link
              to="/contact"
              className="hover:text-primary transition-colors"
            >
              {t('footer.contact')}
            </Link>

            <Link
              to="/impressum"
              className="hover:text-primary transition-colors"
            >
              {t('footer.impressum')}
            </Link>

            <Link
              to="/datenschutz"
              className="hover:text-primary transition-colors"
            >
              {t('footer.privacy')}
            </Link>
          </div>

          {/* Copyright */}
          <div className="text-sm text-primary/50">
            © {new Date().getFullYear()} InnoWare IT Services. {t('footer.rights')}.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

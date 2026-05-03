import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToHash() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    const sectionRoutes = new Set([
      '/services',
      '/creative',
      '/infrastructure',
      '/products',
      '/about',
      '/contact',
    ]);

    if (hash) {
      const el = document.getElementById(hash.substring(1));
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
      return;
    }

    if (sectionRoutes.has(pathname)) return;

    window.setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }, 0);
  }, [hash, pathname]);

  return null;
}

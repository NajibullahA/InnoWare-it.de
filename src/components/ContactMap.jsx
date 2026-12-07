import React, { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { MAP_EMBED_URL } from '../map';

export default function ContactMap() {
  const { t } = useLanguage();
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef(null);

  useEffect(() => {
    if (loaded) frameRef.current?.focus();
  }, [loaded]);

  return <div className="mt-8 overflow-hidden rounded-xl border border-white/20 bg-background">
    {loaded ? (
      <iframe ref={frameRef} src={MAP_EMBED_URL} title={t('map.title')} loading="lazy"
        referrerPolicy="no-referrer-when-downgrade" allowFullScreen
        className="block h-72 w-full border-0" />
    ) : (
      <div className="flex min-h-72 flex-col items-start justify-center p-6">
        <MapPin aria-hidden="true" className="mb-4 text-accent" size={28} />
        <p className="font-semibold">{t('seo.organization.name')}</p>
        <p className="mt-1 text-white/85">{t('impressum.address')}</p>
        <p className="mt-4 text-sm text-white/85">{t('map.note')}</p>
        <button type="button" onClick={() => setLoaded(true)} className="site-button site-button-primary mt-5">{t('map.load')}</button>
      </div>
    )}
  </div>;
}

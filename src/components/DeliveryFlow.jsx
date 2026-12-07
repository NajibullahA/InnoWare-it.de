import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Code, Compass, LifeBuoy, Rocket } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const stages = [
  { icon: Compass, service: 'consulting', technologies: ['TypeScript', 'GraphQL'] },
  { icon: CheckCircle2, service: 'consulting', technologies: ['React', 'NestJS'] },
  { icon: Code, service: 'webdev', technologies: ['React', 'TypeScript', 'Symfony'] },
  { icon: Rocket, service: 'saas', technologies: ['Docker', 'Firebase'] },
  { icon: LifeBuoy, service: 'infrastructure', technologies: ['Docker', 'Kubernetes'] },
];

export default function DeliveryFlow() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [pageVisible, setPageVisible] = useState(false);
  const ref = useRef(null);
  const copy = t('deliveryFlow');
  const playing = visible && pageVisible && !hovered && !focused && !reducedMotion;

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(motion.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    motion.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 })
      : null;
    if (observer && ref.current) observer.observe(ref.current);
    return () => {
      motion.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => setActive(current => (current + 1) % stages.length), 7000);
    return () => window.clearInterval(interval);
  }, [playing]);

  return <div ref={ref} className="delivery-flow" data-playing={playing}
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <h3 className="text-xl font-bold text-white">{copy.title}</h3>
    <ol className="delivery-flow-stages mt-6">
      {stages.map(({ icon: Icon }, index) => <li key={copy.stages[index].title}>
        <button type="button" className="delivery-flow-button" aria-expanded={active === index}
          aria-controls="delivery-flow-details" onClick={() => setActive(index)}>
          <span className="delivery-flow-icon" aria-hidden="true"><Icon size={20} /></span>
          <span>{copy.stages[index].title}</span>
        </button>
      </li>)}
    </ol>
    <div id="delivery-flow-details" className="mt-7 rounded-xl border border-white/15 bg-white/5 p-5 md:p-6">
      <h4 className="text-lg font-bold text-white">{copy.stages[active].title}</h4>
      <p className="mt-2 text-white/85">{copy.stages[active].description}</p>
      <p className="mt-4 text-sm font-semibold text-white/85">{copy.relatedService}</p>
      <Link to={`/services/${stages[active].service}`} className="mt-1 inline-block min-h-11 py-2 font-semibold text-white underline underline-offset-4 hover:text-accent">{t(`services.${stages[active].service}.name`)}</Link>
      <p className="mt-2 text-sm font-semibold text-white/85">{copy.technologies}</p>
      <Link to="/#technologies" className="mt-1 inline-block min-h-11 py-2 text-white underline underline-offset-4 hover:text-accent">{stages[active].technologies.join(' · ')}</Link>
    </div>
  </div>;
}

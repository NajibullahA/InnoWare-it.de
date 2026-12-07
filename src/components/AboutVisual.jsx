import React, { useEffect, useId, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const badges = [
  { name: 'React', icon: 'react', target: 'dashboard', left: '18%', top: '12%' },
  { name: 'TypeScript', icon: 'typescript', target: 'code', left: '51%', top: '10%' },
  { name: 'NestJS', icon: 'nestjs', target: 'cloud', left: '84%', top: '15%' },
  { name: 'Python', icon: 'python', target: 'chat', left: '12%', top: '54%' },
  { name: 'GraphQL', icon: 'graphql', target: 'dashboard', left: '87%', top: '49%' },
  { name: 'React Native', icon: 'react', target: 'mobile', left: '25%', top: '89%' },
  { name: 'Docker', icon: 'docker', target: 'cloud', left: '78%', top: '88%' },
];

export default function AboutVisual() {
  const { t } = useLanguage();
  const visualId = useId();
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [focused, setFocused] = useState(null);
  const [selected, setSelected] = useState(null);
  const active = focused || hovered || badges.find(badge => badge.name === selected)?.target;

  useEffect(() => {
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 })
      : null;
    if (observer && ref.current) observer.observe(ref.current);
    return () => {
      document.removeEventListener('visibilitychange', updateVisibility);
      observer?.disconnect();
    };
  }, []);

  return <div ref={ref} className="about-visual" data-playing={visible && pageVisible} data-active={active || ''}>
    <div role="img" aria-label={t('about.imageAlt')}>
      <svg aria-hidden="true" className="about-visual-scene" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`${visualId}-background`} x2="1" y2="1">
            <stop stopColor="var(--navy)" />
            <stop offset="1" stopColor="var(--navy-mid)" />
          </linearGradient>
          <pattern id={`${visualId}-grid`} width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="var(--white)" opacity=".15" />
          </pattern>
        </defs>
        <rect width="800" height="600" fill={`url(#${visualId}-background)`} />
        <rect width="800" height="600" fill={`url(#${visualId}-grid)`} />
        <g fill="none" stroke="var(--accent)" strokeWidth="2" opacity=".45">
          <path d="M145 73 L230 145 M408 60 L344 176 M672 90 L635 170 M95 324 L168 324 M695 295 L613 295 M200 534 L245 475 M624 528 L616 442" />
        </g>
        <circle className="about-visual-pulse about-visual-pulse-one" cx="145" cy="73" r="4" fill="var(--accent)" />
        <circle className="about-visual-pulse about-visual-pulse-two" cx="95" cy="324" r="4" fill="var(--accent)" />
        <circle className="about-visual-pulse about-visual-pulse-three" cx="624" cy="528" r="4" fill="var(--accent)" />

        <g className="about-visual-panel about-visual-dashboard">
          <rect x="202" y="142" width="404" height="278" rx="18" />
          <path d="M202 183 H606" className="about-visual-divider" />
          <g fill="var(--white)" opacity=".6"><circle cx="226" cy="163" r="4" /><circle cx="241" cy="163" r="4" /><circle cx="256" cy="163" r="4" /></g>
          <rect x="232" y="207" width="75" height="8" rx="4" className="about-visual-muted" />
          <rect x="232" y="228" width="110" height="6" rx="3" className="about-visual-muted" />
          <rect x="232" y="260" width="210" height="120" rx="9" className="about-visual-block" />
          <path d="M250 353 L283 329 L310 337 L345 298 L374 312 L420 278" className="about-visual-chart-base" />
          <path d="M250 353 L283 329 L310 337 L345 298 L374 312 L420 278" className="about-visual-chart-draw" />
          <g className="about-visual-bars" fill="var(--accent)" opacity=".7">
            <rect x="476" y="322" width="18" height="58" rx="4" /><rect x="505" y="300" width="18" height="80" rx="4" /><rect x="534" y="273" width="18" height="107" rx="4" />
          </g>
        </g>

        <g className="about-visual-panel about-visual-code">
          <rect x="75" y="190" width="178" height="128" rx="13" />
          <path d="M75 220 H253" className="about-visual-divider" />
          <g className="about-visual-code-base"><path d="M95 242 H155 M105 260 H213 M105 278 H183 M95 296 H172" /></g>
          <g className="about-visual-code-type"><path d="M95 242 H155" /><path d="M105 260 H213" /><path d="M105 278 H183" /><path d="M95 296 H172" /></g>
        </g>

        <g className="about-visual-panel about-visual-chat">
          <rect x="76" y="348" width="180" height="133" rx="13" />
          <rect x="93" y="368" width="93" height="24" rx="12" className="about-visual-block" />
          <rect x="129" y="402" width="107" height="24" rx="12" className="about-visual-block" />
          <rect x="93" y="436" width="78" height="24" rx="12" className="about-visual-block" />
          <rect x="93" y="368" width="93" height="24" rx="12" className="about-visual-chat-glow" />
          <rect x="129" y="402" width="107" height="24" rx="12" className="about-visual-chat-glow" />
          <rect x="93" y="436" width="78" height="24" rx="12" className="about-visual-chat-glow" />
        </g>

        <g className="about-visual-panel about-visual-mobile">
          <rect x="555" y="306" width="103" height="181" rx="19" />
          <rect x="582" y="318" width="49" height="5" rx="2.5" className="about-visual-muted" />
          <rect x="570" y="344" width="72" height="46" rx="7" className="about-visual-block" />
          <rect x="570" y="403" width="48" height="6" rx="3" className="about-visual-muted" />
          <rect x="570" y="418" width="68" height="6" rx="3" className="about-visual-muted" />
          <rect x="570" y="440" width="72" height="25" rx="7" className="about-visual-block" />
        </g>

        <g className="about-visual-panel about-visual-cloud">
          <rect x="602" y="163" width="127" height="100" rx="14" />
          <path d="M632 210 C632 199 645 194 652 202 C659 188 681 193 682 208 C693 207 697 222 686 225 H637 C625 225 624 213 632 210 Z" className="about-visual-cloud-icon" />
          <path d="M627 239 H703" className="about-visual-divider" />
          <circle cx="635" cy="250" r="3" fill="var(--accent)" /><path d="M648 250 H692" className="about-visual-divider" />
        </g>
      </svg>
    </div>
    <div className="about-visual-badges">
      {badges.map(badge => <button key={badge.name} type="button" className="about-visual-badge"
        style={{ left: badge.left, top: badge.top }}
        aria-label={`${t('about.highlightTechnology')}: ${badge.name}`} aria-pressed={selected === badge.name}
        onMouseEnter={() => setHovered(badge.target)} onMouseLeave={() => setHovered(null)}
        onFocus={() => setFocused(badge.target)} onBlur={() => setFocused(null)}
        onClick={() => setSelected(current => current === badge.name ? null : badge.name)}>
        <span aria-hidden="true" className="about-visual-badge-icon" style={{ mask: `url(/technology-icons/${badge.icon}.svg) center / contain no-repeat`, WebkitMask: `url(/technology-icons/${badge.icon}.svg) center / contain no-repeat` }} />
        <span className="about-visual-badge-name" aria-hidden="true">{badge.name}</span>
      </button>)}
    </div>
  </div>;
}

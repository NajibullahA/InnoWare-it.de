import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Download, Eye, Layers, Lightbulb, Play, Settings, ShoppingCart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ButtonLink, Card, Container, Heading, Section } from '../components/Primitives';
import { LETTERCRAFT_PDF_URL } from '../lettercraftAssets';

const videoUrl = 'https://res.cloudinary.com/dtkfmhknw/video/upload/v1796735392/LetterCraft-3D-Original-DE-Voiceover_kktmmd.mp4';
const posterUrl = '/lettercraft-video-poster.svg';
const icons = [Eye, Layers, Settings, Lightbulb, Download, ShoppingCart];

function Actions({ copy, closing = false }) {
  return <div>
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <ButtonLink to="/contact#contact">{copy.demo}</ButtonLink>
      <a href={LETTERCRAFT_PDF_URL} download className="site-button site-button-outline">{closing ? copy.downloadClosing : copy.download}</a>
    </div>
    <p className="mt-3 text-sm text-white/85">{copy.pdfNote}</p>
  </div>;
}

function FeatureCards({ title, items }) {
  return <div>
    <Heading>{title}</Heading>
    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => {
        const Icon = icons[index % icons.length];
        return <li key={item}><Card className="h-full p-6"><Icon aria-hidden="true" className="text-primary" size={24} /><p className="mt-4 leading-relaxed">{item}</p></Card></li>;
      })}
    </ul>
  </div>;
}

function Video({ copy }) {
  const [loaded, setLoaded] = useState(false);
  const videoRef = useRef(null);
  useEffect(() => { if (loaded) videoRef.current?.focus(); }, [loaded]);
  return <Section className="bg-white text-primary"><Container>
    <Heading>{copy.videoTitle}</Heading>
    <div className="mt-8 aspect-video overflow-hidden rounded-xl bg-background">
      {loaded ? <video ref={videoRef} className="h-full w-full object-contain" controls preload="none" playsInline poster={posterUrl} aria-label={copy.videoTitle}>
        <source src={videoUrl} type="video/mp4" />
      </video> : <div className="relative flex h-full items-center justify-center">
        <img src={posterUrl} alt="" aria-hidden="true" width="1280" height="720" className="absolute inset-0 h-full w-full object-cover" />
        <button type="button" onClick={() => setLoaded(true)} className="site-button site-button-primary relative z-10 shadow-lg"><Play aria-hidden="true" size={20} />{copy.videoLoad}</button>
      </div>}
    </div>
    <p className="mt-4 text-sm text-primary/75">{copy.videoNote}</p>
    <p className="mt-3 leading-relaxed text-primary/80">{copy.videoSummary}</p>
  </Container></Section>;
}

export default function LetterCraft3D() {
  const { t } = useLanguage();
  const copy = t('lettercraft');
  return <div className="pt-20">
    <section className="bg-gradient-to-br from-background to-secondary py-20 text-white md:py-28"><Container>
      <h1 className="hero-heading max-w-5xl">{copy.title}</h1>
      <p className="mt-7 max-w-3xl text-lg leading-relaxed text-white/85 md:text-xl">{copy.intro}</p>
      <Actions copy={copy} />
    </Container></section>
    <Section className="bg-white text-primary"><Container><Heading>{copy.overviewTitle}</Heading><p className="mt-6 max-w-4xl text-lg leading-relaxed text-primary/80">{copy.overview}</p></Container></Section>
    <Video copy={copy} />
    <Section className="bg-pale-blue text-primary"><Container><FeatureCards title={copy.customerTitle} items={copy.customerFeatures} /><div className="mt-16"><FeatureCards title={copy.businessTitle} items={copy.businessFeatures} /></div></Container></Section>
    <Section className="bg-white text-primary"><Container><Heading>{copy.whyTitle}</Heading><ul className="mt-8 grid gap-4 md:grid-cols-2">{copy.why.map(item => <li key={item.title} className="site-card flex gap-4 p-6"><CheckCircle2 aria-hidden="true" className="mt-1 shrink-0" size={22} /><p><strong>{item.title}:</strong> {item.text}</p></li>)}</ul></Container></Section>
    <Section className="bg-pale-blue text-primary"><Container><Heading>{copy.costsTitle}</Heading><p className="mt-5 text-lg">{copy.costsIntro}</p><ol className="mt-8 space-y-4">{copy.costs.map((item, index) => <li key={item.title} className="site-card flex gap-4 p-6"><span aria-hidden="true" className="font-bold">{index + 1}.</span><p><strong>{item.title}:</strong> {item.text}</p></li>)}</ol><p className="mt-6 max-w-3xl">{copy.costsNote}</p></Container></Section>
    <Section className="bg-white text-primary"><Container><Heading>{copy.caseTitle}</Heading><p className="mt-5 font-semibold">{copy.caseNote}</p><div className="mt-8 grid gap-4 md:grid-cols-2">{copy.caseItems.map(item => <Card key={item.title} className="p-6"><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-3 leading-relaxed text-primary/80">{item.text}</p></Card>)}</div></Container></Section>
    <Section className="bg-pale-blue text-primary"><Container><Heading>{copy.stepsTitle}</Heading><ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{copy.steps.map((step, index) => <li key={step} className="site-card p-6"><span aria-hidden="true" className="font-bold">{index + 1}.</span><p className="mt-3 font-semibold">{step}</p></li>)}</ol><h3 className="mt-12 text-xl font-bold">{copy.relatedTitle}</h3><div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">{['webdev', 'saas'].map(id => <Link key={id} to={`/services/${id}`} className="font-semibold underline underline-offset-4">{t(`services.${id}.name`)}</Link>)}</div></Container></Section>
    <section className="bg-gradient-to-br from-background to-secondary py-20 text-white"><Container><h2 className="section-heading max-w-4xl">{copy.closing}</h2><Actions copy={copy} closing /></Container></section>
  </div>;
}

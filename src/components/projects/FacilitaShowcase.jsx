import { useEffect, useRef } from 'react';
import { ArrowRight, Cpu, ExternalLink } from 'lucide-react';
import Showcase, { LinkButton } from './Showcase';
import { useLanguage } from '../../context/LanguageContext';

const Box = ({ children, tone = 'base' }) => (
  <div
    className={`px-4 py-3 rounded-xl border font-mono text-sm text-center whitespace-nowrap ${
      tone === 'hot'
        ? 'border-highlight-400/60 bg-highlight-400/10 text-highlight-200'
        : tone === 'out'
          ? 'border-accent-400/40 bg-accent-500/10 text-accent-200'
          : 'border-primary-500/30 bg-dark-400 text-primary-100'
    }`}
  >
    {children}
  </div>
);

const Link = () => <span className="flow-line shrink-0" aria-hidden />;

const Chain = ({ items, hotIndex = -1 }) =>
  items.map((n, i) => (
    <div key={n} className="flex flex-col lg:flex-row lg:items-center items-stretch gap-3 lg:gap-0">
      <Box tone={i === hotIndex ? 'hot' : 'base'}>{n}</Box>
      {i < items.length - 1 && <Link />}
    </div>
  ));

// Clipe curto do mascote: toca mudo em loop quando aparece na tela.
const Clip = ({ id, label }) => {
  const ref = useRef(null);
  const base = import.meta.env.BASE_URL;
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="group">
      <div className="aspect-[2/3] rounded-xl overflow-hidden border border-primary-500/25 bg-dark-500 shadow-lg shadow-black/40 transition-transform duration-300 group-hover:-translate-y-1">
        <video ref={ref} src={`${base}facilita/${id}.mp4`} poster={`${base}facilita/${id}.webp`} muted loop playsInline preload="none" className="w-full h-full object-cover" />
      </div>
      <figcaption className="mt-2 text-center text-xs font-mono text-primary-300/70">{label}</figcaption>
    </figure>
  );
};

const ARTS = ['art-logo', 'art-cyber', 'art-limpeza'];

const Mascot = ({ t }) => {
  const base = import.meta.env.BASE_URL;
  return (
    <div className="pt-8 border-t border-primary-500/15">
      <p className="font-mono text-[11px] uppercase tracking-widest text-primary-300/50 mb-2">{t.mascot.label}</p>
      <p className="text-primary-200/80 mb-5 max-w-3xl">{t.mascot.desc}</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {['anim-aponta', 'anim-joinha', 'anim-oficina', 'anim-limpeza'].map((id, i) => (
          <Clip key={id} id={id} label={t.mascot.clips[i]} />
        ))}
      </div>
      <p className="mt-4 inline-flex items-center gap-2 text-xs font-mono text-primary-300/60">
        <Cpu className="w-4 h-4 text-accent-400" /> {t.mascot.hw}
      </p>
      <div className="mt-8 grid grid-cols-3 lg:grid-cols-6 gap-4">
        <a href={`${base}facilita/art-ficha.webp`} target="_blank" rel="noopener noreferrer"
          className="col-span-3 rounded-xl overflow-hidden border border-primary-500/25 hover:border-primary-400/60 transition-colors">
          <img src={`${base}facilita/art-ficha.webp`} alt={t.mascot.sheet} loading="lazy" className="w-full h-full object-cover" />
        </a>
        {ARTS.map((a, i) => (
          <a key={a} href={`${base}facilita/${a}.webp`} target="_blank" rel="noopener noreferrer"
            className="rounded-xl overflow-hidden border border-primary-500/25 hover:border-primary-400/60 transition-colors">
            <img src={`${base}facilita/${a}.webp`} alt={t.mascot.arts[i]} loading="lazy" className="w-full h-full object-cover aspect-[2/3]" />
          </a>
        ))}
      </div>
    </div>
  );
};

const FacilitaVisual = ({ t }) => (
  <div className="space-y-8">
    <div>
      <p className="font-mono text-[11px] uppercase tracking-widest text-primary-300/50 mb-3">api → {t.flowBotsLabel}</p>
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-0">
        <Chain items={t.flowTop} hotIndex={3} />
        <Link />
        <div className="flex flex-wrap lg:flex-col gap-2">
          {t.flowOut.map((n) => <Box key={n} tone="out">{n}</Box>)}
        </div>
      </div>
    </div>

    <div>
      <p className="font-mono text-[11px] uppercase tracking-widest text-primary-300/50 mb-3">{t.flowInfraLabel}</p>
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-0">
        <Chain items={t.flowInfra} />
        <ArrowRight className="hidden lg:block w-5 h-5 mx-3 text-primary-400" />
        <Box tone="hot">facilitai.site</Box>
      </div>
    </div>

    <Mascot t={t} />
  </div>
);

const FacilitaShowcase = () => {
  const { translations } = useLanguage();
  const t = translations.projects.facilita;
  return (
    <Showcase
      id="facilita"
      index={3}
      visualBelow
      tag={t.tag}
      title="Facilita Aí"
      tagline={t.tagline}
      desc={t.desc}
      points={t.points}
      stack={['Laravel 13', 'PHP 8.5', 'Vue 3', 'TypeScript', 'PostgreSQL', 'Docker', 'Rust']}
      links={<LinkButton href="https://facilitai.site" primary icon={ExternalLink}>{t.visit}</LinkButton>}
      visual={<FacilitaVisual t={t} />}
    />
  );
};

export default FacilitaShowcase;

import { ExternalLink } from 'lucide-react';
import Showcase, { LinkButton } from './Showcase';
import { useLanguage } from '../../context/LanguageContext';

const SHOTS = ['login', 'feed'];

const CaliopeShowcase = () => {
  const { translations } = useLanguage();
  const t = translations.projects.caliope;
  const base = import.meta.env.BASE_URL;
  return (
    <Showcase
      id="caliope"
      index={4}
      reverse
      tag={t.tag}
      title="Caliope"
      tagline={t.tagline}
      desc={t.desc}
      points={t.points}
      stack={['Laravel 13', 'React 19', 'TypeScript', 'PostgreSQL', 'Docker', 'PWA']}
      links={<LinkButton href="https://caliopevox.com" primary icon={ExternalLink}>{t.visit}</LinkButton>}
      visual={
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          {SHOTS.map((s, i) => (
            <img key={s} src={`${base}caliope/${s}.webp`} alt={t.shots[i]} loading="lazy" width="780" height="1560"
              className="w-full h-auto rounded-2xl border border-primary-500/25 shadow-lg shadow-black/40" />
          ))}
        </div>
      }
    />
  );
};

export default CaliopeShowcase;

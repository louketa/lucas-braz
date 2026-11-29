import { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import Showcase from './Showcase';
import { useLanguage } from '../../context/LanguageContext';

const CLIPS = ['gta6-pc', 'nvidia-vs-amd', 'phishing', 'apagao', 'cpu-gpu'];
const TILT = ['sm:-rotate-3', 'sm:rotate-2', 'sm:-rotate-1', 'sm:rotate-3', 'sm:-rotate-2'];

const Phone = ({ id, label, tilt }) => {
  const ref = useRef(null);
  const base = import.meta.env.BASE_URL;
  const canHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const play = () => { if (!reduce) ref.current?.play().catch(() => {}); };
  const stop = () => { const v = ref.current; if (v) { v.pause(); v.currentTime = 0; } };

  // sem mouse (celular): toca quando o aparelho aparece na tela
  useEffect(() => {
    if (canHover || reduce) return;
    const v = ref.current;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()), { threshold: 0.6 });
    io.observe(v);
    return () => io.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <figure className="snap-center shrink-0 w-[44vw] max-w-[190px] sm:w-auto sm:flex-1 sm:max-w-[200px]">
      <div
        onMouseEnter={canHover ? play : undefined}
        onMouseLeave={canHover ? stop : undefined}
        onFocus={play}
        onBlur={stop}
        tabIndex={0}
        className={`group relative aspect-[9/16] rounded-[1.6rem] border-[5px] border-dark-100 bg-black overflow-hidden shadow-xl shadow-black/60 ring-1 ring-primary-500/30 transition-all duration-300 ${tilt} hover:rotate-0 hover:scale-105 hover:ring-primary-400 focus:outline-none focus-visible:ring-2`}
      >
        <video
          ref={ref}
          src={`${base}reels/${id}.mp4`}
          poster={`${base}reels/${id}.webp`}
          muted
          loop
          playsInline
          preload="none"
          className="w-full h-full object-cover"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-100 group-hover:opacity-0 group-focus:opacity-0 transition-opacity pointer-events-none">
          <span className="w-10 h-10 rounded-full bg-primary-500/90 text-dark-600 flex items-center justify-center">
            <Play className="w-4 h-4 ml-0.5" fill="currentColor" />
          </span>
        </span>
        <span className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1 rounded-full bg-black/70" />
      </div>
      <figcaption className="mt-3 text-center text-xs font-mono text-primary-300/80">{label}</figcaption>
    </figure>
  );
};

const ReelsShowcase = () => {
  const { translations } = useLanguage();
  const t = translations.projects.reels;
  return (
    <Showcase
      id="re-motion"
      index={2}
      tag={t.tag}
      title="re-motion"
      tagline={t.tagline}
      desc={t.desc}
      points={t.points}
      stack={['Remotion', 'React', 'TypeScript', 'Whisper', 'TTS', 'FFmpeg']}
      visualBelow
      visual={
        <div>
          <div className="flex gap-4 sm:gap-5 justify-start sm:justify-center overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-4 -mx-2 px-2 sm:py-4">
            {CLIPS.map((id, i) => (
              <Phone key={id} id={id} label={t.clips[id]} tilt={TILT[i]} />
            ))}
          </div>
          <p className="text-center text-xs font-mono text-primary-300/50 mt-2 hidden sm:block">▶ {t.hint}</p>
        </div>
      }
    />
  );
};

export default ReelsShowcase;

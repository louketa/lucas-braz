import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Volume2, VolumeX, X } from 'lucide-react';
import { useT3D } from '../useT3D';
import { EASE } from '../ease';


// Texto que sobe palavra por palavra, de dentro de uma mascara. O gatilho de
// "entrou na tela" fica no titulo: as palavras escondidas pela mascara nunca
// cruzariam a tela sozinhas.
export const SplitTitle = ({ text, className = '', delay = 0, as = 'h2' }) => {
  const words = text.split(' ');
  const M = motion[as];
  return (
    <M
      key={text}
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]" aria-hidden>
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.9, ease: EASE } } }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </M>
  );
};

// Midia que se abre de um recorte arredondado ao entrar na tela.
export const Reveal = ({ children, className = '', delay = 0 }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: 'inset(14% 10% 14% 10% round 28px)', opacity: 0, scale: 1.04 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 24px)', opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
};

export const FadeUp = ({ children, className = '', delay = 0 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-10% 0px' }}
    transition={{ duration: 0.8, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

// Video que toca sozinho (mudo) quando aparece na tela e pausa quando sai.
export const AutoVideo = ({ src, poster, className = '', sound = false, label }) => {
  const t = useT3D();
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !muted;
    setMuted(!muted);
    if (muted) { v.currentTime = 0; v.play().catch(() => {}); }
  };

  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} className="w-full h-full object-cover" />
      {sound && (
        <button
          onClick={toggle}
          className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-black/60 backdrop-blur px-3 py-2 text-xs font-mono text-white hover:bg-black/80 transition"
          aria-label={muted ? t.moto.sound : t.moto.mute}
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          {muted ? t.moto.sound : t.moto.mute}
        </button>
      )}
    </div>
  );
};

// Galeria com zoom: a miniatura "voa" ate a tela cheia (layoutId compartilhado).
export const Gallery = ({ items, className = '', itemClass = 'aspect-[4/3]', group, fit = 'cover' }) => {
  const t = useT3D();
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + items.length) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open, items.length]);

  return (
    <>
      <div className={className}>
        {items.map((it, i) => (
          <motion.button
            key={it.src}
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5% 0px' }}
            transition={{ duration: 0.7, ease: EASE, delay: (i % 4) * 0.08 }}
            className={`group relative overflow-hidden rounded-2xl bg-dark-300 ring-1 ring-dark-100 hover:ring-primary-400/70 transition-shadow ${itemClass}`}
            aria-label={`${t.zoom}: ${it.alt}`}
          >
            <motion.img
              layoutId={`${group}-${it.src}`}
              src={it.src}
              alt={it.alt}
              loading="lazy"
              className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
            />
            <span className="absolute inset-x-0 bottom-0 p-3 text-left text-xs font-mono text-white/90 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              {it.alt}
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.img
              key={items[open].src}
              layoutId={`${group}-${items[open].src}`}
              src={items[open].src}
              alt={items[open].alt}
              className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              transition={{ duration: 0.5, ease: EASE }}
            />
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm font-mono text-white/70">
              {items[open].alt}{items.length > 1 ? ` · ${open + 1}/${items.length}` : ''}
            </p>
            <button className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20" aria-label={t.close} onClick={() => setOpen(null)}>
              <X className="w-5 h-5" />
            </button>
            {items.length > 1 && (
              <>
                <button className="absolute left-3 sm:left-6 p-3 rounded-full bg-white/10 hover:bg-white/20" aria-label={t.prev}
                  onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + items.length) % items.length); }}>
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button className="absolute right-3 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20" aria-label={t.next}
                  onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % items.length); }}>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Cabecalho de capitulo: numero grande, etiqueta, titulo e texto.
export const Chapter = ({ id, n, kicker, title, desc, tags = [], children }) => (
  <section id={id} className="relative py-24 sm:py-32 px-5 sm:px-10">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-12 sm:mb-16">
        <div className="lg:col-span-5">
          <FadeUp>
            <div className="flex items-center gap-4 font-mono text-sm text-primary-400">
              <span className="text-5xl sm:text-6xl font-black text-primary-100/10 leading-none">{n}</span>
              <span className="uppercase tracking-[0.2em]">{kicker}</span>
            </div>
          </FadeUp>
          <SplitTitle text={title} className="mt-4 text-4xl sm:text-6xl font-black tracking-tight text-white leading-[0.95]" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7 flex flex-col justify-end">
          <FadeUp delay={0.15}>
            <p className="text-lg text-primary-200/80 leading-relaxed">{desc}</p>
            {tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {tags.map((tg) => (
                  <span key={tg} className="px-3 py-1 rounded-full text-xs font-mono text-primary-200 ring-1 ring-primary-500/30 bg-primary-500/10">{tg}</span>
                ))}
              </div>
            )}
          </FadeUp>
        </div>
      </div>
      {children}
    </div>
  </section>
);

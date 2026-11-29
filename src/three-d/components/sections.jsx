import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion, animate } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Instagram, Mail, MessageCircle, Youtube } from 'lucide-react';
import { CONTACT, MEDIA, SOCIAL } from '../data';
import { PC_SPECS } from '../../data/pc';
import { useLanguage } from '../../context/LanguageContext';
import { useT3D } from '../useT3D';
import { FadeUp, SplitTitle } from './ui';
import { EASE } from '../ease';

// Cortina de abertura: contador 0 -> 100 e a tela sobe.
export const Loader = () => {
  const t = useT3D();
  const reduce = useReducedMotion();
  const [done, setDone] = useState(!!reduce);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const ctl = animate(0, 100, { duration: 1.3, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => setN(Math.round(v)), onComplete: () => setTimeout(() => setDone(true), 150) });
    return () => ctl.stop();
  }, [reduce]);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[90] bg-dark-500 flex items-end justify-between p-6 sm:p-10"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <span className="font-mono text-sm text-primary-200/60">{t.loader}</span>
          <span className="text-7xl sm:text-9xl font-black text-sun tabular-nums">{n}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const Hero = () => {
  const t = useT3D().hero;
  const { language } = useLanguage();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const words = t.words;

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[600px] overflow-hidden">
      <motion.div className="absolute inset-0" style={{ scale }}>
        <video src={MEDIA.shotgun.video} poster={MEDIA.shotgun.poster} autoPlay muted loop playsInline className="w-full h-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-dark-500/60 via-dark-500/30 to-dark-500" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-500/85 via-transparent to-transparent" />

      <motion.div style={{ y, opacity: fade }} className="relative h-full max-w-7xl mx-auto px-5 sm:px-10 flex flex-col justify-end pb-24 sm:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.8, ease: EASE }}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-accent-300 mb-5"
        >
          {t.kicker}
        </motion.p>
        <h1 key={language} className="text-[12vw] sm:text-7xl lg:text-[6.5rem] font-black tracking-tight leading-[0.9] text-white max-w-5xl" aria-label={words.join(' ')}>
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]" aria-hidden>
              <motion.span
                className={`inline-block ${i === 0 || i === words.length - 1 ? 'text-sun' : ''}`}
                initial={{ y: '115%', rotate: 6 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ delay: 1.55 + i * 0.07, duration: 1, ease: EASE }}
              >
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 1 }}
          className="mt-6 max-w-xl text-base sm:text-lg text-primary-100/80"
        >
          {t.sub}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5, duration: 0.8, ease: EASE }} className="mt-8">
          <a href={CONTACT.whatsapp[language]} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary-500 text-dark-600 font-semibold px-6 py-3 hover:bg-primary-400 transition-colors">
            <MessageCircle className="w-4 h-4" /> {t.cta}
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#pato"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6 }}
        className="absolute bottom-8 right-5 sm:right-10 flex items-center gap-2 font-mono text-xs text-primary-200/70 hover:text-white"
      >
        {t.scroll} <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}><ArrowDown className="w-4 h-4" /></motion.span>
      </motion.a>
    </section>
  );
};

export const Marquee = () => {
  const skills = useT3D().skills;
  const row = [...skills, ...skills];
  return (
    <div className="relative py-6 border-y border-dark-200 overflow-hidden bg-dark-400">
      <div className="marquee">
        {row.map((s, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 text-2xl sm:text-4xl font-black tracking-tight text-white/90 whitespace-nowrap">
            {s}<span className="text-primary-400 text-xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

// Botoes grandes para as redes do Pato Ensina.
export const SocialButtons = () => (
  <div className="flex flex-col sm:flex-row gap-3">
    {SOCIAL.map((s) => {
      const Icon = s.id === 'youtube' ? Youtube : Instagram;
      return (
        <motion.a
          key={s.id}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
          className={`group flex items-center gap-3 rounded-2xl px-5 py-3.5 text-white shadow-lg transition-shadow ${s.className}`}
        >
          <Icon className="w-6 h-6 shrink-0" />
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-bold">{s.label}</span>
            <span className="text-xs text-white/80 font-mono">{s.handle}</span>
          </span>
          <ArrowUpRight className="w-4 h-4 ml-auto opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
        </motion.a>
      );
    })}
  </div>
);

// Faixa horizontal guiada pela rolagem: a pagina desce, a faixa anda para o lado.
export const HorizontalStrip = ({ children, id }) => {
  const outer = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);
  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);

  useLayoutEffect(() => {
    const measure = () => {
      const t = track.current;
      if (t) setDist(Math.max(0, t.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, []);

  return (
    <div id={id} ref={outer} style={{ height: `calc(100vh + ${dist}px)` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        <motion.div ref={track} style={{ x }} className="flex gap-5 sm:gap-8 px-5 sm:px-10 will-change-transform">
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export const Services = () => {
  const t = useT3D().services;
  return (
    <section id="servicos" className="relative py-24 sm:py-32 px-5 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <FadeUp><p className="font-mono text-sm uppercase tracking-[0.2em] text-primary-400">{t.kicker}</p></FadeUp>
        <SplitTitle text={t.title} className="mt-4 text-4xl sm:text-6xl font-black tracking-tight text-white max-w-3xl leading-[0.95]" />

        <div className="mt-14 grid sm:grid-cols-2 gap-5">
          {t.items.map(([title, desc, tag], i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.8, ease: EASE, delay: (i % 2) * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl p-7 sm:p-9 bg-dark-300/70 ring-1 ring-dark-100 hover:ring-primary-500/60 transition-shadow"
            >
              <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-primary-500/0 group-hover:bg-primary-500/15 blur-3xl transition-colors duration-700" />
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-bold text-white">{title}</h3>
                <span className="shrink-0 font-mono text-xs px-2.5 py-1 rounded-full bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/30">{tag}</span>
              </div>
              <p className="mt-4 text-primary-200/75 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        <FadeUp className="mt-8">
          <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-5 rounded-2xl px-6 py-4 bg-dark-300/70 ring-1 ring-primary-500/20">
            <span className="text-sm text-primary-200/80">{t.hw}</span>
            <div className="flex flex-wrap gap-2">
              {PC_SPECS.map(([k, v]) => (
                <span key={k} className="px-3 py-1 rounded-full text-xs font-mono ring-1 ring-primary-500/30 bg-primary-500/10">
                  <span className="text-primary-300/70">{k}</span> <span className="text-white">{v}</span>
                </span>
              ))}
            </div>
          </div>
        </FadeUp>

        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.steps.map(([title, desc], i) => (
            <FadeUp key={title} delay={i * 0.1}>
              <div className="relative pt-6 border-t border-dark-100">
                <motion.div
                  className="absolute -top-px left-0 h-px bg-primary-400"
                  initial={{ width: 0 }} whileInView={{ width: '100%' }} viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: EASE, delay: 0.2 + i * 0.15 }}
                />
                <span className="font-mono text-sm text-primary-400">0{i + 1}</span>
                <h4 className="mt-2 text-xl font-bold text-white">{title}</h4>
                <p className="mt-2 text-sm text-primary-200/70 leading-relaxed">{desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Contact = () => {
  const t = useT3D().contact;
  const { language } = useLanguage();
  return (
    <section id="contato" className="relative py-28 sm:py-40 px-5 sm:px-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgb(var(--primary-500)/0.2)_0%,rgb(var(--accent-500)/0.1)_35%,transparent_70%)]" />
      <div className="relative max-w-5xl mx-auto text-center">
        <SplitTitle as="h2" text={t.title} className="text-5xl sm:text-7xl font-black tracking-tight text-white leading-[0.95]" />
        <FadeUp delay={0.2}>
          <p className="mt-6 text-lg text-primary-200/75">{t.sub}</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href={CONTACT.whatsapp[language]} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-primary-500 text-dark-600 font-bold px-8 py-4 text-lg hover:bg-primary-400 transition-colors">
              <MessageCircle className="w-5 h-5" /> WhatsApp {CONTACT.whatsappLabel}
            </motion.a>
            <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center justify-center gap-3 rounded-full ring-1 ring-primary-500/40 text-white font-semibold px-8 py-4 text-lg hover:bg-primary-500/10 transition-colors">
              <Mail className="w-5 h-5" /> {CONTACT.email}
            </motion.a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};

export const Footer = () => {
  const t = useT3D();
  return (
    <footer className="border-t border-dark-200 px-5 sm:px-10 py-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-primary-200/60">
        <span>© {new Date().getFullYear()} Lucas Moreira</span>
        <div className="flex items-center gap-5">
          {SOCIAL.map((s) => (
            <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white" aria-label={s.label}>
              {s.id === 'youtube' ? <Youtube className="w-5 h-5" /> : <Instagram className="w-5 h-5" />}
            </a>
          ))}
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="hover:text-white" aria-label="GitHub"><Github className="w-5 h-5" /></a>
          <a href="/" className="inline-flex items-center gap-1 hover:text-white">
            {t.footer} <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

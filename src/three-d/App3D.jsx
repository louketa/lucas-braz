import { useState } from 'react';
import { motion } from 'framer-motion';
import { MEDIA, zip } from './data';
import { useT3D } from './useT3D';
import { AutoVideo, Chapter, FadeUp, Gallery, Reveal } from './components/ui';
import { Contact, Footer, Hero, HorizontalStrip, Loader, Marquee, Services, SocialButtons } from './components/sections';
import DuckViewer from './components/DuckViewer';
import Navbar from '../components/Navbar';
import ScrollProgress from '../components/ScrollProgress';

// Trabalho antigo guardado: fica recolhido no fim da pagina, sem link no menu.
const Archive = ({ t }) => {
  const [open, setOpen] = useState(false);
  return (
    <section id="arquivo" className="px-5 sm:px-10 pb-10">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => setOpen(!open)}
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary-100/25 hover:text-primary-300 transition-colors"
          aria-expanded={open}
        >
          {open ? '−' : '+'} {t.archive}
        </button>
        {open && (
          <div className="mt-6">
            <p className="font-mono text-xs text-primary-300/70">{t.monza.title} · {t.monza.kicker}</p>
            <Gallery group="monza" items={zip(MEDIA.monza.gallery, t.monza.gallery)} className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3" itemClass="aspect-[16/10]" />
          </div>
        )}
      </div>
    </section>
  );
};

const App3D = () => {
  const t = useT3D();
  const links = [
    { name: t.nav.home, href: '/' },
    { name: t.nav.shotgun, href: '#shotgun' },
    { name: t.nav.pato, href: '#pato' },
    { name: t.nav.moto, href: '#roqueiro' },
    { name: t.nav.services, href: '#servicos' },
    { name: t.nav.contact, href: '#contato' },
  ];

  return (
    <div className="grain min-h-screen text-primary-100 selection:bg-primary-500/30">
      <Loader />
      <ScrollProgress />
      <Navbar links={links} logoHref="/" />
      <main>
        <Hero />
        <Marquee />

        <Chapter id="shotgun" n="01" kicker={t.shotgun.kicker} title={t.shotgun.title} desc={t.shotgun.desc}
          tags={['Blender', 'Python', 'Cycles', 'HDRI', 'Fotorrealismo']}>
          <Reveal className="aspect-video overflow-hidden rounded-3xl ring-1 ring-primary-500/20 shadow-2xl shadow-black/60">
            <AutoVideo src={MEDIA.shotgun.video} poster={MEDIA.shotgun.poster} className="w-full h-full" label={t.shotgun.video} />
          </Reveal>
          <FadeUp className="mt-8 grid grid-cols-3 gap-4 sm:gap-8 max-w-3xl">
            {t.shotgun.stats.map(([v, l]) => (
              <div key={l}>
                <p className="text-3xl sm:text-5xl font-black text-sun leading-none">{v}</p>
                <p className="mt-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.15em] text-primary-300">{l}</p>
              </div>
            ))}
          </FadeUp>
          <Gallery group="shotgun" items={zip(MEDIA.shotgun.gallery, t.shotgun.gallery)} className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5" itemClass="aspect-[16/10]" />
        </Chapter>

        <Chapter id="pato" n="02" kicker={t.pato.kicker} title={t.pato.title} desc={t.pato.desc}
          tags={['Blender', 'Python', 'Rigging', 'GLB', 'Three.js']}>
          <FadeUp className="-mt-4 mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary-400 shrink-0">{t.pato.follow}</span>
            <SocialButtons />
          </FadeUp>
          <DuckViewer />
          <div className="mt-16 grid lg:grid-cols-12 gap-5">
            <Reveal className="lg:col-span-4 aspect-[9/16] rounded-3xl overflow-hidden">
              <AutoVideo src={MEDIA.pato.showcase} poster={MEDIA.pato.showcasePoster} className="w-full h-full" label={t.pato.video} />
            </Reveal>
            <div className="lg:col-span-8 flex flex-col gap-5">
              <Gallery group="pato" items={zip(MEDIA.pato.gallery, t.pato.gallery)} className="grid grid-cols-3 gap-3 sm:gap-4" itemClass="aspect-square" />
              <Gallery group="poses" items={zip(MEDIA.pato.poses, t.pato.poses)} className="grid grid-cols-4 gap-3 sm:gap-4" itemClass="aspect-[9/16]" />
            </div>
          </div>
        </Chapter>

        <Chapter id="roqueiro" n="03" kicker={t.moto.kicker} title={t.moto.title} desc={t.moto.desc}
          tags={['Three.js', 'React', 'Remotion', 'Áudio sintetizado']}>
          <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {MEDIA.roqueiro.clips.map((c, i) => (
              <Reveal key={c.src} delay={i * 0.12} className="aspect-[9/16] rounded-3xl overflow-hidden">
                <AutoVideo src={c.src} poster={c.poster} sound label={t.moto.clips[i]} className="w-full h-full" />
              </Reveal>
            ))}
          </div>
        </Chapter>

        <HorizontalStrip>
          <div className="shrink-0 w-[70vw] sm:w-[34vw] flex flex-col justify-center pr-6">
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-primary-400">{t.moto.stripKicker}</p>
            <h3 className="mt-3 text-4xl sm:text-6xl font-black text-white leading-[0.95]">
              {t.moto.stripTitle[0]} <span className="text-sun">{t.moto.stripTitle[1]}</span>
            </h3>
            <p className="mt-4 text-primary-200/70">{t.moto.stripHint}</p>
          </div>
          {MEDIA.roqueiro.stills.map((src, i) => (
            <motion.figure
              key={src}
              initial={{ opacity: 0, rotate: i % 2 ? 3 : -3 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="shrink-0 h-[72vh] aspect-[9/16] rounded-3xl overflow-hidden ring-1 ring-primary-500/20 shadow-2xl shadow-black/60"
            >
              <img src={src} alt={t.moto.stills[i]} loading="lazy" className="w-full h-full object-cover" />
            </motion.figure>
          ))}
        </HorizontalStrip>

        <Chapter id="cenarios" n="04" kicker={t.cenarios.kicker} title={t.cenarios.title} desc={t.cenarios.desc}
          tags={['Three.js', 'Iluminação', 'Direção de arte']}>
          <Gallery group="cenarios" items={zip(MEDIA.cenarios, t.cenarios.gallery)} className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5" itemClass="aspect-[9/14]" />
        </Chapter>

        <Archive t={t} />

        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App3D;

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Hand, Loader2 } from 'lucide-react';
import { CLIPS, MEDIA } from '../data';
import { useT3D } from '../useT3D';

const LOOPING = new Set(['Idle', 'Walk']);
const MODELS = ['cabelo', 'base'];

// Mascote 3D interativo: o <model-viewer> carrega o .glb com os 16 clipes
// gerados no Blender. Clique num clipe: toca uma vez e volta ao "Parado".
const DuckViewer = () => {
  const t = useT3D().pato.viewer;
  const ref = useRef(null);
  const box = useRef(null);
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [model, setModel] = useState('cabelo');
  const [clip, setClip] = useState('Idle');

  const play = useCallback((name) => {
    const mv = ref.current;
    if (!mv) return;
    setClip(name);
    mv.animationName = name;
    mv.currentTime = 0;
    mv.play({ repetitions: LOOPING.has(name) ? Infinity : 1 });
  }, []);

  // o componente web so e baixado quando a secao chega perto da tela
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        import('@google/model-viewer').then(() => setReady(true));
        io.disconnect();
      }
    }, { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mv = ref.current;
    if (!ready || !mv) return;
    const onLoad = () => { setLoaded(true); play('Idle'); };
    const onFinish = () => play('Idle');
    mv.addEventListener('load', onLoad);
    mv.addEventListener('finished', onFinish);
    return () => { mv.removeEventListener('load', onLoad); mv.removeEventListener('finished', onFinish); };
  }, [ready, play]);

  const switchModel = (m) => {
    if (m === model) return;
    setLoaded(false);
    setModel(m);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
      <div
        ref={box}
        className="lg:col-span-7 relative rounded-3xl overflow-hidden ring-1 ring-primary-500/20 min-h-[420px] sm:min-h-[560px] bg-[radial-gradient(ellipse_at_50%_35%,rgb(var(--primary-800)/0.55)_0%,rgb(var(--dark-400))_55%,rgb(var(--dark-500))_100%)]"
      >
        {ready && (
          <model-viewer
            ref={ref}
            src={MEDIA.pato.models[model]}
            alt="Pato Ensina 3D"
            camera-controls
            touch-action="pan-y"
            auto-rotate
            auto-rotate-delay="6000"
            rotation-per-second="18deg"
            interaction-prompt="none"
            camera-orbit="45deg 80deg 8.2m"
            camera-target="0m 1.65m 0.2m"
            disable-zoom
            field-of-view="30deg"
            shadow-intensity="1.1"
            shadow-softness="0.8"
            exposure="1.05"
            environment-image="neutral"
            style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
          />
        )}
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center text-primary-200/70 font-mono text-sm gap-2 pointer-events-none">
            <Loader2 className="w-4 h-4 animate-spin" /> {t.loading}
          </div>
        )}
        <div className="absolute top-4 left-4 flex gap-1 p-1 rounded-full bg-dark-600/60 backdrop-blur ring-1 ring-primary-500/20">
          {MODELS.map((m) => (
            <button
              key={m}
              onClick={() => switchModel(m)}
              className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${model === m ? 'text-dark-600' : 'text-primary-200 hover:text-white'}`}
            >
              {model === m && (
                <motion.span layoutId="model-pill" className="absolute inset-0 rounded-full bg-primary-400" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
              )}
              <span className="relative">{t.models[m]}</span>
            </button>
          ))}
        </div>
        <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-mono text-primary-200/60 pointer-events-none">
          <Hand className="w-4 h-4" /> {t.drag}
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-400 mb-3">{t.pick}</p>
        <div className="flex flex-wrap gap-2">
          {CLIPS.map((name, i) => (
            <motion.button
              key={name}
              whileTap={{ scale: 0.92 }}
              onClick={() => play(name)}
              disabled={!loaded}
              className={`px-3.5 py-2 rounded-xl text-sm transition-colors ring-1 disabled:opacity-40 ${
                clip === name
                  ? 'bg-primary-500 text-dark-600 ring-primary-500 font-semibold'
                  : 'bg-dark-300 text-primary-100 ring-dark-100 hover:bg-dark-200 hover:ring-primary-500/40'
              }`}
            >
              {t.clips[i]}
            </motion.button>
          ))}
        </div>
        <div className="mt-auto pt-8 grid grid-cols-3 gap-3 text-center">
          {t.stats.map(([v, l]) => (
            <div key={l} className="rounded-2xl bg-dark-300 ring-1 ring-dark-100 py-4">
              <div className="text-2xl font-black text-sun">{v}</div>
              <div className="text-xs text-primary-200/70 mt-1">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DuckViewer;

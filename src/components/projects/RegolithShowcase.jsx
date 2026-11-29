import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Showcase from './Showcase';
import { useLanguage } from '../../context/LanguageContext';

// Duas caras do mesmo nucleo: prints do TUI (terminal) e da GUI (janela wry)
const MODES = {
  tui: { shots: ['inicio', 'home', 'temas'], file: (s) => `regolith-${s}`, aspect: 'aspect-[1674/1011]' },
  gui: { shots: ['inicio', 'gpu', 'temas'], file: (s) => `regolith-gui-${s}`, aspect: 'aspect-[1600/1012]' },
};

const Node = ({ x, y, w = 150, h = 56, title, sub, strong }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="12" className={strong ? 'fill-primary-500/15 stroke-primary-400' : 'fill-dark-300 stroke-primary-500/40'} strokeWidth="1.5" />
    <text x={x + w / 2} y={y + 24} textAnchor="middle" className="fill-white font-mono" fontSize="14" fontWeight="700">{title}</text>
    <text x={x + w / 2} y={y + 42} textAnchor="middle" className="fill-primary-300/70 font-mono" fontSize="11">{sub}</text>
  </g>
);

const Flow = ({ d }) => (
  <path d={d} fill="none" strokeWidth="2" strokeLinecap="round" strokeDasharray="6 6" className="stroke-accent-400 animate-flow" />
);

const Architecture = ({ t }) => (
  <svg viewBox="0 0 600 170" className="w-full" role="img" aria-label="regolith-core → hub (TUI) and regolith-api → GUI">
    <Flow d="M150 85 C 285 85, 285 33, 420 33" />
    <Flow d="M150 85 C 180 85, 185 137, 215 137" />
    <Flow d="M365 137 H420" />
    <Node x={0} y={57} strong title={t.core} sub={t.coreSub} />
    <Node x={420} y={5} w={170} title={t.tui} sub={t.tuiSub} />
    <Node x={215} y={109} title={t.api} sub={t.apiSub} />
    <Node x={420} y={109} w={170} title={t.gui} sub={t.guiSub} />
  </svg>
);

const RegolithVisual = ({ t }) => {
  const [mode, setMode] = useState('gui');
  const [tab, setTab] = useState('inicio');
  const base = import.meta.env.BASE_URL;
  const M = MODES[mode];
  const labels = mode === 'gui' ? t.guiTabs : t.tabs;
  const pickMode = (m) => { setMode(m); setTab('inicio'); };
  return (
    <div className="space-y-6">
      <div className="rounded-xl overflow-hidden border border-primary-500/25 bg-dark-500 shadow-2xl shadow-black/50">
        <div className="flex items-center gap-3 px-4 py-2.5 bg-dark-200 border-b border-primary-500/15">
          <div className="win-dots flex gap-1.5">
            <span className="bg-red-400" /><span className="bg-yellow-400" /><span className="bg-green-400" />
          </div>
          <div className="flex gap-1 ml-2 font-mono text-xs">
            {M.shots.map((s) => (
              <button
                key={s}
                onClick={() => setTab(s)}
                className={`px-3 py-1 rounded-md transition-colors ${tab === s ? 'bg-primary-500/20 text-primary-200' : 'text-primary-300/50 hover:text-primary-200'}`}
              >
                {labels[s]}
              </button>
            ))}
          </div>
          <div className="ml-auto flex p-0.5 rounded-md bg-dark-500/80 border border-primary-500/20 font-mono text-[11px]">
            {['gui', 'tui'].map((m) => (
              <button
                key={m}
                onClick={() => pickMode(m)}
                className={`relative px-2.5 py-0.5 rounded transition-colors ${mode === m ? 'text-dark-600' : 'text-primary-300/60 hover:text-primary-200'}`}
              >
                {mode === m && <motion.span layoutId="regolith-mode" className="absolute inset-0 rounded bg-primary-400" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                <span className="relative uppercase">{m}</span>
              </button>
            ))}
          </div>
        </div>
        <div className={`relative ${M.aspect} bg-dark-600`}>
          <AnimatePresence mode="wait">
            <motion.img
              key={mode + tab}
              src={`${base}shots/${M.file(tab)}.webp`}
              alt={`regolith ${mode.toUpperCase()}: ${labels[tab]}`}
              loading="lazy"
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
        </div>
      </div>
      <p className="text-sm text-primary-200/70 leading-relaxed">
        <span className="font-mono text-primary-300">{mode === 'gui' ? 'GUI' : 'TUI'} · </span>
        {mode === 'gui' ? t.guiNote : t.tuiNote}
      </p>
      <Architecture t={t.diagram} />
    </div>
  );
};

const RegolithShowcase = () => {
  const { translations } = useLanguage();
  const t = translations.projects.regolith;
  return (
    <Showcase
      id="regolith"
      index={1}
      tag={t.tag}
      title="regolith"
      tagline={t.tagline}
      desc={t.desc}
      points={t.points}
      stack={['Rust', 'ratatui', 'wry', 'Lua', 'Shell', 'WSL + Arch']}
      visual={<RegolithVisual t={t} />}
    />
  );
};

export default RegolithShowcase;

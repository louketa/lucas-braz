import { useState } from 'react';
import { motion } from 'framer-motion';
import { MEDIA } from '../data';
import { useT3D } from '../useT3D';
import { Reveal } from './ui';

// Seletor de pintura da Shotgun 650: cada cor e um render real (Cycles) do mesmo angulo.
// As imagens ficam empilhadas e so a escolhida aparece, com transicao suave.
const ColorPicker = () => {
  const t = useT3D().shotgun;
  const colors = MEDIA.shotgun.colors;
  const [sel, setSel] = useState(0);
  const [loaded, setLoaded] = useState(() => new Set([0]));

  const pick = (i) => {
    setLoaded((s) => new Set(s).add(i));
    setSel(i);
  };

  return (
    <Reveal className="relative overflow-hidden rounded-3xl ring-1 ring-primary-500/20 shadow-2xl shadow-black/60 bg-dark-300">
      <div className="relative aspect-video">
        {colors.map((c, i) => (loaded.has(i) || i === sel) && (
          <img
            key={c.id}
            src={c.src}
            alt={`${t.title} · ${t.colors[i]}`}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out"
            style={{ opacity: i === sel ? 1 : 0 }}
          />
        ))}
      </div>

      {/* celular: controles embaixo da foto; computador: sobre a foto com degrade */}
      <div className="relative sm:absolute sm:inset-x-0 sm:bottom-0 p-4 sm:p-6 sm:bg-gradient-to-t sm:from-black/80 sm:via-black/40 sm:to-transparent">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary-300">{t.pick}</p>
            <motion.p key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
              className="mt-1 text-xl sm:text-3xl font-black text-white leading-none">
              {t.colors[sel]}
            </motion.p>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3" role="radiogroup" aria-label={t.pick}>
            {colors.map((c, i) => (
              <button
                key={c.id}
                role="radio"
                aria-checked={i === sel}
                aria-label={t.colors[i]}
                title={t.colors[i]}
                onClick={() => pick(i)}
                onMouseEnter={() => setLoaded((s) => (s.has(i) ? s : new Set(s).add(i)))}
                className={`relative w-8 h-8 sm:w-10 sm:h-10 rounded-full transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  i === sel ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-black/60' : 'ring-1 ring-white/30'
                }`}
                style={{ background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,${c.gloss}) 0%, transparent 38%), ${c.hex}` }}
              />
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
};

export default ColorPicker;

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Box, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTerminal } from '../context/TerminalContext';

const SEEN_KEY = 'promo3d_v1';

// Convite para o portfolio 3D, no estilo do balao "English?".
// Computador: balao preso ao link "Portfolio 3D" do menu, depois do balao de idioma.
// Celular (menu recolhido): cartao no rodape da tela.
const ThreeDPromo = () => {
  const { translations } = useLanguage();
  const { showMatrix } = useTerminal();
  const t = translations.promo3d;
  const [visible, setVisible] = useState(false);
  const [mobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const ref = useRef(null);

  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) return;
    // no computador espera o balao de idioma (1 s + 5 s) sair
    const timer = setTimeout(() => {
      setVisible(true);
      sessionStorage.setItem(SEEN_KEY, '1');
    }, mobile ? 2500 : 6800);
    return () => clearTimeout(timer);
  }, [mobile]);


  useEffect(() => {
    if (!visible) return;
    const place = () => {
      const link = document.getElementById('nav-3d');
      if (!link || !ref.current) return;
      const r = link.getBoundingClientRect();
      const w = ref.current.offsetWidth;
      setPos({ top: r.bottom + 18, left: Math.min(window.innerWidth - w - 12, Math.max(12, r.left + r.width / 2 - w / 2)) });
    };
    const onScroll = () => { if (!mobile && window.scrollY > 150) setVisible(false); };
    place();
    const again = setTimeout(place, 60);
    const hide = setTimeout(() => setVisible(false), mobile ? 12000 : 9000);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', onScroll);
    return () => {
      clearTimeout(again); clearTimeout(hide);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', onScroll);
    };
  }, [visible, mobile]);

  const card = (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-500 to-primary-600 rounded-2xl blur-xl opacity-50 -z-10" />
      <div className="relative bg-gradient-to-br from-accent-500 to-primary-600 text-white rounded-2xl shadow-2xl p-4 pr-10 max-w-xs">
        <button
          onClick={() => setVisible(false)}
          className="absolute top-2 right-2 p-1 rounded-full text-white/80 hover:text-white hover:bg-white/15"
          aria-label="Fechar"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2 font-semibold text-lg">
          <motion.span animate={{ rotateY: [0, 180, 360] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} className="inline-flex">
            <Box className="w-5 h-5" />
          </motion.span>
          {t.title}
        </div>
        <p className="mt-1 text-sm text-white/85 leading-snug">{t.desc}</p>
        <a
          href="/3d/"
          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white text-dark-600 text-sm font-semibold px-4 py-1.5 hover:bg-highlight-100 transition-colors"
        >
          {t.cta} <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      {visible && !showMatrix && (mobile ? (
        <motion.div
          key="promo-mobile"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed bottom-4 inset-x-4 z-[100] flex justify-center"
        >
          {card}
        </motion.div>
      ) : (
        <motion.div
          key="promo-desk"
          ref={ref}
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 10 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{ position: 'fixed', top: pos.top, left: pos.left, zIndex: 100 }}
        >
          <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 bg-accent-500 rounded-sm" />
            {card}
          </motion.div>
        </motion.div>
      ))}
    </AnimatePresence>
  );
};

export default ThreeDPromo;

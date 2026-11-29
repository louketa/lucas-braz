import { useState, useRef, useEffect } from 'react';
import { Palette } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const ThemePicker = () => {
  const { theme, setTheme, themes } = useTheme();
  const { translations } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        title={translations.theme.title}
        className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-primary-200 hover:text-white hover:bg-dark-200 transition-colors text-sm font-mono"
      >
        <Palette className="w-4 h-4" />
        <span className="hidden lg:inline">{theme}</span>
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 mt-2 w-60 rounded-xl border border-primary-500/20 bg-dark-400/95 backdrop-blur-md shadow-2xl shadow-black/50 p-1.5 z-50"
        >
          <li className="px-3 pt-1.5 pb-2 text-[11px] uppercase tracking-widest text-primary-300/60 font-mono">
            {translations.theme.hint}
          </li>
          {Object.entries(themes).map(([key, t]) => (
            <li key={key} role="option" aria-selected={theme === key}>
              <button
                onClick={() => { setTheme(key); setOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-mono transition-colors ${theme === key ? 'bg-primary-500/15 text-white' : 'text-primary-100/80 hover:bg-dark-200'}`}
              >
                <span className="flex -space-x-1">
                  {[t.primary, t.accent, t.bg].map((c) => (
                    <span key={c} className="w-4 h-4 rounded-full border border-white/20" style={{ background: c }} />
                  ))}
                </span>
                {t.label}
                {theme === key && <span className="ml-auto text-primary-400">●</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ThemePicker;

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTerminal } from '../context/TerminalContext';

// Perfil minimizado: o destaque da primeira tela e o produto
const ProfileCard = () => {
  const { translations, language } = useLanguage();
  const { openMatrix } = useTerminal();
  const [open, setOpen] = useState(false);
  const Arrow = open ? ChevronDown : ChevronUp;

  return (
    <aside className="hidden md:block fixed right-28 bottom-9 z-40 w-auto max-w-[calc(100vw-8rem)] rounded-2xl border border-primary-500/30 bg-dark-400/95 backdrop-blur shadow-2xl">
      {open && (
        <div className="w-72 max-w-full p-4 pb-1 text-sm">
          <p className="text-primary-200/80">{translations.hero.description}</p>
          <a href="#profile" onClick={() => setOpen(false)} className="block text-center mt-3 px-4 py-2 bg-primary-500 text-dark-600 rounded-full font-semibold">
            {language === 'pt' ? 'Ver perfil completo' : 'See full profile'}
          </a>
          <div className="flex flex-wrap gap-2 mt-3">
            <a href="#projects" onClick={() => setOpen(false)} className="px-4 py-1.5 border border-primary-500/40 text-primary-100 rounded-full">
              {translations.hero.viewProjects}
            </a>
            <a href="#contact" onClick={() => setOpen(false)} className="px-4 py-1.5 border border-primary-500/40 text-primary-100 rounded-full">
              {translations.hero.contactBtn}
            </a>
          </div>
          <button type="button" onClick={openMatrix} className="mt-3 font-mono text-xs text-primary-400 hover:underline">
            {language === 'pt' ? 'Escolha seu caminho' : 'Choose your path'}
          </button>
        </div>
      )}
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex w-full items-center gap-3 px-3 py-2 text-left">
        <span className="w-9 h-9 shrink-0 rounded-full bg-primary-500 text-dark-600 font-bold flex items-center justify-center">LM</span>
        <span className="min-w-0 leading-tight">
          <span className="block text-sm font-semibold text-white truncate">Lucas Moreira</span>
          <span className="block text-xs text-primary-200/70 truncate">{translations.hero.role}</span>
        </span>
        <Arrow className="w-4 h-4 shrink-0 text-primary-400 ml-auto" />
      </button>
    </aside>
  );
};

export default ProfileCard;

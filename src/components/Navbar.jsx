import { useState, useEffect, useContext } from 'react';
import { TerminalContext } from '../context/TerminalContext';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ThemePicker from './ThemePicker';

const Navbar = ({ links: customLinks, logoHref = '#' }) => {
  const { translations, setLanguage, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  // a pagina /3d/ usa este menu sem terminal
  const terminal = useContext(TerminalContext);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const links = customLinks || [
    { name: translations.navbar.about, href: '#about' },
    { name: translations.navbar.skills, href: '#skills' },
    { name: translations.navbar.projects, href: '#projects' },
    { name: translations.navbar.experience, href: '#experience' },
    { name: translations.navbar.education, href: '#education' },
    { name: translations.navbar.contact, href: '#contact' },
    { name: translations.navbar.threeD, href: '/3d/', highlight: true, id: 'nav-3d' },
  ];

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: -100 },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-[61] bg-dark-500/95 md:bg-dark-500/80 backdrop-blur-md border-b border-dark-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <a href={logoHref} className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-400 via-primary-400 to-emerald-500">
              LM
            </a>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {links.map((link) => (
                <a
                  key={link.name}
                  id={link.id}
                  href={link.href}
                  className={link.highlight
                    ? 'text-highlight-400 hover:text-white hover:bg-dark-200 px-3 py-2 rounded-md text-sm font-semibold transition-colors'
                    : 'text-primary-200 hover:text-white hover:bg-dark-200 px-3 py-2 rounded-md text-sm font-medium transition-colors'}
                >
                  {link.name}
                </a>
              ))}
              <ThemePicker />
              <div id="language-selector" className="flex items-center gap-2 ml-4 pl-4 border-l border-dark-100">
                <button 
                  onClick={() => setLanguage('pt')} 
                  className={`p-1.5 rounded-md transition-colors ${language === 'pt' ? 'bg-dark-200 text-white' : 'text-primary-300 hover:text-white hover:bg-dark-200/50'}`}
                  title="Português"
                >
                  🇧🇷
                </button>
                <button 
                  id="us-language-button"
                  onClick={() => setLanguage('en')} 
                  className={`p-1.5 rounded-md transition-colors ${language === 'en' ? 'bg-dark-200 text-white' : 'text-primary-300 hover:text-white hover:bg-dark-200/50'}`}
                  title="English"
                >
                  🇺🇸
                </button>
              </div>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-primary-200 hover:text-white p-2"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-dark-500 border-b border-dark-200 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-primary-200 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
              >
                {link.name}
              </a>
            ))}
            {terminal && (
              <div className="mt-2 pt-2 border-t border-dark-200">
                <a href="#profile" onClick={() => setIsOpen(false)} className="text-primary-200 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                  {language === 'pt' ? 'Meu perfil' : 'My profile'}
                </a>
                <button type="button" onClick={() => { setIsOpen(false); terminal.openTerminal(); }} className="text-primary-200 hover:text-white block w-full text-left px-3 py-2 rounded-md text-base font-mono">
                  &gt;_ Terminal
                </button>
              </div>
            )}
            <div className="px-3 py-2 mt-2 border-t border-dark-200 [&_ul]:left-0 [&_ul]:right-auto"><ThemePicker /></div>
            <div className="flex items-center gap-4 px-3 py-2 border-t border-dark-200">
              <button 
                onClick={() => { setLanguage('pt'); setIsOpen(false); }} 
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${language === 'pt' ? 'bg-dark-200 text-white' : 'text-primary-300'}`}
              >
                🇧🇷 Português
              </button>
              <button 
                onClick={() => { setLanguage('en'); setIsOpen(false); }} 
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${language === 'en' ? 'bg-dark-200 text-white' : 'text-primary-300'}`}
              >
                🇺🇸 English
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;

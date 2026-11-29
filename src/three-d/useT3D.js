import { useLanguage } from '../context/LanguageContext';
import { T3D } from './data';

// Textos da pagina 3D no idioma escolhido no site (pt/en).
export const useT3D = () => {
  const { language } = useLanguage();
  return T3D[language] || T3D.pt;
};

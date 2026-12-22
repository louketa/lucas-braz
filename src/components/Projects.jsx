import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import RegolithShowcase from './projects/RegolithShowcase';
import ReelsShowcase from './projects/ReelsShowcase';
import FacilitaShowcase from './projects/FacilitaShowcase';
import Lab from './projects/Lab';

const PROJECTS = [RegolithShowcase, ReelsShowcase, FacilitaShowcase];
const MotionDiv = motion.div;

const Projects = () => {
  const { translations, language } = useLanguage();
  const [activeProject, setActiveProject] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const ActiveProject = PROJECTS[activeProject];

  const goToProject = (index) => {
    setSlideDirection(index >= activeProject ? 1 : -1);
    setActiveProject(index);
  };

  const onTrackKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToProject(Math.min(activeProject + 1, PROJECTS.length - 1));
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToProject(Math.max(activeProject - 1, 0));
    }
  };

  return (
    <section id="projects" className="pt-12 pb-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <MotionDiv
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <div className="flex flex-col gap-4 mb-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-3xl md:text-5xl font-bold text-primary-400">{translations.projects.title}</h2>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <button
              type="button"
              onClick={() => goToProject(Math.max(activeProject - 1, 0))}
              disabled={activeProject === 0}
              aria-label={language === 'en' ? 'Previous project' : 'Projeto anterior'}
              className="inline-flex items-center gap-2 rounded-full border border-primary-500/25 px-4 py-2 text-sm text-primary-200 hover:border-primary-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{language === 'en' ? 'Previous' : 'Anterior'}</span>
            </button>

            <div className="flex items-center gap-2" aria-label={translations.projects.title}>
              {PROJECTS.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => goToProject(index)}
                  aria-label={`${translations.projects.title} ${index + 1}`}
                  aria-current={activeProject === index ? 'step' : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 ${activeProject === index ? 'w-8 bg-primary-400' : 'w-2.5 bg-primary-100/25 hover:bg-primary-100/60'}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToProject(Math.min(activeProject + 1, PROJECTS.length - 1))}
              disabled={activeProject === PROJECTS.length - 1}
              aria-label={language === 'en' ? 'Next project' : 'Próximo projeto'}
              className="inline-flex items-center gap-2 rounded-full border border-primary-500/25 px-4 py-2 text-sm text-primary-200 hover:border-primary-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <span className="hidden sm:inline">{language === 'en' ? 'Next' : 'Próximo'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <p className="text-lg text-primary-100/70 max-w-3xl">{translations.projects.intro}</p>
      </MotionDiv>

      <div className="flex items-center justify-between gap-4 mt-5 mb-3 text-xs sm:text-sm text-primary-300/60">
        <p>{language === 'en' ? 'Use the arrows to explore' : 'Use as setas para explorar'}</p>
        <span className="shrink-0 font-mono">{String(activeProject + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</span>
      </div>

      <div
        role="region"
        aria-label={translations.projects.title}
        tabIndex={0}
        onKeyDown={onTrackKeyDown}
        className="overflow-hidden pb-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-400 rounded-3xl"
      >
        <MotionDiv
          key={activeProject}
          initial={{ x: slideDirection * 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="w-full"
        >
          <ActiveProject />
        </MotionDiv>
      </div>

      <div className="mt-4">
        <Lab />
      </div>
    </section>
  );
};

export default Projects;

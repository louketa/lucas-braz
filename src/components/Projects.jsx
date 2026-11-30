import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import RegolithShowcase from './projects/RegolithShowcase';
import ReelsShowcase from './projects/ReelsShowcase';
import FacilitaShowcase from './projects/FacilitaShowcase';
import CaliopeShowcase from './projects/CaliopeShowcase';
import Lab from './projects/Lab';

const Projects = () => {
  const { translations } = useLanguage();
  return (
    <section id="projects" className="py-24 px-5 sm:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="mb-14"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-primary-400">{translations.projects.title}</h2>
        <p className="text-lg text-primary-100/70 max-w-3xl">{translations.projects.intro}</p>
      </motion.div>

      <div className="space-y-10">
        <RegolithShowcase />
        <ReelsShowcase />
        <FacilitaShowcase />
        <CaliopeShowcase />
      </div>

      <div className="mt-24">
        <Lab />
      </div>
    </section>
  );
};

export default Projects;

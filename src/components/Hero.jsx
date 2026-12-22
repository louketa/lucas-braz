import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import TypingBackground from './TypingBackground';
import { useLanguage } from '../context/LanguageContext';

const MotionDiv = motion.div;
const MotionP = motion.p;
const MotionImg = motion.img;

const Hero = () => {
  const { translations } = useLanguage();

  return (
    <section id="profile" className="min-h-screen flex flex-col justify-center items-center text-center p-8 relative overflow-hidden bg-dark-500">
      <TypingBackground />
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 via-teal-900/20 to-cyan-900/20 -z-10" />
      
      <MotionDiv
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-5xl"
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-accent-400 to-emerald-400 mb-5">
          {translations.hero.headline}
        </h1>
        <p className="text-sm md:text-base font-mono tracking-wide text-primary-300">
          {translations.hero.tagline}
        </p>
      </MotionDiv>

      <MotionP
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-lg md:text-xl text-primary-200/80 max-w-3xl mt-6 relative z-10"
      >
        {translations.hero.description}
      </MotionP>

      <div className="flex flex-wrap justify-center gap-3 mt-7 relative z-10" aria-label={translations.hero.experience}>
        <span className="px-4 py-2 rounded-full border border-primary-400/40 bg-dark-300/60 text-primary-100 text-sm font-semibold">
          {translations.hero.experience}
        </span>
        {translations.hero.areas.map((area) => (
          <span key={area} className="px-4 py-2 rounded-full border border-primary-500/20 bg-dark-300/40 text-primary-200 text-sm">
            {area}
          </span>
        ))}
      </div>

      <MotionDiv
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-8 relative z-10"
      >
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-primary-500 hover:bg-primary-400 text-dark-600 rounded-full font-semibold transition-all shadow-lg shadow-primary-500/40"
          >
            {translations.hero.viewProjects}
          </a>
          <a
            href="https://github.com/louketa"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-accent-500/50 hover:border-accent-400 text-primary-100 rounded-full font-medium transition-all hover:bg-accent-500/10"
          >
            {translations.hero.githubBtn}
          </a>
        </div>
      </MotionDiv>

      <MotionDiv
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-10"
      >
        <ArrowDown className="w-8 h-8 text-primary-600" />
      </MotionDiv>

      {/* Floating Tech Stack Icons */}
      <MotionImg
        src={`${import.meta.env.BASE_URL}images/PHP-logo.svg.png`}
        alt="PHP"
        className="absolute left-5 top-20 md:left-20 md:top-32 w-16 h-16 md:w-24 md:h-24 object-contain opacity-30 hover:opacity-60 transition-opacity duration-300"
        initial={{ opacity: 0, x: -50 }}
        animate={{ 
          opacity: 0.3, 
          x: 0,
          y: [0, -15, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ 
          opacity: { duration: 1 },
          x: { duration: 1 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }}
      />
      
      <MotionImg
        src={`${import.meta.env.BASE_URL}images/Typescript_logo_2020.svg.png`}
        alt="TypeScript"
        className="absolute right-5 bottom-32 md:right-20 md:bottom-40 w-16 h-16 md:w-24 md:h-24 object-contain opacity-30 hover:opacity-60 transition-opacity duration-300"
        initial={{ opacity: 0, x: 50 }}
        animate={{ 
          opacity: 0.3, 
          x: 0,
          y: [0, 15, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          opacity: { duration: 1 },
          x: { duration: 1 },
          y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }}
      />
      <MotionImg
        src={`${import.meta.env.BASE_URL}images/rust-logo.svg`}
        alt="Rust"
        className="absolute right-5 top-24 md:right-24 md:top-36 w-20 h-20 md:w-28 md:h-28 object-contain opacity-60 hover:opacity-90 transition-opacity duration-300 drop-shadow-[0_0_22px_rgba(244,102,35,0.5)]"
        initial={{ opacity: 0, x: 50 }}
        animate={{
          opacity: 0.6,
          x: 0,
          y: [0, -12, 0],
          rotate: [0, 360],
        }}
        transition={{
          opacity: { duration: 1 },
          x: { duration: 1 },
          y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 24, repeat: Infinity, ease: "linear" }
        }}
      />
    </section>
  );
};

export default Hero;

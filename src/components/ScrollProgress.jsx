import { motion, useScroll, useSpring } from 'framer-motion';

// Barra fina no topo mostrando quanto da página já foi rolado
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-0.5 origin-left z-[60] bg-gradient-to-r from-accent-400 via-primary-400 to-highlight-400"
    />
  );
};

export default ScrollProgress;

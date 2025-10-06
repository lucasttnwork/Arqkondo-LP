/**
 * ScrollProgressBar - Barra de progresso de scroll
 * Mostra visualmente quanto o usuário scrollou na página
 */

import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  
  // Suavizar o progresso com spring
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gray-900 origin-left z-[100]"
      style={{ scaleX }}
    />
  );
};

export default ScrollProgressBar;


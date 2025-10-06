/**
 * MouseFollowGradient - Background gradiente que segue o cursor
 * Cria profundidade visual e interatividade sutil
 */

import { useEffect } from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';

export const MouseFollowGradient = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Suavizar o movimento para não ser muito agressivo
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  // Criar gradiente radial que segue o mouse
  const backgroundGradient = useMotionTemplate`
    radial-gradient(
      600px circle at ${mouseX}px ${mouseY}px,
      rgba(0, 0, 0, 0.03),
      transparent 80%
    )
  `;

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-0"
      style={{
        background: backgroundGradient,
      }}
    />
  );
};

export default MouseFollowGradient;


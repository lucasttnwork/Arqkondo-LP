/**
 * ServiceCard3D - Card premium com efeito 3D e microinterações
 * Features: 3D tilt, glare effect, smooth transitions
 */

import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface ServiceCard3DProps {
  title: string;
  description: string;
  image: string;
  index: number;
}

export const ServiceCard3D = ({
  title,
  description,
  image,
  index,
}: ServiceCard3DProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Motion values para mouse position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring para suavizar movimentos
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 150,
    damping: 15,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 150,
    damping: 15,
  });

  // Parallax removido para melhor performance e UX

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;

    // Normalizar para -0.5 a 0.5
    const normalizedX = (mouseXPos / width - 0.5);
    const normalizedY = (mouseYPos / height - 0.5);

    mouseX.set(normalizedX);
    mouseY.set(normalizedY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  // Calcular delay diagonal para stagger effect
  const row = Math.floor(index / 3);
  const col = index % 3;
  const diagonalDelay = (row + col) * 0.08;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.6,
        delay: diagonalDelay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      style={{
        perspective: 1000,
        rotateX,
        rotateY,
      }}
      className="group relative overflow-hidden rounded-2xl aspect-square cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
    >
      {/* Imagem sem parallax */}
      <div className="absolute inset-0 w-full h-full">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
          animate={{
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>

      {/* Gradiente overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/90 z-10 rounded-2xl pointer-events-none" />

      {/* Border branca */}
      <motion.div
        className="absolute inset-0 rounded-2xl border-2 z-20 pointer-events-none"
        animate={{
          borderColor: isHovered ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 bg-black/30 z-5 rounded-2xl pointer-events-none"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Glare Effect - Efeito de brilho diagonal no hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none z-25 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="absolute inset-0 w-full h-full"
          style={{
            background: 'linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.4) 50%, transparent 70%)',
          }}
          initial={{ x: '-100%', y: '-100%' }}
          animate={isHovered ? { x: '100%', y: '100%' } : { x: '-100%', y: '-100%' }}
          transition={{
            duration: 0.8,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Conteúdo */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-20 text-white pointer-events-none">
        <motion.h3
          className="text-xl font-bold mb-1.5 relative"
          animate={{
            y: isHovered ? -4 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          {title}
          
          {/* Underline animado */}
          <motion.div
            className="absolute -bottom-1 left-0 h-0.5 bg-white"
            animate={{ width: isHovered ? '100%' : 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.h3>

        <motion.p
          className="text-xs text-gray-200 leading-snug"
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : 10,
          }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {description}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default ServiceCard3D;

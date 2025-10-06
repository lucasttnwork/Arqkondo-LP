/**
 * TextReveal - Animação de revelação de texto word by word
 * Cria efeito dramático de construção do título
 */

import { motion } from 'framer-motion';
import { DURATIONS, EASINGS, STAGGER } from '../lib/animations';

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export const TextReveal = ({
  text,
  className = '',
  delay = 0,
  as: Component = 'h1',
}: TextRevealProps) => {
  // Dividir texto em palavras mantendo espaços e tags HTML
  const words = text.split(/(\s+|<[^>]*>)/g).filter(Boolean);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: STAGGER.fast,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      filter: 'blur(8px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: DURATIONS.medium,
        ease: EASINGS.easeOutQuart,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={className}
    >
      <Component className="inline">
        {words.map((word, index) => {
          // Se for uma tag HTML, renderizar sem animação
          if (word.startsWith('<')) {
            return <span key={index} dangerouslySetInnerHTML={{ __html: word }} />;
          }

          // Se for apenas espaço em branco, renderizar sem animação
          if (word.trim() === '') {
            return <span key={index}>{word}</span>;
          }

          // Palavras normais com animação
          return (
            <motion.span
              key={index}
              variants={wordVariants}
              className="inline-block"
              style={{ display: 'inline-block' }}
            >
              {word}
            </motion.span>
          );
        })}
      </Component>
    </motion.div>
  );
};

export default TextReveal;


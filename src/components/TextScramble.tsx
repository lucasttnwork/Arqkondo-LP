/**
 * TextScramble - Efeito de texto que "desembaralha"
 * Inspirado em hackers/cyberpunk aesthetic
 */

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface TextScrambleProps {
  text: string;
  className?: string;
  speed?: number;
  scrambleSpeed?: number;
  characters?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  trigger?: boolean;
}

export const TextScramble = ({
  text,
  className = '',
  speed = 50,
  scrambleSpeed = 20,
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*',
  as: Component = 'span',
  trigger = true,
}: TextScrambleProps) => {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const frameRef = useRef<number>();
  const currentIndexRef = useRef(0);

  useEffect(() => {
    if (!trigger) return;

    setIsComplete(false);
    setDisplayText('');
    currentIndexRef.current = 0;

    let scrambleInterval: ReturnType<typeof setInterval>;

    // Função para embaralhar caracteres restantes
    const scrambleRest = () => {
      const revealed = text.slice(0, currentIndexRef.current);
      const remaining = text.slice(currentIndexRef.current);
      
      const scrambled = remaining
        .split('')
        .map((char) => {
          if (char === ' ') return ' ';
          return characters[Math.floor(Math.random() * characters.length)];
        })
        .join('');

      setDisplayText(revealed + scrambled);
    };

    // Intervalo de embaralhamento
    scrambleInterval = setInterval(scrambleRest, scrambleSpeed);

    // Função para revelar próximo caractere
    const revealNext = () => {
      if (currentIndexRef.current < text.length) {
        currentIndexRef.current++;
        
        if (currentIndexRef.current === text.length) {
          setDisplayText(text);
          setIsComplete(true);
          clearInterval(scrambleInterval);
        } else {
          frameRef.current = window.setTimeout(revealNext, speed);
        }
      }
    };

    // Iniciar revelação
    frameRef.current = window.setTimeout(revealNext, speed);

    // Cleanup
    return () => {
      if (frameRef.current) {
        clearTimeout(frameRef.current);
      }
      if (scrambleInterval) {
        clearInterval(scrambleInterval);
      }
    };
  }, [text, speed, scrambleSpeed, characters, trigger]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Component className={className}>
        {displayText || text}
        {!isComplete && (
          <motion.span
            className="inline-block w-1 h-[1em] bg-current ml-1 align-middle"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        )}
      </Component>
    </motion.div>
  );
};

export default TextScramble;


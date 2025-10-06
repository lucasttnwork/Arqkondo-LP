/**
 * Hook customizado para animações baseadas em scroll
 * Usa react-intersection-observer para detectar quando elementos entram na viewport
 */

import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';

interface UseScrollTriggerOptions {
  /**
   * Trigger apenas uma vez quando o elemento entra na viewport
   * @default true
   */
  once?: boolean;
  
  /**
   * Margem para trigger antes/depois do elemento entrar na viewport
   * @default '0px'
   * @example '-100px' (trigger 100px antes)
   */
  rootMargin?: string;
  
  /**
   * Porcentagem do elemento que deve estar visível para trigger
   * @default 0.1 (10%)
   */
  threshold?: number | number[];
  
  /**
   * Delay em ms antes de marcar como in view
   * @default 0
   */
  delay?: number;
}

export const useScrollTrigger = (options: UseScrollTriggerOptions = {}) => {
  const {
    once = true,
    rootMargin = '0px',
    threshold = 0.1,
    delay = 0,
  } = options;

  const [ref, inView] = useInView({
    triggerOnce: once,
    rootMargin,
    threshold,
  });

  const [delayedInView, setDelayedInView] = useState(false);

  useEffect(() => {
    if (inView && delay > 0) {
      const timer = setTimeout(() => {
        setDelayedInView(true);
      }, delay);
      
      return () => clearTimeout(timer);
    } else if (inView) {
      setDelayedInView(true);
    }
  }, [inView, delay]);

  return {
    ref,
    inView: delay > 0 ? delayedInView : inView,
  };
};

/**
 * Hook para múltiplos elementos com stagger
 */
export const useScrollTriggerStagger = (
  count: number,
  options: UseScrollTriggerOptions = {}
) => {
  const triggers = Array.from({ length: count }, () => 
    useScrollTrigger(options)
  );

  return triggers;
};

/**
 * Hook para detectar scroll direction
 */
export const useScrollDirection = () => {
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null);
  const [prevScrollY, setPrevScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > prevScrollY) {
        setScrollDirection('down');
      } else if (currentScrollY < prevScrollY) {
        setScrollDirection('up');
      }
      
      setPrevScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollY]);

  return scrollDirection;
};

/**
 * Hook para detectar scroll progress (0-1)
 */
export const useScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      
      const totalScroll = documentHeight - windowHeight;
      const currentProgress = scrollTop / totalScroll;
      
      setProgress(Math.min(Math.max(currentProgress, 0), 1));
    };

    handleScroll(); // Initial calculation
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return progress;
};

/**
 * Hook para parallax effect baseado em scroll
 */
export const useParallax = (speed: number = 0.5) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY * speed);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return offset;
};

export default useScrollTrigger;


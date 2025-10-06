/**
 * Hook para integração do Lenis Smooth Scroll
 * Proporciona experiência de scroll suave e natural
 */

import { useEffect, useRef, useCallback } from 'react';
import Lenis from '@studio-freight/lenis';

interface UseSmoothScrollOptions {
  /**
   * Duração da suavização do scroll
   * @default 1.2
   */
  duration?: number;
  
  /**
   * Função de easing customizada
   * @default (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
   */
  easing?: (t: number) => number;
  
  /**
   * Direção do scroll permitida
   * @default 'vertical'
   */
  orientation?: 'vertical' | 'horizontal';
  
  /**
   * Suavização do scroll
   * @default true
   */
  smooth?: boolean;
  
  /**
   * Suavização em dispositivos touch
   * @default false (melhor performance em mobile)
   */
  smoothTouch?: boolean;
  
  /**
   * Callback quando o scroll acontece
   */
  onScroll?: (lenis: Lenis) => void;
}

export const useSmoothScroll = (options: UseSmoothScrollOptions = {}) => {
  const lenisRef = useRef<Lenis | null>(null);
  const rafRef = useRef<number | null>(null);

  const {
    duration = 1.2,
    easing = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation = 'vertical',
    smooth = true,
    smoothTouch = false,
    onScroll,
  } = options;

  // Inicializar Lenis
  useEffect(() => {
    // Verificar se já existe uma instância
    if (lenisRef.current) {
      lenisRef.current.destroy();
    }

    // Criar instância do Lenis com configurações otimizadas
    const lenis = new Lenis({
      duration,
      easing,
      orientation,
      gestureOrientation: orientation,
      smoothWheel: smooth,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
      syncTouch: false, // Importante para evitar conflitos
      syncTouchLerp: 0.1,
      touchInertiaMultiplier: 35,
      // @ts-ignore
      prevent: (node: any) => node.classList.contains('no-smooth-scroll'), // Permitir disable em elementos específicos
    });

    lenisRef.current = lenis;

    // Setup do callback de scroll
    if (onScroll) {
      lenis.on('scroll', () => {
        onScroll(lenis);
      });
    }

    // RequestAnimationFrame loop otimizado
    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);
    rafRef.current = rafId;

    // Integração com GSAP ScrollTrigger (se disponível)
    if (typeof window !== 'undefined' && (window as any).ScrollTrigger) {
      lenis.on('scroll', (window as any).ScrollTrigger.update);
    }

    // Cleanup
    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
  }, [duration, easing, orientation, smooth, smoothTouch, onScroll]);

  // Método para scroll suave até um elemento ou posição
  const scrollTo = useCallback((target: string | number | HTMLElement, options?: {
    offset?: number;
    duration?: number;
    easing?: (t: number) => number;
    immediate?: boolean;
  }) => {
    if (!lenisRef.current) return;

    lenisRef.current.scrollTo(target, {
      offset: options?.offset ?? 0,
      duration: options?.duration,
      easing: options?.easing,
      immediate: options?.immediate ?? false,
    });
  }, []);

  // Método para parar o scroll
  const stop = useCallback(() => {
    if (!lenisRef.current) return;
    lenisRef.current.stop();
  }, []);

  // Método para retomar o scroll
  const start = useCallback(() => {
    if (!lenisRef.current) return;
    lenisRef.current.start();
  }, []);

  return {
    lenis: lenisRef.current,
    scrollTo,
    stop,
    start,
  };
};

/**
 * Hook simplificado para scroll suave até âncoras
 */
export const useSmoothScrollToAnchor = () => {
  const { scrollTo } = useSmoothScroll();

  const scrollToAnchor = useCallback((anchorId: string, offset: number = 0) => {
    const element = document.getElementById(anchorId);
    if (!element) {
      console.warn(`Elemento com id "${anchorId}" não encontrado`);
      return;
    }

    scrollTo(element, { offset });
  }, [scrollTo]);

  return scrollToAnchor;
};

export default useSmoothScroll;


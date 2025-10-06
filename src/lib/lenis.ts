/**
 * Configuração global do Lenis Smooth Scroll
 * Arquivo de configuração centralizado
 */

import Lenis from '@studio-freight/lenis';

/**
 * Configuração padrão do Lenis
 */
export const lenisConfig = {
  duration: 1.2,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical' as const,
  gestureOrientation: 'vertical' as const,
  smoothWheel: true,
  smoothTouch: false, // Desabilitado em mobile para melhor performance
  wheelMultiplier: 1,
  touchMultiplier: 2,
  infinite: false,
};

/**
 * Cria e retorna uma instância do Lenis com configurações customizadas
 */
export const createLenis = (customConfig: Partial<typeof lenisConfig> = {}) => {
  return new Lenis({
    ...lenisConfig,
    ...customConfig,
  });
};

/**
 * Inicializa o Lenis e retorna métodos de controle
 */
export const initLenis = (customConfig: Partial<typeof lenisConfig> = {}) => {
  const lenis = createLenis(customConfig);
  let rafId: number | null = null;

  // RequestAnimationFrame loop
  const raf = (time: number) => {
    lenis.raf(time);
    rafId = requestAnimationFrame(raf);
  };

  rafId = requestAnimationFrame(raf);

  // Integração com GSAP ScrollTrigger (se disponível)
  if (typeof window !== 'undefined' && (window as any).ScrollTrigger) {
    lenis.on('scroll', (window as any).ScrollTrigger.update);
    (window as any).ScrollTrigger.defaults({ scroller: lenis });
  }

  // Métodos de controle
  const destroy = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
    }
    lenis.destroy();
  };

  const scrollTo = (
    target: string | number | HTMLElement,
    options?: {
      offset?: number;
      duration?: number;
      easing?: (t: number) => number;
      immediate?: boolean;
    }
  ) => {
    lenis.scrollTo(target, options);
  };

  const stop = () => {
    lenis.stop();
  };

  const start = () => {
    lenis.start();
  };

  return {
    lenis,
    destroy,
    scrollTo,
    stop,
    start,
  };
};

/**
 * Helper para scroll suave até âncora
 */
export const scrollToAnchor = (
  lenis: Lenis | null,
  anchorId: string,
  offset: number = 0
) => {
  if (!lenis) {
    console.warn('Lenis não inicializado');
    return;
  }

  const element = document.getElementById(anchorId);
  if (!element) {
    console.warn(`Elemento com id "${anchorId}" não encontrado`);
    return;
  }

  lenis.scrollTo(element, { offset });
};

/**
 * Helper para scroll suave até topo
 */
export const scrollToTop = (lenis: Lenis | null, immediate: boolean = false) => {
  if (!lenis) {
    console.warn('Lenis não inicializado');
    return;
  }

  lenis.scrollTo(0, { immediate });
};

export default {
  config: lenisConfig,
  create: createLenis,
  init: initLenis,
  scrollToAnchor,
  scrollToTop,
};


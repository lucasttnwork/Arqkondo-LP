/**
 * Sistema de Design de Animações
 * Constantes reutilizáveis para manter consistência em todas as animações
 */

// ============================================
// DURAÇÕES
// ============================================
export const DURATIONS = {
  instant: 0.1,
  fast: 0.2,
  normal: 0.4,
  medium: 0.6,
  slow: 0.8,
  slower: 1.2,
  slowest: 2,
} as const;

// ============================================
// EASINGS
// ============================================
export const EASINGS = {
  // Cubic
  easeInCubic: [0.32, 0, 0.67, 0],
  easeOutCubic: [0.33, 1, 0.68, 1],
  easeInOutCubic: [0.65, 0, 0.35, 1],
  
  // Quart
  easeInQuart: [0.5, 0, 0.75, 0],
  easeOutQuart: [0.25, 1, 0.5, 1],
  easeInOutQuart: [0.76, 0, 0.24, 1],
  
  // Expo
  easeInExpo: [0.7, 0, 0.84, 0],
  easeOutExpo: [0.16, 1, 0.3, 1],
  easeInOutExpo: [0.87, 0, 0.13, 1],
  
  // Circ
  easeInCirc: [0.55, 0, 1, 0.45],
  easeOutCirc: [0, 0.55, 0.45, 1],
  easeInOutCirc: [0.85, 0, 0.15, 1],
  
  // Custom
  smooth: [0.43, 0.13, 0.23, 0.96],
  snappy: [0.34, 1.56, 0.64, 1],
} as const;

// ============================================
// SPRING CONFIGS (para Framer Motion)
// ============================================
export const SPRING = {
  gentle: {
    type: "spring" as const,
    stiffness: 100,
    damping: 20,
  },
  
  smooth: {
    type: "spring" as const,
    stiffness: 150,
    damping: 25,
  },
  
  bouncy: {
    type: "spring" as const,
    stiffness: 300,
    damping: 20,
  },
  
  snappy: {
    type: "spring" as const,
    stiffness: 400,
    damping: 30,
  },
  
  responsive: {
    type: "spring" as const,
    stiffness: 500,
    damping: 40,
  },
} as const;

// ============================================
// DELAYS
// ============================================
export const DELAYS = {
  none: 0,
  tiny: 0.05,
  small: 0.1,
  medium: 0.2,
  large: 0.3,
  huge: 0.5,
} as const;

// ============================================
// STAGGER
// ============================================
export const STAGGER = {
  fast: 0.05,
  normal: 0.1,
  slow: 0.15,
  slower: 0.2,
} as const;

// ============================================
// FRAMER MOTION VARIANTS
// ============================================

// Fade variants
export const fadeVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

// Slide variants
export const slideUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: DURATIONS.medium,
      ease: EASINGS.easeOutQuart,
    }
  },
};

export const slideDownVariants = {
  hidden: { opacity: 0, y: -40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: DURATIONS.medium,
      ease: EASINGS.easeOutQuart,
    }
  },
};

export const slideLeftVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: DURATIONS.medium,
      ease: EASINGS.easeOutQuart,
    }
  },
};

export const slideRightVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: DURATIONS.medium,
      ease: EASINGS.easeOutQuart,
    }
  },
};

// Scale variants
export const scaleVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: DURATIONS.medium,
      ease: EASINGS.easeOutQuart,
    }
  },
};

export const scaleUpVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: DURATIONS.slow,
      ease: EASINGS.easeOutCubic,
    }
  },
};

// Stagger container variants
export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: STAGGER.normal,
      delayChildren: DELAYS.small,
    },
  },
};

export const staggerContainerFastVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: STAGGER.fast,
      delayChildren: DELAYS.tiny,
    },
  },
};

export const staggerContainerSlowVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: STAGGER.slow,
      delayChildren: DELAYS.medium,
    },
  },
};

// Card variants (3D effect)
export const cardVariants = {
  initial: {
    scale: 1,
    rotateX: 0,
    rotateY: 0,
  },
  hover: {
    scale: 1.02,
    rotateX: 5,
    rotateY: 5,
    transition: SPRING.smooth,
  },
};

// Text reveal variants
export const textRevealVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.medium,
      ease: EASINGS.easeOutQuart,
    },
  },
};

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Cria um delay baseado no índice para efeitos stagger
 */
export const createStaggerDelay = (index: number, stagger: number = STAGGER.normal) => {
  return index * stagger;
};

/**
 * Calcula delay diagonal para grid animations
 */
export const createDiagonalStagger = (row: number, col: number, stagger: number = STAGGER.fast) => {
  return (row + col) * stagger;
};

/**
 * Retorna configuração de transição baseada na velocidade desejada
 */
export const getTransition = (speed: keyof typeof DURATIONS, easing: keyof typeof EASINGS = 'easeOutQuart') => ({
  duration: DURATIONS[speed],
  ease: EASINGS[easing],
});

/**
 * Gera variantes customizadas para slide
 */
export const createSlideVariants = (
  direction: 'up' | 'down' | 'left' | 'right',
  distance: number = 40,
  duration: number = DURATIONS.medium
) => {
  const axis = direction === 'up' || direction === 'down' ? 'y' : 'x';
  const value = direction === 'up' || direction === 'left' ? distance : -distance;
  
  return {
    hidden: { opacity: 0, [axis]: value },
    visible: { 
      opacity: 1, 
      [axis]: 0,
      transition: {
        duration,
        ease: EASINGS.easeOutQuart,
      }
    },
  };
};

/**
 * Configuração para respeitar prefers-reduced-motion
 */
export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Retorna animação condicional baseada em prefers-reduced-motion
 */
export const getAccessibleAnimation = (animation: any, fallback: any = { opacity: 1 }) => {
  return prefersReducedMotion() ? fallback : animation;
};

// ============================================
// EXPORT TUDO
// ============================================
export const animations = {
  durations: DURATIONS,
  easings: EASINGS,
  spring: SPRING,
  delays: DELAYS,
  stagger: STAGGER,
  variants: {
    fade: fadeVariants,
    slideUp: slideUpVariants,
    slideDown: slideDownVariants,
    slideLeft: slideLeftVariants,
    slideRight: slideRightVariants,
    scale: scaleVariants,
    scaleUp: scaleUpVariants,
    card: cardVariants,
    textReveal: textRevealVariants,
    staggerContainer: staggerContainerVariants,
    staggerContainerFast: staggerContainerFastVariants,
    staggerContainerSlow: staggerContainerSlowVariants,
  },
  helpers: {
    createStaggerDelay,
    createDiagonalStagger,
    getTransition,
    createSlideVariants,
    prefersReducedMotion,
    getAccessibleAnimation,
  },
};

export default animations;


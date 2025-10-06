/**
 * Hook para usar GSAP ScrollTrigger
 * Parallax avançado e animações baseadas em scroll
 */

import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registrar plugin
gsap.registerPlugin(ScrollTrigger);

interface UseGSAPScrollTriggerOptions {
  trigger: RefObject<HTMLElement> | string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  markers?: boolean;
  onEnter?: () => void;
  onLeave?: () => void;
  onEnterBack?: () => void;
  onLeaveBack?: () => void;
}

export const useGSAPScrollTrigger = (
  animation: gsap.TweenVars,
  options: UseGSAPScrollTriggerOptions
) => {
  useEffect(() => {
    const trigger = typeof options.trigger === 'string' 
      ? options.trigger 
      : options.trigger.current;

    if (!trigger) return;

    const ctx = gsap.context(() => {
      gsap.to(trigger, {
        ...animation,
        scrollTrigger: {
          trigger,
          start: options.start || 'top bottom',
          end: options.end || 'bottom top',
          scrub: options.scrub ?? false,
          markers: options.markers ?? false,
          onEnter: options.onEnter,
          onLeave: options.onLeave,
          onEnterBack: options.onEnterBack,
          onLeaveBack: options.onLeaveBack,
        },
      });
    });

    return () => ctx.revert();
  }, [animation, options]);
};

/**
 * Hook para parallax simples
 */
export const useParallax = (
  elementRef: RefObject<HTMLElement>,
  speed: number = 0.5
) => {
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      gsap.to(element, {
        y: () => window.innerHeight * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, [elementRef, speed]);
};

/**
 * Hook para fade in ao scrollar
 */
export const useFadeInScroll = (
  elementRef: RefObject<HTMLElement>,
  options: {
    from?: 'top' | 'bottom' | 'left' | 'right';
    distance?: number;
    duration?: number;
  } = {}
) => {
  const { from = 'bottom', distance = 50, duration = 1 } = options;

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const fromVars: Record<string, any> = {
      opacity: 0,
    };

    switch (from) {
      case 'top':
        fromVars.y = -distance;
        break;
      case 'bottom':
        fromVars.y = distance;
        break;
      case 'left':
        fromVars.x = -distance;
        break;
      case 'right':
        fromVars.x = distance;
        break;
    }

    const ctx = gsap.context(() => {
      gsap.from(element, {
        ...fromVars,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => ctx.revert();
  }, [elementRef, from, distance, duration]);
};

/**
 * Refresh all ScrollTriggers
 */
export const refreshScrollTrigger = () => {
  ScrollTrigger.refresh();
};

export default useGSAPScrollTrigger;


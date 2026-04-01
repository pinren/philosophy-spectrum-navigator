import type { Variants } from 'framer-motion';

/** 动画时长配置 - 严格 300ms ease-out */
export const ANIMATION_DURATION = 0.3;

/** 通用动画变体 */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: ANIMATION_DURATION, ease: 'easeOut' }
  },
  exit: { 
    opacity: 0,
    transition: { duration: ANIMATION_DURATION, ease: 'easeOut' }
  }
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: ANIMATION_DURATION, ease: 'easeOut' }
  },
  exit: { 
    opacity: 0, 
    y: -20,
    transition: { duration: ANIMATION_DURATION, ease: 'easeOut' }
  }
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: ANIMATION_DURATION, ease: 'easeOut' }
  },
  exit: { 
    opacity: 0, 
    scale: 0.95,
    transition: { duration: ANIMATION_DURATION, ease: 'easeOut' }
  }
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1
    }
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1
    }
  }
};

export const cardExpand: Variants = {
  hidden: { 
    opacity: 0, 
    height: 0,
    transition: { duration: ANIMATION_DURATION, ease: 'easeOut' }
  },
  visible: { 
    opacity: 1, 
    height: 'auto',
    transition: { duration: ANIMATION_DURATION, ease: 'easeOut' }
  },
  exit: { 
    opacity: 0, 
    height: 0,
    transition: { duration: ANIMATION_DURATION, ease: 'easeOut' }
  }
};

export const nodeHover = {
  scale: 1.1,
  transition: { duration: 0.2 }
};

export const nodeTap = {
  scale: 0.95,
  transition: { duration: 0.1 }
};

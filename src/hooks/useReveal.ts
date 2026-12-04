import type { MotionProps } from 'framer-motion';

export const reveal = (delay = 0): MotionProps => ({
  initial: { opacity: 0, y: 34 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.85, delay, ease: [0.25, 0.6, 0.3, 1] },
});

export const stageEasing = [0.32, 0.8, 0.3, 1] as const;

export const reduced = { duration: 0.01, ease: 'linear' as const };

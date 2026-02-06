
export const SPRING = {
  soft: { type: 'spring', stiffness: 100, damping: 15 },
  stiff: { type: 'spring', stiffness: 300, damping: 25 },
  bouncy: { type: 'spring', stiffness: 400, damping: 10 },
};

export const TRANSITION = {
  fast: { duration: 0.2, ease: 'easeOut' },
  medium: { duration: 0.4, ease: 'easeInOut' },
  slow: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }, // Expo-like ease
};

export const FADE_IN = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: TRANSITION.medium,
};

export const STAGGER = (i: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { ...TRANSITION.medium, delay: i * 0.1 },
});

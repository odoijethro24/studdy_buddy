
export const COLORS = {
  light: {
    primary: '#0B1020', // Deep Dark
    secondary: '#1A233A',
    accent: '#0D9488', // Subtle Teal default
    surface: '#FFFFFF', // Pure White
    background: '#F8F9FA',
    text: '#0B1020',
    textMuted: '#4B5563',
    border: '#E5E7EB',
    success: '#059669',
    warning: '#D97706',
    error: '#DC2626',
    glass: 'rgba(255, 255, 255, 0.8)',
    overlay: 'rgba(11, 16, 32, 0.05)',
  },
  dark: {
    primary: '#FFFFFF', // White
    secondary: '#E5E7EB',
    accent: '#14B8A6',
    surface: '#0B1020', // Deep Dark
    background: '#050810',
    text: '#FFFFFF',
    textMuted: '#9CA3AF',
    border: '#1F2937',
    success: '#34D399',
    warning: '#FBBF24',
    error: '#F87171',
    glass: 'rgba(11, 16, 32, 0.8)',
    overlay: 'rgba(255, 255, 255, 0.05)',
  }
};

export const SPACING = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '3rem',   // 48px
};

export const TYPOGRAPHY = {
  display: 'font-black text-4xl tracking-tighter font-display leading-[0.9]',
  h1: 'font-bold text-3xl tracking-tight font-display',
  h2: 'font-bold text-2xl tracking-tight font-display',
  h3: 'font-bold text-xl font-display',
  body: 'text-base font-medium leading-relaxed',
  caption: 'text-[10px] font-black uppercase tracking-[0.2em]',
};

export const SHADOWS = {
  sm: 'shadow-sm',
  md: 'shadow-xl shadow-gray-200/50 dark:shadow-black/20',
  lg: 'shadow-2xl shadow-gray-300/40 dark:shadow-black/40',
  inner: 'shadow-inner',
};

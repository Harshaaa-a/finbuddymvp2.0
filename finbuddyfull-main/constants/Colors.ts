export const Colors = {
  primary: '#1F7A8C',
  primaryDark: '#165A6B',
  primaryLight: '#2E9FAF',
  accent: '#BFDB38',
  accentDark: '#A8C830',
  accentLight: '#D4E85F',
  background: '#F9FAFB',
  backgroundDark: '#F3F4F6',
  text: '#111827',
  textSecondary: '#6B7280',
  textLight: '#9CA3AF',
  white: '#FFFFFF',
  black: '#000000',
  error: '#EF4444',
  errorLight: '#FEE2E2',
  success: '#10B981',
  successLight: '#D1FAE5',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  info: '#3B82F6',
  infoLight: '#DBEAFE',
  cardShadow: 'rgba(0, 0, 0, 0.08)',
  overlay: 'rgba(0, 0, 0, 0.5)',
  border: '#E5E7EB',
  borderLight: '#F3F4F6',
  
  // Gradient colors
  gradients: {
    primary: ['#1F7A8C', '#2E9FAF'],
    accent: ['#BFDB38', '#A8C830'],
    success: ['#10B981', '#059669'],
    sunset: ['#F59E0B', '#EF4444'],
    ocean: ['#3B82F6', '#1F7A8C'],
    forest: ['#10B981', '#059669'],
  },
};

export const Spacing = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  full: 9999,
};

export const FontSizes = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const Typography = {
  // Headings: Proxima Nova Semi Bold, Bold, Extra Bold
  heading: {
    semibold: 'ProximaNova-Semibold',
    bold: 'ProximaNova-Bold',
    extrabold: 'ProximaNova-Extrabold',
  },
  // Body: Proxima Nova Regular, Medium, Light (Print only/Special)
  body: {
    regular: 'ProximaNova-Regular',
    medium: 'ProximaNova-Medium',
    light: 'ProximaNova-Light',
  },
  // Miscellaneous: Proxima Nova Condensed (Substituted with Regular/Bold for now)
  misc: {
    regular: 'ProximaNova-Regular', // Placeholder for Condensed Regular
    bold: 'ProximaNova-Bold',       // Placeholder for Condensed Bold
  },
};

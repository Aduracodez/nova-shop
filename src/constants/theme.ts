export const COLORS = {
  primary: '#111111',
  secondary: '#FFFFFF',
  accent: '#4263EB',
  accentLight: '#EDF2FF',
  background: '#F7F7F8',
  card: '#FFFFFF',
  text: '#1A1A1A',
  textSecondary: '#666666',
  textMuted: '#9E9E9E',
  border: '#EEEEEE',
  borderLight: '#F3F4F6',
  success: '#20A464',
  successLight: '#E8F7F0',
  danger: '#E03131',
  dangerLight: '#FFEAE9',
  warning: '#F59F00',
  warningLight: '#FFF4E6',
  overlay: 'rgba(0, 0, 0, 0.45)',
  surfaceHighlight: '#F0F3F9',
  gold: '#FFB800',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  round: 9999,
};

export const FONTS = {
  regular: {
    fontWeight: '400' as const,
  },
  medium: {
    fontWeight: '500' as const,
  },
  semiBold: {
    fontWeight: '600' as const,
  },
  bold: {
    fontWeight: '700' as const,
  },
  extraBold: {
    fontWeight: '800' as const,
  },
};

export const SHADOWS = {
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },
  elevated: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
  },
};

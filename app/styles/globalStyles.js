// Global Styles - Web versiyonu (React Native'den adapte edildi)

// Color Palette - Mobil versiyondan aynı
export const colors = {
  // Primary Colors
  primary: '#2563eb',
  primaryLight: '#3b82f6',
  primaryDark: '#1d4ed8',
  
  // Secondary Colors
  secondary: '#64748b',
  secondaryLight: '#94a3b8',
  secondaryDark: '#475569',
  
  // Status Colors
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#06b6d4',
  
  // Neutral Colors
  white: '#ffffff',
  black: '#000000',
  gray50: '#f8fafc',
  gray100: '#f1f5f9',
  gray200: '#e2e8f0',
  gray300: '#cbd5e1',
  gray400: '#94a3b8',
  gray500: '#64748b',
  gray600: '#475569',
  gray700: '#334155',
  gray800: '#1e293b',
  gray900: '#0f172a',
  
  // Background Colors
  background: '#ffffff',
  surface: '#f8fafc',
  card: '#ffffff',
  
  // Text Colors
  text: '#1e293b',
  textSecondary: '#64748b',
  textLight: '#94a3b8',
  
  // Border Colors
  border: '#e2e8f0',
  borderLight: '#f1f5f9',
  
  // Shadow
  shadow: '#000000',
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
};

// Spacing - Mobil versiyondan aynı
export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
};

// Typography - Web için adapte edildi
export const typography = {
  h1: {
    fontSize: '32px',
    fontWeight: 'bold',
    lineHeight: '40px',
  },
  h2: {
    fontSize: '24px',
    fontWeight: 'bold',
    lineHeight: '32px',
  },
  h3: {
    fontSize: '20px',
    fontWeight: '600',
    lineHeight: '28px',
  },
  h4: {
    fontSize: '18px',
    fontWeight: '600',
    lineHeight: '24px',
  },
  body: {
    fontSize: '16px',
    fontWeight: '400',
    lineHeight: '24px',
  },
  bodySmall: {
    fontSize: '14px',
    fontWeight: '400',
    lineHeight: '20px',
  },
  caption: {
    fontSize: '12px',
    fontWeight: '400',
    lineHeight: '16px',
  },
  button: {
    fontSize: '16px',
    fontWeight: '600',
    lineHeight: '24px',
  },
};

// Border Radius - Mobil versiyondan aynı
export const borderRadius = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  full: '9999px',
};

// Shadows - Web için CSS box-shadow
export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
};

// Global CSS Classes - Web için
export const globalClasses = {
  // Container Styles
  container: {
    width: '100%',
    minHeight: '100vh',
    backgroundColor: colors.background,
  },
  
  // Layout Styles
  safeArea: {
    width: '100%',
    minHeight: '100vh',
    backgroundColor: colors.background,
  },
  
  scrollContainer: {
    padding: spacing.lg,
    width: '100%',
  },
  
  // Text Styles
  title: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.md,
  },
  
  subtitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  
  bodyText: {
    ...typography.body,
    color: colors.text,
  },
  
  caption: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  
  // Input Styles
  input: {
    border: `1px solid ${colors.border}`,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: '16px',
    backgroundColor: colors.white,
    color: colors.text,
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.2s ease',
  },
  
  inputFocused: {
    borderColor: colors.primary,
    borderWidth: '2px',
  },
  
  inputError: {
    borderColor: colors.error,
  },
  
  label: {
    ...typography.bodySmall,
    color: colors.text,
    marginBottom: spacing.xs,
    fontWeight: '600',
    display: 'block',
  },
  
  // Button Styles
  button: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    textAlign: 'center',
    minHeight: '48px',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  buttonText: {
    ...typography.button,
    color: colors.white,
  },
  
  buttonSecondary: {
    backgroundColor: colors.gray100,
    border: `1px solid ${colors.border}`,
  },
  
  buttonSecondaryText: {
    ...typography.button,
    color: colors.text,
  },
  
  buttonOutline: {
    backgroundColor: 'transparent',
    border: `1px solid ${colors.primary}`,
  },
  
  buttonOutlineText: {
    ...typography.button,
    color: colors.primary,
  },
  
  // Card Styles
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    boxShadow: shadows.sm,
  },
  
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  
  // Layout Styles
  row: {
    display: 'flex',
    alignItems: 'center',
  },
  
  rowBetween: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  column: {
    display: 'flex',
    flexDirection: 'column',
  },
  
  center: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Divider
  divider: {
    height: '1px',
    backgroundColor: colors.border,
    margin: `${spacing.md} 0`,
  },
};

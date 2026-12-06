// Task 4: design tokens for a hypothetical app ("Campus Notes")
import { Platform } from 'react-native';

export const theme = {
  colors: {
    primary: '#4F46E5',
    primaryText: '#FFFFFF',
    secondary: '#0EA5E9',
    background: '#F5F6FA',
    surface: '#FFFFFF',
    text: '#111827',
    textMuted: '#6B7280',
    border: '#E5E7EB',
    success: '#16A34A',
    danger: '#DC2626',
    warning: '#D97706',
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 6, md: 12, lg: 20, pill: 999 },
  typography: {
    title: { fontSize: 22, fontWeight: '700' as const },
    body: { fontSize: 16, fontWeight: '400' as const },
    caption: { fontSize: 12, fontWeight: '500' as const },
    button: { fontSize: 16, fontWeight: '600' as const },
  },
  // Platform-specific elevation (Task 3 uses this)
  shadow: {
    card: Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: { elevation: 6 },
      default: {},
    })!,
  },
} as const;

export type Theme = typeof theme;

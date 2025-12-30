/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

// Cyberpunk color palette
export const CyberpunkColors = {
  neonPink: '#FF00FF',
  neonCyan: '#00FFFF',
  neonGreen: '#39FF14',
  neonBlue: '#0099FF',
  darkPurple: '#1a0033',
  darkBlue: '#000033',
  darkBg: '#0a0a0a',
  darkSurface: '#1a1a2e',
  accentPurple: '#8B00FF',
  accentCyan: '#00D9FF',
};

// Clubhouse-style color palette
export const ClubhouseColors = {
  background: '#000000',
  surface: '#1A1A1A',
  surfaceElevated: '#2A2A2A',
  primary: '#FF6B35', // Orange accent
  secondary: '#4A90E2', // Blue accent
  text: '#FFFFFF',
  textSecondary: '#999999',
  textTertiary: '#666666',
  border: '#333333',
  success: '#4CAF50',
  error: '#F44336',
  americanRed: '#B22234',
  americanBlue: '#3C3B6E',
  americanWhite: '#FFFFFF',
};

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
  cyberpunk: {
    text: CyberpunkColors.neonCyan,
    background: CyberpunkColors.darkBg,
    surface: CyberpunkColors.darkSurface,
    tint: CyberpunkColors.neonPink,
    accent: CyberpunkColors.neonGreen,
    accent2: CyberpunkColors.neonBlue,
    icon: CyberpunkColors.neonCyan,
    glow: CyberpunkColors.accentCyan,
  },
  clubhouse: {
    text: ClubhouseColors.text,
    background: ClubhouseColors.background,
    surface: ClubhouseColors.surface,
    tint: ClubhouseColors.primary,
    icon: ClubhouseColors.textSecondary,
    tabIconDefault: ClubhouseColors.textTertiary,
    tabIconSelected: ClubhouseColors.primary,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

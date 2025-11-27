/**
 * University Queue System Theme - Monochromatic & Grayscale Design
 * Strict hierarchy of blacks, whites, and grays with subtle gradients
 */

import { Platform } from 'react-native';

// Monochromatic grayscale palette
const black = '#000000';
const darkGray = '#1A1A1A';
const mediumGray = '#333333';
const gray = '#666666';
const lightGray = '#999999';
const veryLightGray = '#E5E5E5';
const white = '#FFFFFF';

export const Colors = {
  light: {
    primary: black, // Primary action color - pure black
    primaryGradientStart: mediumGray, // For gradient buttons
    primaryGradientEnd: black,
    accent: mediumGray, // Accent for highlights
    background: '#F8F8F8', // Soft gray background
    card: white, // Pure white cards
    cardBorder: veryLightGray, // Subtle card borders
    text: black, // Primary text - black for hierarchy
    textSecondary: gray, // Secondary text - medium gray
    textTertiary: lightGray, // Tertiary text - light gray
    tint: black,
    icon: mediumGray,
    iconSecondary: lightGray,
    tabIconDefault: gray,
    tabIconSelected: black,
    input: white,
    inputBorder: veryLightGray,
    shadow: black,
    overlay: 'rgba(0, 0, 0, 0.5)',
  },
  dark: {
    primary: white, // Primary action color - pure white
    primaryGradientStart: darkGray, // For gradient buttons
    primaryGradientEnd: black,
    accent: lightGray, // Accent for highlights
    background: '#0A0A0A', // Deep black background
    card: darkGray, // Dark gray cards
    cardBorder: mediumGray, // Subtle card borders
    text: white, // Primary text - white for hierarchy
    textSecondary: lightGray, // Secondary text - light gray
    textTertiary: gray, // Tertiary text - medium gray
    tint: white,
    icon: lightGray,
    iconSecondary: gray,
    tabIconDefault: lightGray,
    tabIconSelected: white,
    input: darkGray,
    inputBorder: mediumGray,
    shadow: black,
    overlay: 'rgba(0, 0, 0, 0.7)',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'Lexend-Regular',
    display: 'Lexend-Bold',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'Lexend-Regular',
    display: 'Lexend-Bold',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "'Lexend', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    display: "'Lexend', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

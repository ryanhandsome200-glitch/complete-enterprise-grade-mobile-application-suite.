/**
 * Base and semantic color tokens.
 * Keep app branding through overrides, not hard-coded feature values.
 */
export const baseColors = {
  slate900: "#0B1220",
  slate800: "#172033",
  slate700: "#273248",
  slate100: "#DCE5F3",
  slate50: "#F6F9FF",
  blue600: "#2563EB",
  blue500: "#3B82F6",
  emerald600: "#059669",
  amber500: "#F59E0B",
  red600: "#DC2626",
  white: "#FFFFFF",
  black: "#000000"
} as const;

export const semanticColors = {
  light: {
    background: baseColors.slate50,
    surface: baseColors.white,
    surfaceMuted: "#EFF4FC",
    textPrimary: baseColors.slate900,
    textSecondary: baseColors.slate700,
    border: "#C9D5EA",
    primary: baseColors.blue600,
    primaryOn: baseColors.white,
    success: baseColors.emerald600,
    warning: baseColors.amber500,
    error: baseColors.red600
  },
  dark: {
    background: "#070B14",
    surface: "#111A2D",
    surfaceMuted: "#1A2640",
    textPrimary: "#ECF3FF",
    textSecondary: "#B4C4E2",
    border: "#2A3B5F",
    primary: "#66A3FF",
    primaryOn: "#07101F",
    success: "#34D399",
    warning: "#FBBF24",
    error: "#F87171"
  }
} as const;

export type ColorMode = keyof typeof semanticColors;

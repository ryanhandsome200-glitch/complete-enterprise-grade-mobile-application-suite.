/**
 * Typography scale tuned for mobile readability.
 */
export const typography = {
  fontFamily: {
    regular: "System",
    medium: "System",
    semibold: "System",
    bold: "System"
  },
  size: {
    caption: 12,
    body: 14,
    bodyLarge: 16,
    title: 20,
    h2: 24,
    h1: 32
  },
  lineHeight: {
    caption: 16,
    body: 20,
    bodyLarge: 24,
    title: 28,
    h2: 32,
    h1: 40
  },
  letterSpacing: {
    tight: -0.2,
    normal: 0,
    wide: 0.2
  }
} as const;

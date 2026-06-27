/**
 * Accessibility guardrails for WCAG-aligned product delivery.
 */
export const accessibilityGuidelines = {
  minimumTouchTargetPx: 44,
  minimumBodyFontSizePx: 14,
  minimumContrastRatio: {
    normalText: 4.5,
    largeText: 3
  },
  requiredPractices: [
    "Provide meaningful accessibility labels for interactive elements.",
    "Ensure focus order follows reading order.",
    "Never convey critical meaning by color alone.",
    "Support dynamic type scaling without truncating critical actions."
  ]
} as const;

/**
 * Motion tokens for smooth transitions and micro-interactions.
 */
export const motion = {
  duration: {
    fast: 120,
    normal: 220,
    slow: 320
  },
  easing: {
    standard: "cubic-bezier(0.2, 0, 0, 1)",
    emphasized: "cubic-bezier(0.2, 0, 0, 1.2)",
    decelerate: "cubic-bezier(0, 0, 0, 1)"
  },
  transitions: {
    pageEnter: "normal + standard",
    pageExit: "normal + decelerate",
    microFeedback: "fast + standard"
  }
} as const;

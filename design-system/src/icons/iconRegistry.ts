/**
 * Canonical icon keys so each app can map to its icon implementation set.
 */
export const iconRegistry = [
  "home",
  "search",
  "chart",
  "user",
  "settings",
  "notification",
  "menu",
  "filter",
  "success",
  "error",
  "info",
  "back"
] as const;

export type IconName = (typeof iconRegistry)[number];

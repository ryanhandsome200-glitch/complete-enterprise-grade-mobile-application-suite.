import type { IconName } from "../icons/iconRegistry";

/**
 * Shared UI primitive contracts.
 * Feature modules should consume these contracts instead of ad-hoc components.
 */
export type CardVariant = "default" | "glass" | "neomorphic";

export type AppCardProps = {
  title: string;
  subtitle?: string;
  icon?: IconName;
  variant?: CardVariant;
  interactive?: boolean;
};

export type AppButtonProps = {
  label: string;
  icon?: IconName;
  loading?: boolean;
  disabled?: boolean;
  onPress: () => void;
};

export type StateViewProps = {
  title: string;
  message: string;
  ctaLabel?: string;
  onCtaPress?: () => void;
};

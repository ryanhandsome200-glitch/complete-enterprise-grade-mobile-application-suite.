import { semanticColors, type ColorMode } from "../tokens/colors";
import { typography } from "../tokens/typography";
import { spacing } from "../tokens/spacing";
import { radius } from "../tokens/radius";
import { elevation } from "../tokens/elevation";

export type DesignTheme = {
  mode: ColorMode;
  colors: (typeof semanticColors)["light"];
  typography: typeof typography;
  spacing: typeof spacing;
  radius: typeof radius;
  elevation: typeof elevation;
};

/**
 * Creates a theme object using shared tokens.
 * Apps can post-process with brand overrides per domain.
 */
export const createTheme = (mode: ColorMode): DesignTheme => ({
  mode,
  colors: semanticColors[mode],
  typography,
  spacing,
  radius,
  elevation
});

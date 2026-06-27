/**
 * Canonical screen registry used to enforce complete UX coverage.
 */
export const screenRegistry = {
  splash: "SplashScreen",
  onboardingWelcome: "OnboardingWelcomeScreen",
  onboardingPermissions: "OnboardingPermissionsScreen",
  authSignIn: "SignInScreen",
  authSignUp: "SignUpScreen",
  authForgotPassword: "ForgotPasswordScreen",
  homeDashboard: "HomeDashboardScreen",
  search: "SearchScreen",
  filters: "FilterPanelScreen",
  notifications: "NotificationsScreen",
  settings: "SettingsScreen",
  successState: "SuccessStateScreen",
  errorState: "ErrorStateScreen",
  emptyState: "EmptyStateScreen"
} as const;

export type AppScreenKey = keyof typeof screenRegistry;

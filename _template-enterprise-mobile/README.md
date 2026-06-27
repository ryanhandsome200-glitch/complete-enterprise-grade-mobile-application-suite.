# Enterprise Mobile App Template

This template defines the minimum production structure expected for each app.

## Mandatory UX Flows

- splash screen
- onboarding sequence
- authentication stack
- home dashboard
- bottom navigation
- drawer navigation (when needed by information depth)
- search and filter experiences
- loading/empty/success/error states

## Required Feature Modules

- `src/features/auth`
- `src/features/dashboard`
- `src/features/search`
- `src/features/notifications`
- `src/features/settings`

## Responsive and Accessibility Requirements

- phone + tablet + landscape layouts.
- dynamic type support and accessible semantics.
- contrast-safe light and dark themes.

## Design Integration

- import all base tokens from `@enterprise/design-system`.
- provide app-specific brand overrides in `src/design/brand.ts`.

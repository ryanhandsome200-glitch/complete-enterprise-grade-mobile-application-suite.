# Installation Guide

## Prerequisites

- Node.js 20+
- pnpm 9+
- Java 21 (LTS)
- Gradle 8+
- Android Studio / Xcode (for React Native platform builds)
- Docker (recommended for local infrastructure parity)

## Repository Bootstrap

1. Clone repository.
2. Install workspace dependencies:
   - `pnpm install`
3. Verify docs completeness:
   - `pnpm docs:check`

## Mobile App Setup

1. Enter target app folder in `apps/`.
2. Install app dependencies (`pnpm install`).
3. Configure environment variables (see `CONFIGURATION.md`).
4. Run platform commands for Android/iOS.

## Backend Service Setup

1. Enter target service folder in `services/`.
2. Build with Gradle (`./gradlew build`).
3. Run service (`./gradlew bootRun`) using local profile.
4. Validate health endpoint and API contract availability.

## Local Infrastructure

- Use Docker Compose for local dependencies (database, cache, broker).
- Seed minimal baseline data for onboarding, role mapping, and test tenants.

## Verification Checklist

- auth flow works for all user roles.
- dashboard renders charts and statistics widgets.
- search/filter latency is within target budget.
- error/success states and dialogs behave correctly.
- dark and light mode both pass contrast checks.

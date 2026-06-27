# Troubleshooting

## Build Fails in Mobile App

- verify Node/pnpm versions match `INSTALLATION.md`.
- clear cache and reinstall dependencies.
- check native toolchain health (Android/iOS SDK setup).

## Service Boot Failure

- validate environment variables and secret references.
- run migration status checks.
- inspect datasource connectivity and profile selection.

## Authentication Errors

- verify token issuer/audience configuration.
- confirm clock drift is within tolerance.
- inspect session revocation and refresh rotation logic.

## Dashboard Data Missing

- verify upstream data ingestion jobs.
- check cache refresh/invalidation routines.
- confirm role/tenant visibility rules.

## Notifications Not Delivered

- inspect provider credentials and channel settings.
- verify event fan-out worker health.
- review user notification preference constraints.

## Slow Search Responses

- inspect query plan and index coverage.
- check cache hit rates and timeout thresholds.
- evaluate payload size and pagination defaults.

# Configuration

## Environment Strategy

Use explicit environment tiers:

- `local`
- `dev`
- `staging`
- `production`

## Mobile Configuration Domains

- API base URLs and timeout policies.
- feature flags and remote configuration keys.
- analytics and crash reporting integrations.
- push notification providers.
- theme, locale, and accessibility defaults.

## Backend Configuration Domains

- datasource settings (pool, retries, migrations).
- security settings (JWT issuer/audience, token expiry, secret references).
- cache and queue configuration.
- object storage configuration.
- observability endpoints and tracing settings.

## Secret Management

- no plaintext secrets in repo.
- source secrets from secure vault or CI secret store.
- enforce rotation and expiration policies per environment.

## Feature Flag Governance

- every flag has owner, lifecycle, and removal date.
- production flags require rollback strategy.
- default values are safe and backward-compatible.

## Performance & Resilience Config

- configure circuit breaker, retry, timeout, and fallback thresholds.
- define cache TTLs and invalidation strategy by resource type.

## Required Config Validation

- fail fast at startup for missing critical config.
- validate schema and value bounds before app boot.

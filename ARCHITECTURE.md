# Architecture

## High-Level Architecture

- **Experience Layer**: React Native clients with shared design system.
- **Application Layer**: Spring Boot APIs enforcing business rules and workflows.
- **Data Layer**: relational persistence + cache + object storage.
- **Integration Layer**: notifications, analytics, and external services.

## Monorepo Folder Structure

- `apps/*`: independently deployable mobile apps.
- `services/*`: backend services by domain boundary.
- `packages/design-system/*`: shared UI tokens/components.
- `docs/*`: operational and technical runbooks.

## Domain-Driven Boundaries

- separate bounded contexts by business capability.
- expose contracts via stable API schemas.
- avoid direct cross-domain database coupling.

## Frontend Architecture

- feature-first modules with shared core primitives.
- navigation shell + role-based route guards.
- domain services for API calls and local caching.
- consistent UI states: loading, empty, error, success.

## Backend Architecture

- layered modules: controller, application service, domain, repository.
- DTO and mapper boundaries to protect domain models.
- transaction control at use-case boundaries.

## Reliability Patterns

- graceful degradation for optional integrations.
- idempotent write operations for retries.
- async job processing for long-running tasks.

## Scalability Strategy

- horizontal API scaling behind load balancer.
- cache hot paths to reduce database pressure.
- background workers for notification fan-out and heavy compute.

## Security Architecture

- JWT/OAuth2 authentication.
- role and permission based authorization.
- auditing of sensitive operations.
- encryption in transit and at rest.

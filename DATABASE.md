# Database Design

## Data Model Overview

Primary entities across applications:

- `users`
- `roles`
- `permissions`
- `sessions`
- `organizations` / `tenants`
- `feature_events`
- `notifications`
- `files`
- domain-specific business tables per app context

## Core Relationships

- users ↔ roles (many-to-many)
- roles ↔ permissions (many-to-many)
- users ↔ sessions (one-to-many)
- tenants ↔ users (one-to-many)
- users ↔ notifications (one-to-many)

## Migration Strategy

- versioned migrations committed with service code.
- forward-only migrations for production safety.
- pre-deployment validation in CI.

## Caching Strategy

- cache read-heavy dashboard aggregates.
- cache permission snapshots with short TTL.
- invalidate caches on write events and role updates.

## Offline Support Boundaries

- mobile clients cache selected read models locally.
- write actions queue for retry where business rules allow.
- reconciliation resolves conflicts using version checks.

## File Storage

- metadata in relational DB; binary in object storage.
- signed URL pattern for secure upload/download.

## Data Security

- encrypt data at rest where supported.
- hash secrets/passwords with strong adaptive algorithms.
- enforce retention and purge policies for sensitive data.

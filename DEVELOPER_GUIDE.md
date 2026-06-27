# Developer Guide

## Development Principles

- design for modularity, testability, and clear ownership boundaries.
- keep UI implementation aligned with shared design tokens/components.
- treat security and accessibility as acceptance criteria, not extras.

## Workflow

1. read affected docs and architecture contracts.
2. implement change in smallest cohesive unit.
3. add or update tests.
4. update docs and changelog entry.
5. validate lint, test, and performance impact.

## Coding Standards

- avoid hard-coded styling values; use design tokens.
- keep business logic in services/domain layers.
- include professional doc comments on public APIs and shared utilities.
- use structured error handling with actionable user-safe messages.

## Frontend Guidance

- use feature modules with shared hooks/services.
- implement loading/empty/error/success states explicitly.
- verify dark mode, tablet, and landscape behaviors.

## Backend Guidance

- enforce validation at API boundary.
- apply transactional consistency at use-case layer.
- maintain backward-compatible API changes when possible.

## Documentation and Review

- every feature change must include rationale and impact notes.
- update `FEATURES.md` for user-facing behavior changes.
- update architecture/API/database docs for contract changes.

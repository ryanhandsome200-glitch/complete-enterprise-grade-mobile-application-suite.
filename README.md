# Enterprise Mobile + Backend Monorepo

This repository is a production-oriented starter for a portfolio-quality software suite built with React Native and Spring Boot. It is designed for independently deployable applications that share a strict UX quality bar, reusable design system primitives, and enterprise engineering standards.

## Product Vision

- Ship mobile products with world-class UI/UX and a distinct brand identity per domain.
- Deliver robust backend services with secure APIs, modular architecture, and scale-ready foundations.
- Maintain complete, audit-friendly documentation for product, architecture, operations, and security.

## Repository Structure

- `apps/`: React Native applications (domain-specific products).
- `services/`: Spring Boot services and supporting platform APIs.
- `packages/design-system/`: shared design tokens, theming, components, icons, and motion standards.
- `docs/`: complete operational and technical documentation set.
- `.cursor/rules/`: persistent AI guardrails for quality and consistency.

## Baseline UX Requirements

All apps must include:

- splash, onboarding, authentication, dashboard, and resilient state screens.
- material design 3 foundation with branded customization.
- search/filter workflows, analytics widgets, cards, and interactive dashboards.
- responsive behavior (phone/tablet/landscape), dark mode, and accessibility support.

## Getting Started

1. Review `docs/OVERVIEW.md` and `docs/ARCHITECTURE.md`.
2. Apply shared tokens and components from `packages/design-system/`.
3. Implement app-specific branding while preserving system-level quality constraints.
4. Keep docs current as features are implemented or modified.

## Quality Principles

- No tutorial-style shortcuts in production paths.
- No unresolved placeholder behaviors in core business flows.
- Strong separation of concerns across UI, domain, and infrastructure layers.
- Security, performance, and observability treated as first-class concerns.

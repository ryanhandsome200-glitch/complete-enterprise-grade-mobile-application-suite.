# Project Overview

## Purpose

This monorepo provides a commercial-grade foundation for building a suite of React Native apps backed by Spring Boot services. The goal is to accelerate delivery without sacrificing UX quality, security, scalability, or documentation rigor.

## Business Goals

- reduce time-to-market for new domain-specific mobile products.
- maintain a consistent premium UX baseline while allowing brand variation.
- ensure every app is independently deployable and enterprise-ready.
- support SaaS evolution with multitenancy, analytics, and operational controls.

## Target Users

- end users using branded mobile apps (customer, staff, partner personas).
- administrators managing tenant and operational settings.
- product and engineering teams shipping features continuously.
- enterprise clients requiring security, compliance, and reliability.

## Core Features

- identity and access management (authentication + role-based authorization).
- data-rich dashboards with KPIs, charts, and actionable cards.
- search and filtering workflows for large datasets.
- notification and engagement workflows.
- offline-aware data handling and sync boundaries.

## User Roles

- **Guest**: limited read-only discovery surfaces.
- **Authenticated User**: full feature access for permitted domain actions.
- **Manager/Admin**: configuration, approvals, monitoring, and user management.
- **Platform Operator**: environment, audit, and support operations.

## Application Flow

1. Splash and initialization checks (config, token validity, migration gates).
2. Onboarding and account setup.
3. Authentication and optional MFA.
4. Dashboard entry with role-specific widgets.
5. Feature navigation through bottom tabs, drawer, and deep links.

## Navigation Structure

- splash → onboarding/auth stack → main app shell.
- app shell: bottom navigation for primary routes.
- drawer for secondary routes, account, support, and settings.
- modal routes for confirmations and critical action flows.

## Technical Stack

- **Mobile**: React Native with TypeScript, shared design system package.
- **Backend**: Spring Boot services with modular bounded contexts.
- **Data**: relational store for transactional data; cache for hot reads.
- **Ops**: CI/CD pipeline with quality gates, environment-based deployment.

## Cross-References

- architecture: `ARCHITECTURE.md`
- API and integrations: `API.md`
- data model and persistence strategy: `DATABASE.md`
- feature-level details: `FEATURES.md`

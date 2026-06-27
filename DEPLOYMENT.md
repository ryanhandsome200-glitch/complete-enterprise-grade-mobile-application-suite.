# Deployment Guide

## Deployment Objectives

- zero-downtime release where feasible.
- deterministic and repeatable build artifacts.
- rollback-ready releases with clear blast-radius control.

## Environments

- `dev`: rapid validation.
- `staging`: production-like validation.
- `production`: customer-facing.

## CI/CD Pipeline

1. static checks (lint, type, style).
2. unit and integration tests.
3. contract and security scans.
4. artifact build and signing.
5. deploy to target environment with gated approvals.
6. post-deploy smoke tests and monitoring checks.

## Mobile Release Path

- build platform-specific artifacts.
- run device matrix sanity tests.
- publish via internal/beta channel before public rollout.
- use phased rollout with crash/error monitoring gates.

## Backend Release Path

- run migrations in controlled pre-deploy step.
- deploy stateless service replicas.
- verify readiness, health, and key business endpoints.

## Rollback Plan

- keep last stable artifact ready.
- disable risky feature flags first when applicable.
- execute version rollback if error budget breach occurs.

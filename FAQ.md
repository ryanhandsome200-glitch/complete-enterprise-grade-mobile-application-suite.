# Frequently Asked Questions

## Why a monorepo?

It enables shared design systems, consistent standards, and coordinated cross-layer releases while preserving app/service independence.

## Can each app have unique branding?

Yes. Shared tokens define structure and accessibility baselines; each app can override brand tokens safely.

## How is accessibility enforced?

By default through token-driven contrast, semantic component patterns, and accessibility checks in test workflows.

## Is offline support mandatory?

Offline-aware behavior is required where business workflows permit safe local caching and deferred sync.

## How do we keep docs current?

Documentation updates are part of the definition of done for all feature and architectural changes.

## Can backend services be deployed independently?

Yes. Services in `services/` are intended to be independently versioned and deployed.

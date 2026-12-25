# Delivery plan

## Phase 0 - Engineering foundation
- Monorepo, linting, formatting, type checking and test conventions.
- Environment configuration and secret handling.
- API health/readiness endpoints and OpenAPI.
- Database migration workflow.
- CI checks and local developer instructions.

## Phase 1 - Secure platform core
- Organisations, memberships and invitations.
- Provider-neutral identity integration.
- Role/permission catalogue and scoped grants.
- Tenant-aware request context.
- Audit events and session revocation hooks.
- Usage-metering primitives.

## Phase 2 - Real-estate core
- Canonical property/building/unit/project model.
- Developers, owners, agencies and partner relationships.
- Inventory status and price history.
- Duplicate detection and verification workflow.
- Listing approval and publication projection.

## Phase 3 - CRM operations
- Leads, contacts, assignment, activities and pipeline.
- Site visits and follow-ups.
- Document workspace and media attachments.
- Shared inbox integration boundary.

## Definition of done
A feature is not complete because a screen exists. It requires API validation, tenant isolation, permission checks, audit behaviour where relevant, tests, error states, loading/empty states, accessibility and documentation.

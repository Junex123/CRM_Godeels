# Architecture decision record

## ADR-001: Website and CRM are separate experiences
**Status:** Accepted

The public website remains focused on discovery and customer self-service. Operational controls live in the CRM. They integrate through documented APIs and shared identity.

## ADR-002: CRM owns operational truth
**Status:** Accepted

The CRM is the source of truth for operational properties, projects, inventory, leads, relationships, approvals and transactions. The website consumes approved public read models.

## ADR-003: Identity provider
**Status:** Open

The current website uses Supabase Auth. Do not introduce a second login system until existing identity and migration constraints have been audited. The system must support one account and distinct public-customer versus internal-CRM authorisation.

## ADR-004: Multi-tenancy and authorization
**Status:** Accepted

Use organisation-scoped tenancy and server-side authorization. Model role permissions separately from resource scope, field-level restrictions and usage entitlements. Tenant isolation tests are mandatory.

## ADR-005: AI action safety
**Status:** Accepted

AI can search, summarise, extract and propose. It cannot publish listings, change prices, approve bookings, send external messages, delete records or export sensitive data without explicit permission and confirmation.

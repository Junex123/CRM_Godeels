# GoDeels CRM architecture

## Initial technical direction
- TypeScript monorepo managed with pnpm.
- CRM web: Next.js + React + TypeScript.
- API: NestJS, versioned REST endpoints and OpenAPI.
- Data: PostgreSQL + Prisma.
- Background work: queue abstraction; select a self-hostable implementation after compatibility and licence review.
- Realtime: event-driven interface; transport selected after initial use cases.
- Files: object-storage adapter with local development implementation.
- Tests: unit/integration tests plus Playwright end-to-end tests.

## Core bounded contexts
1. Identity and organisations
2. Access control and audit
3. Property and canonical inventory
4. Projects and developers
5. People, leads and relationships
6. Sales pipeline and site visits
7. Listings and publication
8. Documents and media
9. Communications
10. Transactions and payments
11. Workflow and automation
12. Billing, plans and usage metering
13. Analytics and reporting
14. Integrations and platform administration

## Non-negotiable engineering rules
- Tenant isolation is enforced server-side on every query and mutation.
- Authorization is enforced in the API and background jobs, never only in the UI.
- Permissions combine role grants with resource scope and explicit conditions.
- Sensitive actions are audited with actor, target, action, timestamp and outcome.
- Public website data is a deliberately curated projection, not a direct database dump.
- All external integrations sit behind adapters.
- Files are private by default; signed access is short-lived and permission-checked.
- AI suggestions are not authoritative writes. Sensitive changes require human approval.
- Every module has tests for tenant boundaries and authorization.
- Schema changes use reviewed, versioned migrations.

## Identity integration decision
The existing GoDeels website uses Supabase Auth. Before selecting a new identity provider, inventory existing users, sessions, providers, email verification and recovery flows. The target is one account across website and CRM, not parallel identity silos. Keep the CRM authentication boundary provider-neutral until this assessment is complete.

## Deployment topology (target)
- godeels.com: public discovery website
- crm.godeels.com: internal operational application
- api.godeels.com: documented application API
- auth.godeels.com: shared identity endpoint only after provider decision
- private object storage: files and media

## Initial delivery sequence
1. Repository standards and monorepo scaffold.
2. Identity/tenant/access-control foundation.
3. Canonical property and project domain.
4. Leads, contacts and CRM workspace.
5. Controlled publishing API for the public website.
6. Documents, communication and workflow foundations.
7. Transactions, finance and developer operations.

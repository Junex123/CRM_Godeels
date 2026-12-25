# GoDeels product boundaries

## Product rule
The public website is an exploration and discovery experience. The CRM is the operational control centre. This boundary is a permanent product and architecture constraint.

## Public website
- Property and project discovery, search, filtering, comparison and editorial/locality content.
- Publicly approved listing media and details.
- Customer self-service: saved properties, enquiries and appointments.
- No internal inventory administration, lead assignment, employee management, approvals, pricing control or operational workflows.

## CRM
- Canonical operational management for organisations, users, properties, projects, inventory, listings, leads, customers, partners, communications, documents, transactions and workflows.
- Internal actions require explicit permissions and are audited.
- Publishing is a controlled workflow. The website reads only approved, publishable projections through documented APIs.

## Shared services
Website and CRM share identity and integrate through versioned APIs and events. The CRM must not depend on private website database tables. Public customer identity does not imply CRM membership.

## Data ownership
The CRM owns operational records. The public website consumes safe, approved read models. Customer self-service changes are submitted through APIs and checked against ownership and consent rules.

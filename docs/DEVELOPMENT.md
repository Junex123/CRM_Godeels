# Local development

## Requirements
- Node.js 22+
- pnpm 10.33+
- PostgreSQL will be required when the persistence layer is introduced.

## Start the workspace
```bash
pnpm install
pnpm dev
```

The CRM web app runs on http://localhost:3000. The API runs on http://localhost:4000 and exposes GET /api/v1/health.

## Current scaffold status
The dashboard is an interface scaffold with illustrative sample values. It is not connected to a database and must not be used as live operational reporting. Authentication, tenancy, authorization and persistence are deliberately not mocked as if they were secure or complete.

Copy the relevant .env.example files before running services that need configuration.

# Handover Notes

## Architecture

Locale route wrappers serve `/en` and `/so`. Shared UI and translation resources are TypeScript. CSS variables define the approved teal light/dark palette. GSAP is loaded dynamically for the introductory and section reveals, with cleanup and reduced-motion handling.

## Database and migration status

The specification references an earlier approved schema, but no database specification file was included. The table checklist is insufficient to safely reconstruct the approved schema. No SQL migration, seed, or remote database change has been made. Before implementation, supply the approved schema and target environment, review foreign keys/constraints/RLS, and prepare backup and rollback steps. Booking overlap prevention must be enforced in the database.

## Admin guide

`/{locale}/admin/login` and `/{locale}/admin` are presentation-only status pages. Do not use them for real patient or appointment data. Authentication, roles, authorization, audit logging, and content writes require an approved auth provider and least-privilege RLS policies.

## Environment variables

- `NEXT_PUBLIC_SUPABASE_URL`: project URL for the browser client.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: public key; RLS is still required.
- `SUPABASE_SERVICE_ROLE_KEY`: server-only secret; never expose it to browser code.

`.env.example` contains placeholders only. Store actual values in ignored local environment files or the hosting provider's secret manager.

## Backup and restore

No database or storage project is configured. Before production use, define backup frequency, retention, encrypted object storage backup, restore owner, recovery targets, and a tested restore process. Do not claim backups are active until a restore has been verified.

## Deployment

No deployment has been made. After owner content review and backend configuration, set provider secrets, configure the approved domain and canonical URLs, apply reviewed migrations only to the intended environment, run tests/lint/typecheck/build and production smoke checks, then configure monitoring and backups. Live publishing requires owner approval.

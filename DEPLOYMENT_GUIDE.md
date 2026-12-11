# Deployment Guide

## Local development

1. Install Node.js 20.9+ and npm.
2. From the project directory run `npm install`.
3. Copy `.env.example` to `.env.local`; set the Supabase project URL and publishable/anon key only after a Supabase project exists. Keep service credentials server-side in a secret manager.
4. Do not enable booking until clinic contacts, schedule, timezone, duration, consent/privacy wording, database schema, and RLS are reviewed and configured.
5. Run `npm run dev` and visit `http://localhost:3000/en` or `/so`.

## Pre-deployment

Run `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`. Review `REMAINING_REQUIREMENTS.md`, complete browser/device and security checks, configure production environment variables, backups, monitoring, domain, metadata, and legal/privacy notice. Review and test migrations against a disposable database, then get explicit owner approval before applying production migrations or publishing. No deployment provider or production credentials are configured in this project.

## Production start

After an approved deployment platform/build pipeline is configured: `npm run build` then `npm run start`. Configure health monitoring and rollback on the selected platform. Do not deploy this incomplete state as a live patient intake service.

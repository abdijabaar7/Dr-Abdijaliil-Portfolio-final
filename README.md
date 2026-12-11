# Dr. Abdijalil Portfolio

Bilingual English/Somali Next.js portfolio built against the approved Google Stitch design in `docs/reference/stitch`. Owner-confirmed profile copy and owner-supplied portrait are used on the public site.

## Run locally

Requires Node.js 20.9+ and npm.

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000/en` or `http://localhost:3000/so`. Without Supabase configuration, admin sign-in reports that authentication is unavailable and protected dashboard paths return to the login screen. Booking/contact forms remain disabled until clinic operations and secure persistence are configured.

## Quality checks

```powershell
npm test
npm run lint
npx tsc --noEmit
npm run build
npx playwright install chromium
npm run test:e2e
```

The E2E suite starts/reuses the production server on port 3001; run `npm run build` first.

## Backend and launch status

Supabase SSR authentication and server-side admin membership checks are scaffolded. A candidate schema is at `supabase/migrations/202612120001_initial_schema.sql`; it is not the prior approved database design referenced in the specification, has not been applied, and requires review. No credentials or live database connection were provided. Do not apply the candidate migration to production.

No clinic phone/email/address, hours/timezone, schedule, booking policy, or consented patient reviews were available; these are not invented. An approved licensed GLB/GLTF is also absent, so anatomy is shown as a labeled static reference. No public deployment was made.

See [PROJECT_STATUS.md](PROJECT_STATUS.md), [IMPLEMENTATION_PROGRESS.md](IMPLEMENTATION_PROGRESS.md), [ARCHITECTURE.md](ARCHITECTURE.md), [DATABASE_DOCUMENTATION.md](DATABASE_DOCUMENTATION.md), [SECURITY_DOCUMENTATION.md](SECURITY_DOCUMENTATION.md), [TESTING_REPORT.md](TESTING_REPORT.md), [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md), and [REMAINING_REQUIREMENTS.md](REMAINING_REQUIREMENTS.md).

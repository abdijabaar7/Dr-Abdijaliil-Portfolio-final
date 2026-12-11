# Architecture

- **Web:** Next.js 16 App Router, React 19, TypeScript strict, shared client-rendered site shell and localized English/Somali route pairs.
- **Presentation:** Approved Google Stitch HTML/design system in `docs/reference/stitch`; shared CSS tokens, responsive styles, saved light/dark preference, GSAP with reduced-motion support.
- **Backend boundary:** Next.js Route Handlers use Zod validation and `@supabase/ssr`. Browser-visible configuration is limited to Supabase project URL and publishable/anon key. The service-role secret is never used by browser code.
- **Authentication:** Supabase Auth cookies are refreshed by root `proxy.ts`. `src/lib/supabase.ts` calls `auth.getUser()` and checks active membership server-side before rendering localized admin pages. RLS remains the data boundary.
- **Data:** Candidate PostgreSQL schema/migration under `supabase/migrations`. Appointment overlap exclusion constraint protects concurrent reservations. Candidate schema must be reviewed against the absent prior approved schema before use.
- **Operations:** Node/npm; `npm run dev`, lint, tests, TypeScript check, and production build. Deploy setup is documented in `DEPLOYMENT_GUIDE.md`.

Public pages do not collect patient data while the backend/business configuration is missing. No service-role key, credentials, or patient data are committed.

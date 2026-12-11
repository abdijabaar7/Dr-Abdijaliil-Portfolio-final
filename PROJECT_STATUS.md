# Project Status

**State:** Local implementation in progress; not ready for public launch. Last updated 2026-12-12.

The complete Stitch source (design system and 11 screens) remains in `docs/reference/stitch`. Next.js 16 App Router pages exist for both locales. The owner-provided portrait is used on the home and profile screens. Core page structures, locale copy, themes, responsive layouts, and accessible educational anatomy controls are implemented.

**Backend:** Supabase SSR client, login/logout handlers, server-checked admin membership, Next.js 16 proxy session refresh, and a local candidate SQL migration are implemented. The migration is not the missing previously approved schema and has not been applied. No Supabase credentials or database access are present, so live authentication, RLS integration, booking, messages, and dashboard data are not verified.

**Known launch blockers:** Confirm clinic contact details, hours/time zone and services; connect a Supabase project and review schema; provide licensed GLB/GLTF; provide testimonials only with publication consent; complete full visual/accessibility/security review; configure deployment/domain and monitoring. Representative Playwright E2E checks pass. No deployment or remote database operation has occurred.

See [IMPLEMENTATION_PROGRESS.md](IMPLEMENTATION_PROGRESS.md), [REMAINING_REQUIREMENTS.md](REMAINING_REQUIREMENTS.md), and [TESTING_REPORT.md](TESTING_REPORT.md).

# Feature Matrix

| Feature | Status | Evidence / limitation |
|---|---|---|
| Next.js foundation, strict TypeScript, Tailwind, ESLint | Complete | Lint, typecheck, tests, and production build pass. |
| Approved Stitch source retained | Complete | All 11 HTML screens and design-system Markdown are in `docs/reference/stitch`. |
| Owner-provided portrait | Complete | Original transparent portrait is used on the home and profile screens as `public/dr-abdijalil.webp`. |
| Responsive screen families | Partial | All named screen families have locale routes; desktop/mobile spot checks cover home, about, expertise, booking, admin, treatments, anatomy, testimonials, contact, and admin sign-in. Full matched-viewport visual sign-off remains. |
| English and Somali routes | Partial | Localized route pairs and shared resources exist; some technical/brand terms remain English. Somali homepage mobile copy was checked at 390px. |
| Light/dark theme | Complete | CSS tokens, system preference fallback, local persistence. |
| SEO metadata, robots and sitemap | Implemented | Localized alternates, admin/API exclusions, domain-configured sitemap. |
| GSAP motion | Partial | Reduced-motion-aware hero/section reveal with cleanup; parallax, verified metric count-up, and 3D camera transitions remain. |
| Admin sign-in and route protection | Partial | Supabase password sign-in handler, SSR cookie refresh, server membership check and RLS migration draft exist; live provider config, rate limiting, role-specific workflows and runtime tests are missing. |
| Booking and contact submissions | Blocked | Forms stay disabled without confirmed clinic schedule/contact/privacy rules and a configured database. No patient data is accepted. |
| Database and RLS | Partial | Candidate SQL migration and table policies are written but not applied or runtime-validated; prior approved schema was not in the workspace. |
| Interactive anatomy | Blocked | Approved static Stitch reference only; licensed GLB/GLTF and hierarchy review required. |
| Automated checks | Partial | 16 Node tests, 6 Chromium E2E checks, lint, TypeScript, build, and 20 localized route checks pass; 26 routes generated. Full clinical backend, accessibility, performance, and security audits remain. |
| Production deployment | Blocked | No credentials, domain approval, deployment, monitoring, or backup provider. |

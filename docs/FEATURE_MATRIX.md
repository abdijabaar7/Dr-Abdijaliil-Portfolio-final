# Feature Matrix

| Feature | Status | Evidence / limitation |
|---|---|---|
| Next.js foundation, strict TypeScript, Tailwind, ESLint | Complete | Lint, typecheck, tests, and production build pass. |
| Approved Stitch source retained | Complete | All 11 HTML screens and design-system Markdown are in `docs/reference/stitch`. |
| Responsive screen families | Partial | All named screen families have locale routes; desktop/mobile spot checks cover home, about, expertise, booking, admin, treatments, anatomy, testimonials, contact, and admin sign-in. Full matched-viewport visual sign-off remains. |
| English and Somali routes | Partial | Localized route pairs and shared resources exist; some technical/brand terms remain English. Somali homepage mobile copy was checked at 390px. |
| Light/dark theme | Complete | CSS tokens, system preference fallback, local persistence. |
| GSAP motion | Partial | Reduced-motion-aware hero/section reveal with cleanup; parallax, verified metric count-up, and 3D camera transitions remain. |
| Booking, contact and admin | Blocked | Presentation views only; disabled without secure backend, approved operations, auth, and credentials. |
| Interactive anatomy | Blocked | Approved static Stitch reference only; licensed GLB/GLTF and hierarchy review required. |
| Automated checks | Partial | Thirteen Node tests, lint, TypeScript, and production build pass; build generates 24 routes. Production smoke check covered `/` and 20 locale routes. No browser E2E suite. |
| Production deployment | Blocked | No credentials, domain approval, deployment, monitoring, or backup provider. |

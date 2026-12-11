# Feature Matrix

| Feature | Status | Evidence / limitation |
|---|---|---|
| Next.js foundation, strict TypeScript, Tailwind, ESLint | Complete | Lint, typecheck, tests, and production build pass. |
| Approved Stitch source retained | Complete | All 11 HTML screens and design-system Markdown are in `docs/reference/stitch`. |
| Responsive screen families | Partial | All named screen families have locale routes; matched-viewport visual sign-off remains. |
| English and Somali routes | Partial | Localized route pairs and shared resources exist; some technical/brand terms remain English. |
| Light/dark theme | Complete | CSS tokens, system preference fallback, local persistence. |
| GSAP motion | Partial | Reduced-motion-aware hero/section reveal with cleanup; parallax, verified metric count-up, and 3D camera transitions remain. |
| Booking, contact and admin | Blocked | Presentation views only; disabled without secure backend, approved operations, auth, and credentials. |
| Interactive anatomy | Blocked | Approved static Stitch reference only; licensed GLB/GLTF and hierarchy review required. |
| Automated checks | Partial | Five Node tests pass; production smoke check covered `/` and 20 locale routes. No browser E2E suite. |
| Production deployment | Blocked | No credentials, domain approval, deployment, monitoring, or backup provider. |

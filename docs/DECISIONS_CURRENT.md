# Current Architecture Decisions

- **Framework:** Next.js 16 App Router, TypeScript shared components/resources, CSS tokens, Tailwind, npm, strict type checking.
- **Routes:** Explicit `/en` and `/so` route pairs share the same typed UI and translation resources.
- **Design:** Supplied Stitch source is retained under `docs/reference/stitch`. Public pages use the dark-teal shared header/footer and light/dark clinical surfaces. The embedded skeleton artwork is only a labeled static reference.
- **Theme and motion:** CSS variables implement light/dark surfaces. Local preference is saved and system preference is the fallback. GSAP is dynamically loaded; `@gsap/react` cleanup is used and reduced motion disables non-essential reveals.
- **Clinical content:** The owner has confirmed the current Somali/English profile and specialty copy, portrait, and specification metrics (1,000+ patients, 2+ years, 4.5/5 rating). Exact phone/email, street address, hours, and consented patient reviews are still absent and are not invented. Educational content keeps a consultation/emergency disclaimer.
- **Booking/admin:** Supabase password auth and server-side membership checks are implemented. Admin and API remain gated without credentials. No booking/contact writes or patient-data collection until the approved schema, live RLS, validation, and clinic business rules are available.
- **Anatomy:** The Stitch image is labeled as a static design reference. Genuine interactive 3D requires a licensed GLB/GLTF and hierarchy review.
- **SEO/deployment:** Localized metadata, robots rules, and domain-configured sitemap are implemented. No canonical domain, deployment, or remote database changes are configured. Publishing requires owner approval.

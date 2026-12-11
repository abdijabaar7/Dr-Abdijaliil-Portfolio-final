# Current Architecture Decisions

- **Framework:** Next.js 16 App Router, TypeScript shared components/resources, CSS tokens, Tailwind, npm, strict type checking.
- **Routes:** Explicit `/en` and `/so` route pairs share the same typed UI and translation resources.
- **Design:** Supplied Stitch source is retained under `docs/reference/stitch`. Public pages use the dark-teal shared header/footer and light/dark clinical surfaces. The embedded skeleton artwork is only a labeled static reference.
- **Theme and motion:** CSS variables implement light/dark surfaces. Local preference is saved and system preference is the fallback. GSAP is dynamically loaded; `@gsap/react` cleanup is used and reduced motion disables non-essential reveals.
- **Clinical content:** Unknown biography, credentials, hours, clinic contacts, and reviews remain placeholders. Owner metrics still require verification. Educational content includes consultation/emergency disclaimer.
- **Booking/admin:** No server writes or patient data collection until approved schema, secure auth, RLS, validation, credentials, and clinic business rules are available.
- **Anatomy:** The Stitch image is labeled as a static design reference. Genuine interactive 3D requires a licensed GLB/GLTF and hierarchy review.
- **Deployment:** No deployment or remote database changes were made. Publishing requires owner approval.

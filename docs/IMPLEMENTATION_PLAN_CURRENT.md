# Current Implementation Plan

## Complete

- Inspect full specification, Stitch design-system file, and all 11 HTML screens; preserve source in `docs/reference/stitch`.
- Create the Next.js App Router project with strict TypeScript, Tailwind, ESLint, npm, and `@/*` alias.
- Build bilingual responsive route families for home, about, expertise, treatment/anatomy, testimonials, booking, contact, admin, and admin sign-in.
- Implement theme tokens and persistence, medical disclaimer, GSAP reveal motion, static anatomy reference, gated booking/contact states, and secure admin sign-in scaffolding.
- Add 16 automated Node checks; run lint, TypeScript, build, SEO endpoint and localized route smoke checks.
- Add candidate local Supabase schema/RLS migration, server-side admin role checks, and requested security/architecture/deployment/testing documentation.
- Add localized metadata, robots exclusions, and configurable sitemap output.
- Add handover notes, progress, and feature matrix.
- Correct the Somali homepage mobile overflow and confirm the production render at 390px.
- Integrate the owner-provided portrait and show the owner-confirmed profile, specialty, and location content without empty metric/review placeholders.

## Remaining implementation

- Complete matched-viewport review against all 11 Stitch exports; the source HTML exports lack their external Tailwind styles in this environment, so review is currently structural and responsive rather than pixel-perfect.
- Add clinic contact and booking policy data, clinic images, and consented patient testimonials when supplied.
- Connect Supabase credentials, compare the candidate database migration with the prior approved schema, apply only after review, and validate RLS/auth against a disposable project. Complete admin workflows and implement booking/contact once confirmed business rules are available.
- Load an approved licensed GLB/GLTF and document its hierarchy before claiming interactive anatomy.
- Add verified service hours/policies, notifications, CMS, audit trail, canonical domain, browser E2E, deployment, monitoring, and tested backups.

## Owner decisions

See `PROGRESS_CURRENT.md` for the bundled owner questions and current blockers.

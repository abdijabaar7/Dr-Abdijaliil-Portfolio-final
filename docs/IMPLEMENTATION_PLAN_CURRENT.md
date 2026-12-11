# Current Implementation Plan

## Complete

- Inspect full specification, Stitch design-system file, and all 11 HTML screens; preserve source in `docs/reference/stitch`.
- Create the Next.js App Router project with strict TypeScript, Tailwind, ESLint, npm, and `@/*` alias.
- Build bilingual responsive route families for home, about, expertise, treatment/anatomy, testimonials, booking, contact, admin, and admin sign-in.
- Implement theme tokens and persistence, medical disclaimer, placeholders, GSAP reveal motion, static anatomy reference, disabled booking/contact/admin write states.
- Add thirteen automated Node checks; run lint, TypeScript, build, and localized route smoke checks.
- Add handover notes, progress, and feature matrix.
- Correct the Somali homepage mobile overflow and confirm the production render at 390px.

## Remaining implementation

- Complete matched-viewport review against all 11 Stitch exports; the source HTML exports lack their external Tailwind styles in this environment, so review is currently structural and responsive rather than pixel-perfect.
- Add owner-approved portrait, clinic images, testimonials, and verified clinical/profile data.
- Integrate secure Supabase auth/database/RLS using the approved schema and configured secrets; implement booking, contact and admin workflows.
- Load an approved licensed GLB/GLTF and document its hierarchy before claiming interactive anatomy.
- Add verified service hours/policies, notifications, CMS, audit trail, sitemap/robots/canonical domain, browser E2E, deployment, monitoring, and tested backups.

## Owner decisions

See `PROGRESS_CURRENT.md` for the bundled owner questions and current blockers.

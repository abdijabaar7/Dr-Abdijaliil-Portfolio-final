# Dr. Abdijalil portfolio

Bilingual (English/Somali) Next.js portfolio and patient appointment experience for Dr. Abdijalil Abdiwahab Adan. The Google Stitch export in `docs/reference/stitch` is the approved visual source.

## Requirements and development

Use Node.js 20.9+ and npm. Run `npm install`, then `npm run dev`; visit `http://localhost:3000/en` or `/so`.

## Routes

`/{locale}`; `/{locale}/about`, `expertise`, `treatments`, `anatomy`, `testimonials`, `booking`, `contact`; and `/{locale}/admin` or `/admin/login`.

## Checks

`npm run lint`, `npx tsc --noEmit`, `npm run build`.

## Safe setup limitations

Booking, contact, and admin surfaces are presentation-only until secure authentication, database persistence, server validation, and owner-confirmed clinic operations are configured. Their forms are disabled; no patient data is collected. Profile facts, metrics, portrait, contact details and testimonials remain placeholders where owner confirmation is missing. The anatomy view is a reference illustration, not a live 3D model; a licensed GLB/GLTF is needed.

See `docs/IMPLEMENTATION_PLAN_CURRENT.md`, `docs/DECISIONS_CURRENT.md`, `docs/PROGRESS_CURRENT.md`, `docs/FEATURE_MATRIX.md`, and `docs/HANDOVER.md` for the current project record. No database migration or deployment has been applied.

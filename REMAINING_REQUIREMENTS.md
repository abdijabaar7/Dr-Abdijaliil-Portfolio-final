# Remaining Requirements

## Owner / external inputs

- Supabase project URL, publishable key, and secure secret-manager setup; create and provision named admin accounts.
- The approved database schema mentioned by the specification (it was not found in the workspace); compare it to the candidate migration before use.
- Clinic-confirmed phone, email, street address, opening hours/time zone, bookable services/durations, cancellation policy, and patient privacy/consent text.
- Licensed and approved GLB/GLTF anatomy model.
- Patient testimonials only when verified and accompanied by documented publication consent.
- Production domain and deployment account/approval; notification provider credentials if notifications are required.

## Engineering/QA before launch

- Complete booking/contact server endpoints, atomic slot reservation, availability UI, consent handling, rate limiting, abuse controls, and operational notifications after business rules and Supabase are configured.
- Implement admin list/edit workflows and least-privilege per-role permissions; audit logged writes; storage buckets and private asset policies.
- Run migration plus RLS tests on a local/disposable Supabase instance and add generated DB types/integration/E2E tests.
- Full keyboard/screen-reader/accessibility evaluation; mobile/tablet/laptop/desktop visual review against all 11 Stitch references; test both themes/locales, loading/error/success states, browser console, and performance.
- Set canonical domain, sitemap/robots, security headers, monitoring, backup/restore and deployment rollback.

No unresolved item here is represented as complete. No public launch or production database change has been made.

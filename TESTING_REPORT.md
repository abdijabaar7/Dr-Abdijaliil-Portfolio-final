# Testing Report

Updated 2026-12-12. Only commands with recorded output below are claimed as executed.

| Check | Latest result | Evidence / limit |
|---|---|---|
| Node implementation tests | Pass, 16/16 | `npm.cmd test`; route/content/design, candidate SQL, metadata and auth wiring assertions, not browser interactions. |
| ESLint | Pass | `npm.cmd run lint`. |
| TypeScript | Pass | `npx.cmd tsc --noEmit`. |
| Production build | Pass | `npm.cmd run build`; 26 routes generated, including API and SEO handlers; admin pages are dynamic. |
| HTTP route smoke test | Pass | Production server: 20 localized route status checks, root/admin redirects, robots/sitemap 200, login API 503 without provider configuration. |
| Auth, admin permissions, database/RLS, appointment conflicts | Not run | Supabase credentials and approved schema unavailable. |
| E2E, full accessibility, device matrix, browser console, performance/security scan | Not run | Playwright/browser automation, configured backend, and full QA review remain. |
| Licensed 3D interactions | Not run | Approved GLB/GLTF asset is missing. Static reference only. |

Run local checks with `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`. This report must be updated with actual output after rerunning.

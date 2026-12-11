# Security Documentation

- Supabase URL and publishable key are the only browser-safe environment values. Keep service-role credentials server-only; never add a real secret to `.env.example` or source control.
- Admin sign-in validates email/password shape with Zod, uses Supabase password auth, and rejects accounts without an active `admin_users` membership. `/en/admin` and `/so/admin` also perform a server-side `auth.getUser()` and membership check.
- Next.js 16 `proxy.ts` refreshes Supabase cookies for admin routes. Proxy is only session refresh; authorization is checked again in the server route wrapper and PostgreSQL RLS.
- SQL tables enable RLS. Public access is intended only for published public content; patient and appointment information is admin-only. Owner/admin users manage configuration and private media while operational staff receive narrower read/write access in the candidate policy set. Parameterized Supabase queries are used.
- Booking and contact inputs are not currently accepted or stored. Do not enable those forms until server-side validation, consent/privacy copy, rate limiting/abuse controls, clinic rules, credentials, and RLS runtime checks are in place.
- No real credentials, service-role secret, or patient records are included in the repository.

**Remaining security work:** rate limiting for sign-in and public submissions; CSRF/origin review; account provisioning and recovery policy; audit event writes; validate the private storage bucket policy; dependency/security scan; Supabase RLS integration tests; production headers and secret manager setup. Auth endpoints cannot be tested live without credentials.

# Database Documentation

`supabase/migrations/202612120001_initial_schema.sql` is a **new local candidate**, not the approved schema referenced by the specification. No migration has been applied remotely. Compare this file with the approved data design before applying it anywhere.

It defines admin membership/roles, localized doctor profiles and services, patients, appointments, weekly schedules, consented testimonials, gallery metadata, contact messages, site settings, and an audit log. Appointment overlap exclusion uses a PostgreSQL GiST range constraint for requested/confirmed appointments. Tables enable RLS; public reads are restricted to published/active profile, service, review, and gallery rows; configuration and destructive operations use the manager/owner role predicate while operational records are available to active staff. Patient records and appointment contents are not available to anonymous users. A private `admin-media` storage bucket has owner/admin access policies.

**Not validated:** SQL execution, generated database types, RLS behavior against a live Supabase instance, storage buckets/policies, backup/restore, and production migration safety. Database credentials are absent. Schedule rows default inactive; no operating hours or durations are seeded. Do not expose booking until owner business rules and schema approval are recorded.

Review locally with Supabase CLI and a disposable local database after installation/configuration; never target production for validation.

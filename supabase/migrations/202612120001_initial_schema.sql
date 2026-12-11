-- Candidate local schema only; review against the approved owner design before applying.
create extension if not exists pgcrypto;
create extension if not exists btree_gist;
create type public.admin_role as enum ('owner','admin','staff');
create type public.appointment_status as enum ('requested','confirmed','cancelled','completed','no_show');
create type public.consultation_type as enum ('in_person','online');

create table public.admin_users (user_id uuid primary key references auth.users(id) on delete cascade, role public.admin_role not null default 'staff', active boolean not null default true, created_at timestamptz not null default now());
create table public.doctor_profiles (id uuid primary key default gen_random_uuid(), display_name text not null, locale text not null default 'en' check(locale in ('en','so')), profile jsonb not null default '{}'::jsonb, published boolean not null default false, updated_at timestamptz not null default now());
create table public.services (id uuid primary key default gen_random_uuid(), name jsonb not null, description jsonb not null default '{}'::jsonb, active boolean not null default true, duration_minutes integer not null check(duration_minutes between 15 and 240), created_at timestamptz not null default now());
create table public.patients (id uuid primary key default gen_random_uuid(), full_name text not null check(length(trim(full_name)) between 2 and 120), phone text not null check(length(phone) between 7 and 32), email text, created_at timestamptz not null default now());
create table public.appointments (id uuid primary key default gen_random_uuid(), patient_id uuid not null references public.patients(id), service_id uuid references public.services(id), consultation_type public.consultation_type not null, starts_at timestamptz not null, ends_at timestamptz not null, status public.appointment_status not null default 'requested', patient_note text check(length(patient_note) <= 2000), created_at timestamptz not null default now(), check(ends_at > starts_at), exclude using gist(tstzrange(starts_at, ends_at, '[)') with &&) where(status in ('requested','confirmed')));
create table public.schedules (id uuid primary key default gen_random_uuid(), weekday smallint not null check(weekday between 0 and 6), starts_at time not null, ends_at time not null, timezone text not null, active boolean not null default false, check(ends_at > starts_at));
create table public.testimonials (id uuid primary key default gen_random_uuid(), body text not null check(length(body) between 10 and 3000), patient_display_name text, consent_recorded_at timestamptz not null, verified_by uuid references public.admin_users(user_id), published boolean not null default false, created_at timestamptz not null default now());
create table public.gallery (id uuid primary key default gen_random_uuid(), storage_path text not null unique, alt_text jsonb not null, published boolean not null default false, created_at timestamptz not null default now());
create table public.contact_messages (id uuid primary key default gen_random_uuid(), name text not null check(length(trim(name)) between 2 and 120), reply_to text not null check(length(reply_to) between 5 and 254), body text not null check(length(body) between 5 and 5000), created_at timestamptz not null default now(), handled_at timestamptz);
create table public.site_settings (key text primary key check(length(key) between 1 and 100), value jsonb not null, updated_at timestamptz not null default now(), updated_by uuid references public.admin_users(user_id));
create table public.audit_log (id bigint generated always as identity primary key, actor uuid references auth.users(id), action text not null, table_name text not null, record_id text, created_at timestamptz not null default now());

create function public.is_admin() returns boolean language sql stable security definer set search_path = '' as $$ select exists(select 1 from public.admin_users where user_id = (select auth.uid()) and active); $$;
create function public.is_manager() returns boolean language sql stable security definer set search_path = '' as $$ select exists(select 1 from public.admin_users where user_id = (select auth.uid()) and active and role in ('owner','admin')); $$;
revoke all on function public.is_admin() from public;
revoke all on function public.is_manager() from public;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.is_manager() to authenticated;

do $$ declare t text; begin
  foreach t in array array['admin_users','doctor_profiles','services','patients','appointments','schedules','testimonials','gallery','contact_messages','site_settings','audit_log'] loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;
create policy "Read own membership" on public.admin_users for select to authenticated using(user_id=(select auth.uid()));
create policy "Owner manages membership" on public.admin_users for all to authenticated using((select public.is_manager()) and exists(select 1 from public.admin_users where user_id=(select auth.uid()) and role='owner')) with check((select public.is_manager()) and exists(select 1 from public.admin_users where user_id=(select auth.uid()) and role='owner'));
create policy "Public published profile" on public.doctor_profiles for select to anon,authenticated using(published);
create policy "Manager profile management" on public.doctor_profiles for all to authenticated using(public.is_manager()) with check(public.is_manager());
create policy "Public active services" on public.services for select to anon,authenticated using(active);
create policy "Manager service management" on public.services for all to authenticated using(public.is_manager()) with check(public.is_manager());
create policy "Admin patient read" on public.patients for select to authenticated using(public.is_admin());
create policy "Admin patient add" on public.patients for insert to authenticated with check(public.is_admin());
create policy "Admin patient update" on public.patients for update to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "Manager patient delete" on public.patients for delete to authenticated using(public.is_manager());
create policy "Admin appointment read" on public.appointments for select to authenticated using(public.is_admin());
create policy "Admin appointment add" on public.appointments for insert to authenticated with check(public.is_admin());
create policy "Admin appointment update" on public.appointments for update to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "Manager appointment delete" on public.appointments for delete to authenticated using(public.is_manager());
create policy "Manager schedule management" on public.schedules for all to authenticated using(public.is_manager()) with check(public.is_manager());
create policy "Public consented published reviews" on public.testimonials for select to anon,authenticated using(published and consent_recorded_at is not null);
create policy "Admin testimonial read" on public.testimonials for select to authenticated using(public.is_admin());
create policy "Admin testimonial add" on public.testimonials for insert to authenticated with check(public.is_admin());
create policy "Admin testimonial update" on public.testimonials for update to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "Manager testimonial delete" on public.testimonials for delete to authenticated using(public.is_manager());
create policy "Public published gallery" on public.gallery for select to anon,authenticated using(published);
create policy "Manager gallery management" on public.gallery for all to authenticated using(public.is_manager()) with check(public.is_manager());
create policy "Admin contact read" on public.contact_messages for select to authenticated using(public.is_admin());
create policy "Admin contact update" on public.contact_messages for update to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "Manager contact delete" on public.contact_messages for delete to authenticated using(public.is_manager());
create policy "Manager settings management" on public.site_settings for all to authenticated using(public.is_manager()) with check(public.is_manager());
create policy "Manager audit read" on public.audit_log for select to authenticated using(public.is_manager());
revoke all on all tables in schema public from anon,authenticated;
grant select on public.doctor_profiles,public.services,public.testimonials,public.gallery to anon,authenticated;
grant all on public.admin_users to authenticated;
grant all on public.doctor_profiles,public.services,public.patients,public.appointments,public.schedules,public.testimonials,public.gallery,public.contact_messages,public.site_settings to authenticated;
grant select on public.audit_log to authenticated;

-- Private bucket for admin-managed media. No public clinical-document storage is enabled.
insert into storage.buckets(id,name,public) values('admin-media','admin-media',false) on conflict(id) do nothing;
create policy "Admin read private media" on storage.objects for select to authenticated using(bucket_id='admin-media' and public.is_manager());
create policy "Admin upload private media" on storage.objects for insert to authenticated with check(bucket_id='admin-media' and public.is_manager());
create policy "Admin update private media" on storage.objects for update to authenticated using(bucket_id='admin-media' and public.is_manager()) with check(bucket_id='admin-media' and public.is_manager());
create policy "Admin delete private media" on storage.objects for delete to authenticated using(bucket_id='admin-media' and public.is_manager());

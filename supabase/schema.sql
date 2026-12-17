-- Best Academy — Supabase setup
-- Supabase → SQL Editor → New query → paste this whole file → Run.
-- Safe to run more than once.

create table if not exists site_settings (
  id text primary key, academy_name text, tagline text, logo_url text, phone text, telegram_url text,
  instagram_url text, instagram_teacher_url text, address text, footer_note text, theme text default 'classic',
  created_date timestamptz default now(), updated_date timestamptz
);
create table if not exists courses (
  id text primary key, title text not null, level text, short_description text, description text, teacher_name text,
  duration text, schedule text, price_monthly double precision, seats_available integer, enrollment_status text,
  "order" integer, created_date timestamptz default now(), updated_date timestamptz
);
create table if not exists teachers (
  id text primary key, full_name text not null, title text, specialization text, experience text, bio text, courses text,
  photo_url text, telegram_url text, instagram_url text, "order" integer, created_date timestamptz default now(), updated_date timestamptz
);
create table if not exists study_groups (
  id text primary key, name text not null, course_id text, course_name text, teacher_id text, teacher_name text, schedule text,
  seats_total integer, seats_taken integer default 0, status text default 'open', note text, "order" integer,
  created_date timestamptz default now(), updated_date timestamptz
);
create table if not exists applications (
  id text primary key, application_id text unique, full_name text, phone text, course_id text, course_name text,
  group_id text, group_name text, level text, age integer, school text, comment text, status text default 'new',
  payment_status text default 'unpaid', admin_note text, consent boolean, created_date timestamptz default now(), updated_date timestamptz
);
create table if not exists exam_results (
  id text primary key, student_name text not null, image_url text, exam_type text, course_name text, exam_date text,
  score double precision, max_score double precision, grade text, note text, created_date timestamptz default now(), updated_date timestamptz
);
create table if not exists faqs (
  id text primary key, question text, answer text, "order" integer, created_date timestamptz default now(), updated_date timestamptz
);
create table if not exists testimonials (
  id text primary key, student_name text, course_name text, text text, photo_url text, is_sample boolean default false,
  "order" integer, created_date timestamptz default now(), updated_date timestamptz
);
create table if not exists announcements (
  id text primary key, title text, body text, published boolean default true, created_date timestamptz default now(), updated_date timestamptz
);
create table if not exists admin_logs (
  id text primary key, role text, ip text, ua text, created_date timestamptz default now()
);
-- private settings: hashed admin code / CEO password, session secret, application counter
create table if not exists app_config (key text primary key, value text);

-- Security: Row Level Security ON with NO policies = nobody can read or write
-- through the public (anon) key. Only the website's server (service_role key) can.
alter table site_settings enable row level security;
alter table courses       enable row level security;
alter table teachers      enable row level security;
alter table study_groups  enable row level security;
alter table applications  enable row level security;
alter table exam_results  enable row level security;
alter table faqs          enable row level security;
alter table testimonials  enable row level security;
alter table announcements enable row level security;
alter table admin_logs    enable row level security;
alter table app_config    enable row level security;

-- Public bucket for uploaded photos (results, teachers, reviews)
insert into storage.buckets (id, name, public)
values ('uploads', 'uploads', true)
on conflict (id) do nothing;

-- Atomic application number counter (BA-100001, BA-100002, ...), used by the server only
create or replace function next_app_number() returns bigint
language plpgsql as $$
declare n bigint;
begin
  insert into app_config (key, value) values ('app_counter', '100000') on conflict (key) do nothing;
  update app_config
     set value = (greatest(value::bigint,
                  coalesce((select max(nullif(regexp_replace(application_id, '\D', '', 'g'), '')::bigint) from applications), 0)) + 1)::text
   where key = 'app_counter'
  returning value::bigint into n;
  return n;
end $$;
revoke execute on function next_app_number() from public, anon, authenticated;
grant execute on function next_app_number() to service_role;

-- Newer Supabase projects don't grant table access automatically:
-- allow ONLY the server key (service_role) to use these tables. Public keys still get nothing.
grant usage on schema public to service_role;
grant select, insert, update, delete on all tables in schema public to service_role;
alter default privileges in schema public grant select, insert, update, delete on tables to service_role;

-- Where each student heard about the academy ("Qayerdan eshitdingiz?" + ad UTM tags)
alter table applications add column if not exists source text;

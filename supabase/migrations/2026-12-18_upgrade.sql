-- Best Academy — upgrade migration (2026-12-18)
-- Supabase → SQL Editor → New query → paste this whole file → Run.
-- ADDITIVE ONLY: adds columns and tables. Nothing is deleted or rewritten. Safe to run more than once.
-- The website keeps working before this is run; the new features switch on after it.

-- ---------- new fields on existing tables ----------
alter table applications add column if not exists contact_method text;   -- preferred contact method (phone / telegram)
alter table applications add column if not exists private_note text;     -- admin-only note (never shown to students)
alter table applications add column if not exists source text;           -- where the student heard about us / ad UTM
alter table courses      add column if not exists audience text;         -- who the course is for
alter table courses      add column if not exists image_url text;
alter table courses      add column if not exists active boolean default true;
alter table courses      add column if not exists featured boolean default false;
alter table teachers     add column if not exists qualifications text;
alter table teachers     add column if not exists philosophy text;
alter table testimonials add column if not exists achievement text;      -- verified achievement shown with a review

-- ---------- advertising & campaigns ----------
create table if not exists campaigns (
  id text primary key,
  title text not null,
  description text,
  cta_text text,
  cta_url text,
  image_url text,
  placement text not null default 'top_bar',   -- top_bar | hero_card | between_sections | course_card | mid_banner | footer_banner | mobile_sticky | popup
  status text not null default 'draft',        -- draft | active | paused   (scheduled / expired are worked out from the dates)
  start_at timestamptz,
  end_at timestamptz,
  priority integer default 0,
  device text default 'all',                    -- all | desktop | mobile
  kind text,                                    -- optional label: new_group | trial | intensive | referral | deadline | cross
  created_date timestamptz default now(),
  updated_date timestamptz
);
create table if not exists campaign_stats (
  id text primary key,                          -- "<campaign id>|<YYYY-MM-DD>"
  campaign_id text not null,
  day date not null,
  impressions integer not null default 0,
  clicks integer not null default 0,
  created_date timestamptz default now(),
  updated_date timestamptz
);
create index if not exists campaign_stats_campaign on campaign_stats (campaign_id);

-- Atomic counter for impressions/clicks (no personal data is stored — only daily totals)
create or replace function track_campaign(p_campaign text, p_day date, p_kind text) returns void
language plpgsql as $$
begin
  insert into campaign_stats (id, campaign_id, day, impressions, clicks)
  values (p_campaign || '|' || p_day, p_campaign, p_day,
          case when p_kind = 'click' then 0 else 1 end,
          case when p_kind = 'click' then 1 else 0 end)
  on conflict (id) do update
    set impressions = campaign_stats.impressions + case when p_kind = 'click' then 0 else 1 end,
        clicks      = campaign_stats.clicks      + case when p_kind = 'click' then 1 else 0 end,
        updated_date = now();
end $$;

-- ---------- admin activity log ----------
create table if not exists activity_log (
  id text primary key,
  action text not null,
  detail text,
  created_date timestamptz default now()
);

-- ---------- security: only the server key may read/write; public keys get nothing ----------
alter table campaigns      enable row level security;
alter table campaign_stats enable row level security;
alter table activity_log   enable row level security;
revoke all on campaigns, campaign_stats, activity_log from anon, authenticated;
grant select, insert, update, delete on campaigns, campaign_stats, activity_log to service_role;
revoke execute on function track_campaign(text, date, text) from public, anon, authenticated;
grant execute on function track_campaign(text, date, text) to service_role;

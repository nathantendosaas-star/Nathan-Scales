-- Nathan Scales business audit storage.
-- Access is limited to the Vercel server-side API using a Supabase secret/service-role key.
-- Do not add anon/authenticated policies or expose personal audit records to browser clients.

create table if not exists public.audit_requests (
  id uuid primary key,
  business_name text not null,
  email text not null,
  email_hash text not null,
  ip_hash text not null,
  website_url text not null,
  industry text not null,
  whatsapp text,
  social_profiles jsonb not null default '[]'::jsonb,
  privacy_consent_at timestamptz not null,
  access_token_hash text not null,
  status text not null default 'processing'
    check (status in ('processing', 'completed', 'partial', 'failed')),
  report jsonb,
  discovery jsonb,
  failure_reason text,
  expires_at timestamptz not null default (now() + interval '12 months'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists audit_requests_created_at_idx
  on public.audit_requests (created_at desc);
create index if not exists audit_requests_email_hash_idx
  on public.audit_requests (email_hash, created_at desc);
create index if not exists audit_requests_status_idx
  on public.audit_requests (status, created_at desc);

create table if not exists public.audit_rate_limits (
  bucket_hash text primary key,
  hit_count integer not null default 0,
  window_started_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.audit_requests enable row level security;
alter table public.audit_rate_limits enable row level security;

revoke all on table public.audit_requests from anon, authenticated;
revoke all on table public.audit_rate_limits from anon, authenticated;
grant all on table public.audit_requests to service_role;
grant all on table public.audit_rate_limits to service_role;

create or replace function public.consume_audit_rate_limit(
  p_bucket_hash text,
  p_limit integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_hits integer;
  v_now timestamptz := clock_timestamp();
begin
  insert into public.audit_rate_limits (bucket_hash, hit_count, window_started_at, updated_at)
  values (p_bucket_hash, 1, v_now, v_now)
  on conflict (bucket_hash) do update
    set hit_count = case
          when public.audit_rate_limits.window_started_at <= v_now - make_interval(secs => p_window_seconds)
            then 1
          else public.audit_rate_limits.hit_count + 1
        end,
        window_started_at = case
          when public.audit_rate_limits.window_started_at <= v_now - make_interval(secs => p_window_seconds)
            then v_now
          else public.audit_rate_limits.window_started_at
        end,
        updated_at = v_now
  returning hit_count into v_hits;

  return v_hits <= p_limit;
end;
$$;

revoke all on function public.consume_audit_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_audit_rate_limit(text, integer, integer) to service_role;

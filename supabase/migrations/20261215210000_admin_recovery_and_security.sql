-- First-run credentials, recovery phrase, persistent IP throttling and security alerts.
alter table public.admin_credentials alter column password_hash drop not null;
alter table public.admin_credentials alter column totp_secret drop not null;
alter table public.admin_credentials add column if not exists security_phrase_hash text;
alter table public.admin_credentials add column if not exists setup_completed_at timestamptz;
create table if not exists public.admin_security_attempts (
  ip_hash text primary key,
  window_started_at timestamptz not null default now(),
  failed_attempts integer not null default 0,
  blocked_until timestamptz,
  updated_at timestamptz not null default now()
);
create table if not exists public.admin_security_events (
  id bigint generated always as identity primary key,
  event_type text not null,
  ip_hash text not null,
  detail text not null default '',
  created_at timestamptz not null default now()
);
alter table public.admin_security_attempts enable row level security;
alter table public.admin_security_events enable row level security;
revoke all on public.admin_security_attempts, public.admin_security_events from anon, authenticated;
grant select, insert, update, delete on public.admin_security_attempts to service_role;
grant select, insert on public.admin_security_events to service_role;
grant usage, select on sequence public.admin_security_events_id_seq to service_role;
create or replace function public.admin_record_failed_attempt(p_ip_hash text, p_event_type text, p_detail text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare v admin_security_attempts%rowtype;
begin
  insert into admin_security_attempts(ip_hash,window_started_at,failed_attempts,updated_at)
  values(p_ip_hash,now(),1,now())
  on conflict(ip_hash) do update set
    window_started_at=case when admin_security_attempts.window_started_at < now()-interval '15 minutes' then now() else admin_security_attempts.window_started_at end,
    failed_attempts=case when admin_security_attempts.window_started_at < now()-interval '15 minutes' then 1 else admin_security_attempts.failed_attempts+1 end,
    blocked_until=case when (case when admin_security_attempts.window_started_at < now()-interval '15 minutes' then 1 else admin_security_attempts.failed_attempts+1 end)>=8 then now()+interval '30 minutes' else admin_security_attempts.blocked_until end,
    updated_at=now()
  returning * into v;
  insert into admin_security_events(event_type,ip_hash,detail) values(p_event_type,p_ip_hash,left(p_detail,240));
  return jsonb_build_object('attempts',v.failed_attempts,'blocked',v.blocked_until is not null and v.blocked_until>now(),'blocked_until',v.blocked_until);
end; $$;
create or replace function public.admin_check_ip(p_ip_hash text)
returns jsonb language sql security definer set search_path=public as $$
 select jsonb_build_object('blocked',coalesce((select blocked_until>now() from admin_security_attempts where ip_hash=p_ip_hash),false));
$$;
create or replace function public.admin_clear_ip_attempts(p_ip_hash text)
returns void language sql security definer set search_path=public as $$
 delete from admin_security_attempts where ip_hash=p_ip_hash;
$$;
revoke all on function public.admin_record_failed_attempt(text,text,text), public.admin_check_ip(text), public.admin_clear_ip_attempts(text) from public, anon, authenticated;
grant execute on function public.admin_record_failed_attempt(text,text,text), public.admin_check_ip(text), public.admin_clear_ip_attempts(text) to service_role;

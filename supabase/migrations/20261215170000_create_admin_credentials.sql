-- Store the admin password hash and authenticator secret in a private database row.
-- The session signing secret remains a stable server-only Vercel variable.
create table if not exists public.admin_credentials (
  id boolean primary key default true check (id = true),
  password_hash text not null,
  totp_secret text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.admin_credentials enable row level security;
revoke all on table public.admin_credentials from anon, authenticated;
grant select, insert, update on table public.admin_credentials to service_role;
create or replace function public.set_admin_credentials_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
drop trigger if exists admin_credentials_set_updated_at on public.admin_credentials;
create trigger admin_credentials_set_updated_at
before update on public.admin_credentials
for each row execute function public.set_admin_credentials_updated_at();

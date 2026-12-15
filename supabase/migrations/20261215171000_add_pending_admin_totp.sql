alter table public.admin_credentials add column if not exists pending_totp_secret text;

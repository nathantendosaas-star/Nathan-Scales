create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  service text not null check (char_length(btrim(service)) between 1 and 120),
  description text not null check (char_length(btrim(description)) between 12 and 5000),
  business_name text check (business_name is null or char_length(btrim(business_name)) <= 160),
  contact_name text not null check (char_length(btrim(contact_name)) between 1 and 160),
  contact_preference text not null check (contact_preference in ('email', 'phone', 'both')),
  email text check (email is null or char_length(btrim(email)) <= 254),
  phone text check (phone is null or char_length(btrim(phone)) <= 40),
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'closed', 'archived')),
  notes text check (notes is null or char_length(notes) <= 10000),
  constraint enquiries_contact_details_match_preference check (
    (contact_preference = 'email' and email is not null and char_length(btrim(email)) > 0)
    or (contact_preference = 'phone' and phone is not null and char_length(btrim(phone)) > 0)
    or (contact_preference = 'both' and email is not null and char_length(btrim(email)) > 0 and phone is not null and char_length(btrim(phone)) > 0)
  )
);

create index enquiries_created_at_idx on public.enquiries (created_at desc);
create index enquiries_status_created_at_idx on public.enquiries (status, created_at desc);

create or replace function public.set_enquiries_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger enquiries_set_updated_at
before update on public.enquiries
for each row execute function public.set_enquiries_updated_at();

alter table public.enquiries enable row level security;
revoke all on table public.enquiries from anon, authenticated;
grant select, insert, update on table public.enquiries to service_role;
revoke all on function public.set_enquiries_updated_at() from public, anon, authenticated;

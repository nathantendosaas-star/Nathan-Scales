alter table public.promo_registrations add column if not exists full_name text;
alter table public.promo_registrations add column if not exists business_name text;
alter table public.promo_registrations add constraint promo_registrations_full_name_length check (full_name is null or char_length(btrim(full_name)) between 2 and 100);
alter table public.promo_registrations add constraint promo_registrations_business_name_length check (business_name is null or char_length(btrim(business_name)) <= 160);

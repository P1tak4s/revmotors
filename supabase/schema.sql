-- RevMotors database schema
-- Paste this entire file into Supabase SQL Editor and Run.

-- =============================================================
-- 1. CARS TABLE
-- =============================================================
create extension if not exists "pgcrypto";

create table if not exists public.cars (
  id              uuid primary key default gen_random_uuid(),
  slug            text unique not null,
  title           text not null,
  make            text not null,
  model           text not null,
  year            integer not null check (year between 1950 and 2100),
  price_eur       integer not null check (price_eur >= 0),
  mileage_km      integer check (mileage_km >= 0),
  fuel_type       text check (fuel_type in ('benzinas','dyzelinas','hibridas','elektra','dujos','plug-in hibridas')),
  transmission    text check (transmission in ('mechaninė','automatinė')),
  body_type       text,
  drive_type      text check (drive_type in ('priekinis','galinis','visi varantieji')),
  power_kw        integer,
  engine_cc       integer,
  color           text,
  vin             text,
  first_reg_date  date,
  doors           integer,
  seats           integer,
  features        text[] default '{}',
  description     text,
  status          text not null default 'active' check (status in ('active','reserved','sold','draft')),
  featured        boolean not null default false,
  view_count      integer not null default 0,
  cover_image_url text,
  image_urls      text[] default '{}',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists cars_status_idx on public.cars (status);
create index if not exists cars_featured_idx on public.cars (featured) where featured = true;
create index if not exists cars_make_idx on public.cars (make);
create index if not exists cars_price_idx on public.cars (price_eur);
create index if not exists cars_year_idx on public.cars (year);
create index if not exists cars_created_idx on public.cars (created_at desc);

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists cars_set_updated_at on public.cars;
create trigger cars_set_updated_at
before update on public.cars
for each row execute function public.set_updated_at();

-- =============================================================
-- 2. CONTACT INQUIRIES TABLE (form submissions)
-- =============================================================
create table if not exists public.inquiries (
  id          uuid primary key default gen_random_uuid(),
  car_id      uuid references public.cars(id) on delete set null,
  name        text not null,
  email       text not null,
  phone       text,
  message     text not null,
  source_page text,
  handled     boolean not null default false,
  created_at  timestamptz not null default now()
);

create index if not exists inquiries_handled_idx on public.inquiries (handled, created_at desc);

-- =============================================================
-- 3. ROW LEVEL SECURITY
-- =============================================================
alter table public.cars enable row level security;
alter table public.inquiries enable row level security;

-- Public can read only active/reserved cars
drop policy if exists "cars_public_read" on public.cars;
create policy "cars_public_read" on public.cars
  for select using (status in ('active','reserved','sold'));

-- Authenticated users (admin) can do everything
drop policy if exists "cars_auth_all" on public.cars;
create policy "cars_auth_all" on public.cars
  for all to authenticated using (true) with check (true);

-- Anyone can submit an inquiry, only authenticated can read
drop policy if exists "inquiries_public_insert" on public.inquiries;
create policy "inquiries_public_insert" on public.inquiries
  for insert with check (true);

drop policy if exists "inquiries_auth_read" on public.inquiries;
create policy "inquiries_auth_read" on public.inquiries
  for select to authenticated using (true);

drop policy if exists "inquiries_auth_update" on public.inquiries;
create policy "inquiries_auth_update" on public.inquiries
  for update to authenticated using (true) with check (true);

-- =============================================================
-- 4. STORAGE BUCKET for car images
-- =============================================================
insert into storage.buckets (id, name, public)
values ('car-images', 'car-images', true)
on conflict (id) do nothing;

-- Public can read images
drop policy if exists "car_images_public_read" on storage.objects;
create policy "car_images_public_read" on storage.objects
  for select using (bucket_id = 'car-images');

-- Authenticated users can upload/update/delete
drop policy if exists "car_images_auth_write" on storage.objects;
create policy "car_images_auth_write" on storage.objects
  for all to authenticated
  using (bucket_id = 'car-images')
  with check (bucket_id = 'car-images');

-- =============================================================
-- 5. SAMPLE LISTINGS (delete after replacing with real cars)
-- =============================================================
insert into public.cars (slug, title, make, model, year, price_eur, mileage_km, fuel_type, transmission, body_type, drive_type, power_kw, engine_cc, color, description, featured, status)
values
  ('bmw-520d-2020', 'BMW 520d xDrive M-Sport', 'BMW', '520d', 2020, 28900, 89000, 'dyzelinas', 'automatinė', 'sedanas', 'visi varantieji', 140, 1995, 'Juoda', 'Puikios būklės BMW 520d su M-Sport paketu. Pilna techninė istorija, vienas savininkas Lietuvoje.', true, 'active'),
  ('audi-a6-2021', 'Audi A6 50 TDI quattro', 'Audi', 'A6', 2021, 36500, 65000, 'dyzelinas', 'automatinė', 'sedanas', 'visi varantieji', 210, 2967, 'Sidabrinė', 'Premium klasės Audi A6 su pilnu komplektu. Matricos žibintai, oda, panoraminis stogas.', true, 'active'),
  ('mercedes-glc-2022', 'Mercedes-Benz GLC 300e 4MATIC', 'Mercedes-Benz', 'GLC 300e', 2022, 42000, 45000, 'plug-in hibridas', 'automatinė', 'visureigis', 'visi varantieji', 235, 1991, 'Balta', 'Plug-in hibridas su 4MATIC pavara. AMG Line, „Burmester" garsas, oro pakaba.', false, 'active'),
  ('volvo-xc60-2021', 'Volvo XC60 B5 AWD Inscription', 'Volvo', 'XC60', 2021, 31500, 78000, 'hibridas', 'automatinė', 'visureigis', 'visi varantieji', 173, 1969, 'Tamsiai mėlyna', 'Saugus ir prabangus skandinaviškas SUV. Pilot Assist, „Harman Kardon", šildoma vairolazdė.', true, 'active'),
  ('tesla-model-3-2023', 'Tesla Model 3 Long Range', 'Tesla', 'Model 3', 2023, 38900, 32000, 'elektra', 'automatinė', 'sedanas', 'visi varantieji', 324, null, 'Balta', 'Long Range versija — virš 600 km važiavimo ratu. Autopilot, premium interjeras.', false, 'active'),
  ('porsche-macan-2020', 'Porsche Macan S', 'Porsche', 'Macan S', 2020, 49500, 72000, 'benzinas', 'automatinė', 'visureigis', 'visi varantieji', 260, 2995, 'Pilka', 'Sportiškas Macan S su PASM pakaba ir sport chrono. Pilna apžiūra atlikta.', false, 'active')
on conflict (slug) do nothing;

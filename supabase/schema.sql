-- ============================================================
-- Nouraé — Production Supabase schema
-- Run this whole script in the Supabase SQL Editor.
-- ============================================================

-- Needed for gen_random_uuid()
create extension if not exists pgcrypto;

-- ============================================================
-- 1. profiles (linked to auth.users)
-- ============================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'customer'
    check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

-- ============================================================
-- 2. products
-- ============================================================
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  price numeric(12, 2) not null check (price >= 0),
  category text not null,
  metals text[] not null default '{}',
  sizes text[] not null default '{}',
  description text default '',
  details text[] not null default '{}',
  images text[] not null default '{}',
  badge text default 'None',
  in_stock boolean not null default true,
  created_at timestamptz not null default now()
);

-- ============================================================
-- 3. orders
-- ============================================================
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  city text,
  address text,
  items jsonb not null default '[]'::jsonb,
  subtotal numeric(12, 2) not null check (subtotal >= 0),
  payment_method text not null default 'COD'
    check (payment_method in ('COD', 'Online')),
  status text not null default 'Pending'
    check (status in ('Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled')),
  created_at timestamptz not null default now()
);

-- ============================================================
-- Indexes
-- ============================================================
create index if not exists products_category_idx on public.products (category);
create index if not exists products_slug_idx on public.products (slug);
create index if not exists orders_email_idx on public.orders (customer_email);
create index if not exists orders_status_idx on public.orders (status);
create index if not exists profiles_role_idx on public.profiles (role);

-- ============================================================
-- Helper: is the current user an admin? (avoids RLS recursion)
-- ============================================================
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ============================================================
-- Auto-create a profile when a new auth user signs up
-- ============================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(new.raw_user_meta_data ->> 'phone', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
-- Row Level Security
-- ============================================================
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;

-- ---------- profiles ----------
drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  to authenticated
  using (id = auth.uid() or public.is_admin());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check (id = auth.uid());

-- ---------- products ----------
drop policy if exists "products_read_all" on public.products;
create policy "products_read_all"
  on public.products for select
  using (true);

drop policy if exists "products_admin_insert" on public.products;
create policy "products_admin_insert"
  on public.products for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "products_admin_update" on public.products;
create policy "products_admin_update"
  on public.products for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "products_admin_delete" on public.products;
create policy "products_admin_delete"
  on public.products for delete
  to authenticated
  using (public.is_admin());

-- ---------- orders ----------
drop policy if exists "orders_public_submit" on public.orders;
create policy "orders_public_submit"
  on public.orders for insert
  to anon, authenticated
  with check (true);

drop policy if exists "orders_read_own_or_admin" on public.orders;
create policy "orders_read_own_or_admin"
  on public.orders for select
  to authenticated
  using (
    public.is_admin()
    or customer_email = (auth.jwt() ->> 'email')
  );

drop policy if exists "orders_admin_update" on public.orders;
create policy "orders_admin_update"
  on public.orders for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "orders_admin_delete" on public.orders;
create policy "orders_admin_delete"
  on public.orders for delete
  to authenticated
  using (public.is_admin());

-- ============================================================
-- 4. Storage bucket: jewelry-images (public)
-- ============================================================
insert into storage.buckets (id, name, public)
values ('jewelry-images', 'jewelry-images', true)
on conflict (id) do update set public = true;

-- Public read
drop policy if exists "jewelry_images_public_read" on storage.objects;
create policy "jewelry_images_public_read"
  on storage.objects for select
  using (bucket_id = 'jewelry-images');

-- Admins can upload / update / delete
drop policy if exists "jewelry_images_admin_insert" on storage.objects;
create policy "jewelry_images_admin_insert"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'jewelry-images' and public.is_admin());

drop policy if exists "jewelry_images_admin_update" on storage.objects;
create policy "jewelry_images_admin_update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'jewelry-images' and public.is_admin())
  with check (bucket_id = 'jewelry-images' and public.is_admin());

drop policy if exists "jewelry_images_admin_delete" on storage.objects;
create policy "jewelry_images_admin_delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'jewelry-images' and public.is_admin());

-- ============================================================
-- Done. Promote your admin user:
--   update public.profiles set role = 'admin'
--   where full_name = 'Your Name';
-- ============================================================
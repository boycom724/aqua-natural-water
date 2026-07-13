create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.site_content (
  id uuid primary key default gen_random_uuid(),
  section text not null,
  content_key text not null,
  value text not null default '',
  content_type text not null default 'text' check (content_type in ('text','textarea','image','url')),
  label text not null,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now(),
  unique(section, content_key)
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  size text not null,
  description text not null default '',
  price numeric(10,2) not null default 0 check (price >= 0),
  stock integer not null default 0 check (stock >= 0),
  image_url text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique default ('AQ-' || to_char(now(), 'YYMMDD') || '-' || upper(substr(gen_random_uuid()::text, 1, 6))),
  customer_name text not null,
  customer_phone text not null,
  customer_email text,
  shipping_address text not null,
  note text,
  status text not null default 'new' check (status in ('new','confirmed','packing','shipping','completed','cancelled')),
  total numeric(10,2) not null default 0 check (total >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10,2) not null check (unit_price >= 0),
  subtotal numeric(10,2) generated always as (quantity * unit_price) stored
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select coalesce((select is_admin from public.profiles where id = auth.uid()), false) $$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, is_admin)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''), false);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.site_content enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "Admins read profiles" on public.profiles for select using (public.is_admin());
create policy "Public read site content" on public.site_content for select using (true);
create policy "Admins manage site content" on public.site_content for all using (public.is_admin()) with check (public.is_admin());
create policy "Public read active products" on public.products for select using (is_active or public.is_admin());
create policy "Admins manage products" on public.products for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage orders" on public.orders for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage order items" on public.order_items for all using (public.is_admin()) with check (public.is_admin());

create or replace function public.place_order(
  customer_name text, customer_phone text, customer_email text,
  shipping_address text, note text, items jsonb
) returns text language plpgsql security definer set search_path = public as $$
declare
  new_order_id uuid;
  new_order_number text;
  calculated_total numeric(10,2);
begin
  if jsonb_array_length(items) = 0 then raise exception 'กรุณาเลือกสินค้า'; end if;
  select coalesce(sum(p.price * greatest((item->>'quantity')::integer, 0)), 0)
    into calculated_total from jsonb_array_elements(items) item
    join public.products p on p.id = (item->>'product_id')::uuid
    where p.is_active = true and (item->>'quantity')::integer > 0;
  if calculated_total <= 0 then raise exception 'รายการสินค้าไม่ถูกต้อง'; end if;
  insert into public.orders (customer_name, customer_phone, customer_email, shipping_address, note, total)
    values (customer_name, customer_phone, nullif(customer_email,''), shipping_address, nullif(note,''), calculated_total)
    returning id, order_number into new_order_id, new_order_number;
  insert into public.order_items (order_id, product_id, product_name, quantity, unit_price)
    select new_order_id, p.id, p.name, (item->>'quantity')::integer, p.price
    from jsonb_array_elements(items) item join public.products p on p.id = (item->>'product_id')::uuid
    where p.is_active = true and (item->>'quantity')::integer > 0;
  return new_order_number;
end;
$$;
grant execute on function public.place_order(text,text,text,text,text,jsonb) to anon, authenticated;

insert into public.site_content (section, content_key, value, content_type, label, sort_order) values
  ('hero','eyebrow','100% Natural Mineral Water','text','ข้อความเหนือหัวเรื่อง',1),
  ('hero','title','น้ำดื่มบริสุทธิ์','text','หัวเรื่องหลัก',2),
  ('hero','description','สะอาด ใส บริสุทธิ์ — จากแหล่งน้ำแร่ธรรมชาติ กลั่นกรองด้วยชั้นหินลึก เพื่อทุกจิบที่คุณดื่ม','textarea','คำอธิบาย',3),
  ('hero','image','','image','รูปภาพหลักหน้าแรก',4),
  ('contact','email','hello@aqua.co.th','text','อีเมล',1),
  ('contact','phone','02-000-0000','text','เบอร์โทรศัพท์',2),
  ('contact','line_url','#','url','LINE Official URL',3)
on conflict (section, content_key) do nothing;

insert into public.products (name, slug, size, description, price, stock, sort_order) values
  ('AQUA Petite','aqua-petite','330 ml','ขนาดพกพา สำหรับทุกโอกาส',12,100,1),
  ('AQUA Classic','aqua-classic','600 ml','ขนาดยอดนิยม ดื่มได้ตลอดวัน',18,100,2),
  ('AQUA Grande','aqua-grande','1500 ml','สำหรับใช้ในครอบครัว',28,100,3)
on conflict (slug) do nothing;

insert into storage.buckets (id, name, public) values ('website-images','website-images',true)
on conflict (id) do update set public = true;

create policy "Public view website images" on storage.objects for select using (bucket_id = 'website-images');
create policy "Admins upload website images" on storage.objects for insert with check (bucket_id = 'website-images' and public.is_admin());
create policy "Admins update website images" on storage.objects for update using (bucket_id = 'website-images' and public.is_admin());
create policy "Admins delete website images" on storage.objects for delete using (bucket_id = 'website-images' and public.is_admin());

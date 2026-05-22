create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  product_group text not null,
  name text not null,
  display_name text not null,
  thickness_microns numeric(6,2),
  color_label text,
  color_code text,
  price numeric(10,2) not null,
  units_per_box integer not null default 100,
  active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  whatsapp_number text not null unique,
  customer_name text,
  city text,
  customer_type text,
  sector text,
  product_id uuid references public.products(id),
  product_name text,
  product_group text,
  quantity_boxes integer,
  color text,
  size text,
  quoted_subtotal numeric(10,2),
  quoted_iva numeric(10,2),
  quoted_total numeric(10,2),
  status text not null default 'nuevo',
  handoff_humano boolean not null default false,
  handoff_until timestamptz,
  current_step text not null default 'main_menu',
  metadata jsonb not null default '{}'::jsonb,
  last_message_at timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.conversation_messages (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id) on delete set null,
  whatsapp_number text not null,
  direction text not null check (direction in ('inbound', 'outbound')),
  message_id text unique,
  message_type text not null,
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.processed_messages (
  message_id text primary key,
  whatsapp_number text not null,
  received_at timestamptz not null default timezone('utc', now())
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists trg_leads_updated_at on public.leads;
create trigger trg_leads_updated_at
before update on public.leads
for each row
execute function public.set_updated_at();

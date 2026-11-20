-- Pošiljko — Supabase šema sa Row Level Security (svaki prodavac vidi samo svoje porudžbine)
create table if not exists public.orders (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at  timestamptz not null default now(),
  kupac       text not null,
  tel         text,
  adresa      text,
  grad        text,
  postanski   text,
  artikal     text not null,
  iznos       integer not null check (iznos > 0),
  kurir       text,
  status      text not null default 'nova' check (status in ('nova','poslato','preuzeto','vraceno','otkazano')),
  cod_paid    boolean not null default false,
  tracking    text,
  napomena    text,
  -- pouzeće može biti isplaćeno samo za preuzetu pošiljku
  constraint cod_only_when_delivered check (not cod_paid or status = 'preuzeto')
);
create index if not exists orders_user_created on public.orders (user_id, created_at desc);
create index if not exists orders_user_tel on public.orders (user_id, tel);

alter table public.orders enable row level security;
create policy "own orders: select" on public.orders for select using (auth.uid() = user_id);
create policy "own orders: insert" on public.orders for insert with check (auth.uid() = user_id);
create policy "own orders: update" on public.orders for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own orders: delete" on public.orders for delete using (auth.uid() = user_id);

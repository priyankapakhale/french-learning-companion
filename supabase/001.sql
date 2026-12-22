-- Run once in a new project. Disable public signups after creating your account.
create table public.learning_items (
 owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 id text not null, kind text not null check (kind in ('lesson','word','mistake')),
 payload jsonb not null, updated_at timestamptz not null default now(),
 primary key(owner_id,id)
);
alter table public.learning_items enable row level security;
create policy own_items on public.learning_items for all to authenticated using (owner_id=auth.uid()) with check (owner_id=auth.uid());
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.learning_items to authenticated;

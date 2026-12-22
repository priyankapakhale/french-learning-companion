begin;
create table if not exists public.learning_tracker (
 owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 key text not null, payload jsonb not null, updated_at timestamptz not null default now(),
 primary key(owner_id,key)
);
alter table public.learning_tracker enable row level security;
drop policy if exists own_tracker on public.learning_tracker;
create policy own_tracker on public.learning_tracker for all to authenticated using(owner_id=auth.uid()) with check(owner_id=auth.uid());
grant select,insert,update,delete on public.learning_tracker to authenticated;
commit;

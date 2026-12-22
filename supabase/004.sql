begin;
create table if not exists public.practice_attempts (
 owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 id uuid not null, payload jsonb not null, created_at timestamptz not null default now(),
 primary key(owner_id,id)
);
alter table public.practice_attempts enable row level security;
drop policy if exists own_practice on public.practice_attempts;
create policy own_practice on public.practice_attempts for all to authenticated using(owner_id=auth.uid()) with check(owner_id=auth.uid());
grant select,insert,update,delete on public.practice_attempts to authenticated;
create index if not exists practice_owner_date on public.practice_attempts(owner_id,created_at desc);
commit;

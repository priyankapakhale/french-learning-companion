-- Additive migration; does not read or modify private learning records.
begin;
create table if not exists public.shared_curriculum (
 kind text not null check (kind in ('item','exercise','activity')),
 id text not null check (length(id) between 1 and 120),
 payload jsonb not null check (jsonb_typeof(payload)='object'),
 updated_at timestamptz not null default now(),
 primary key(kind,id),
 check (payload->>'id' is not null and payload->>'id'=id),
 check (kind <> 'item' or coalesce(payload->>'kind','') in ('lesson','word'))
);
alter table public.shared_curriculum enable row level security;
revoke all on public.shared_curriculum from public, anon, authenticated;
grant select, insert, update on public.shared_curriculum to authenticated;
drop policy if exists shared_read on public.shared_curriculum;
create policy shared_read on public.shared_curriculum for select to authenticated using (true);
drop policy if exists shared_insert on public.shared_curriculum;
create policy shared_insert on public.shared_curriculum for insert to authenticated with check (exists(select 1 from public.legacy_learning_accounts where owner_id=auth.uid()));
drop policy if exists shared_update on public.shared_curriculum;
create policy shared_update on public.shared_curriculum for update to authenticated using (exists(select 1 from public.legacy_learning_accounts where owner_id=auth.uid())) with check (exists(select 1 from public.legacy_learning_accounts where owner_id=auth.uid()));
commit;

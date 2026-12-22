-- Run BEFORE inviting any new users. Existing single account is explicitly preserved.
begin;
create table if not exists public.legacy_learning_accounts (
 owner_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.legacy_learning_accounts enable row level security;
drop policy if exists own_legacy_account on public.legacy_learning_accounts;
create policy own_legacy_account on public.legacy_learning_accounts for select to authenticated using (owner_id=auth.uid());
revoke all on public.legacy_learning_accounts from public, anon, authenticated;
grant select on public.legacy_learning_accounts to authenticated;
do $$
declare existing_id uuid;
begin
 if not exists(select 1 from public.legacy_learning_accounts) then
   if (select count(*) from auth.users) <> 1 then
     raise exception 'Expected exactly one existing auth user. Stop and identify the original account before migrating.';
   end if;
   select id into existing_id from auth.users;
   insert into public.legacy_learning_accounts(owner_id) values(existing_id);
 end if;
end $$;
-- Guard delayed client operations against account switching.
create or replace function public.import_learning_session_for_account(p_owner uuid,p_items jsonb,p_entries jsonb)
returns jsonb language plpgsql security invoker set search_path='' as $$
begin
 if auth.uid() is distinct from p_owner or p_owner is null then raise exception 'Account changed'; end if;
 return public.import_learning_session(p_items,p_entries);
end; $$;
create or replace function public.restore_learning_backup_for_account(p_owner uuid,p_backup jsonb)
returns void language plpgsql security invoker set search_path='' as $$
begin
 if auth.uid() is distinct from p_owner or p_owner is null then raise exception 'Account changed'; end if;
 perform public.restore_learning_backup(p_backup);
end; $$;
revoke all on function public.import_learning_session_for_account(uuid,jsonb,jsonb) from public,anon;
revoke all on function public.restore_learning_backup_for_account(uuid,jsonb) from public,anon;
grant execute on function public.import_learning_session_for_account(uuid,jsonb,jsonb) to authenticated;
grant execute on function public.restore_learning_backup_for_account(uuid,jsonb) to authenticated;
-- No existing learning rows are updated, deleted or copied.
commit;

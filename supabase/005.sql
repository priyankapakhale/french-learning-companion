begin;
create or replace function public.import_learning_session(p_items jsonb,p_entries jsonb)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare a integer; b integer;
begin
 if auth.uid() is null then raise exception 'Authentication required'; end if;
 if exists(select 1 from jsonb_array_elements(p_entries) e where not ((e->>'key') like 'content:exercise:%' or (e->>'key') like 'content:activity:%' or (e->>'key') like 'topic:%')) then raise exception 'Invalid content key'; end if;
 insert into public.learning_items(owner_id,id,kind,payload) select auth.uid(),e->>'id',e->>'kind',e from jsonb_array_elements(p_items) e on conflict(owner_id,id) do nothing;
 get diagnostics a = row_count;
 insert into public.learning_tracker(owner_id,key,payload) select auth.uid(),e->>'key',e->'payload' from jsonb_array_elements(p_entries) e on conflict(owner_id,key) do nothing;
 get diagnostics b = row_count;
 return jsonb_build_object('items',a,'entries',b);
end; $$;
revoke all on function public.import_learning_session(jsonb,jsonb) from public;
grant execute on function public.import_learning_session(jsonb,jsonb) to authenticated;
commit;

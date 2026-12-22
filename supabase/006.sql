begin;
create or replace function public.restore_learning_backup(p_backup jsonb) returns void language plpgsql security invoker set search_path='' as $$
begin
 if auth.uid() is null then raise exception 'Authentication required'; end if;
 insert into public.learning_items(owner_id,id,kind,payload,updated_at) select auth.uid(),r.id,r.kind,r.payload,r.updated_at from jsonb_to_recordset(p_backup->'learning_items') as r(id text,kind text,payload jsonb,updated_at timestamptz) on conflict do nothing;
 insert into public.learning_tracker(owner_id,key,payload,updated_at) select auth.uid(),r.key,r.payload,r.updated_at from jsonb_to_recordset(p_backup->'learning_tracker') as r(key text,payload jsonb,updated_at timestamptz) on conflict do nothing;
 insert into public.practice_attempts(owner_id,id,payload,created_at) select auth.uid(),r.id,r.payload,r.created_at from jsonb_to_recordset(p_backup->'practice_attempts') as r(id uuid,payload jsonb,created_at timestamptz) on conflict do nothing;
 insert into public.review_events(owner_id,event_id,card_id,rating,step,reviewed_at,due_at) select auth.uid(),r.event_id,r.card_id,r.rating,r.step,r.reviewed_at,r.due_at from jsonb_to_recordset(p_backup->'review_events') as r(event_id uuid,card_id text,rating text,step integer,reviewed_at timestamptz,due_at timestamptz) on conflict do nothing;
end; $$;
revoke all on function public.restore_learning_backup(jsonb) from public;
grant execute on function public.restore_learning_backup(jsonb) to authenticated;
commit;

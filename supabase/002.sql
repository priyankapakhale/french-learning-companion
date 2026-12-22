-- Additive migration; run before deploying release 2.1.
begin;
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.learning_items to authenticated;
create table if not exists public.review_events (
 owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 event_id uuid not null, card_id text not null,
 rating text not null check (rating in ('forgot','hard','good','easy')),
 step integer not null check (step between -1 and 5),
 reviewed_at timestamptz not null default now(), due_at timestamptz not null,
 primary key(owner_id,event_id)
);
create index if not exists review_events_latest on public.review_events(owner_id,card_id,reviewed_at desc,event_id desc);
alter table public.review_events enable row level security;
drop policy if exists own_review_events on public.review_events;
create policy own_review_events on public.review_events for all to authenticated using(owner_id=auth.uid()) with check(owner_id=auth.uid());
grant select,insert on public.review_events to authenticated;
-- Latest event is the review state; no separate mutable state to get out of sync.
create or replace view public.review_state with (security_invoker=true) as
 select distinct on (owner_id,card_id) owner_id,card_id,rating,step,reviewed_at,due_at
 from public.review_events order by owner_id,card_id,reviewed_at desc,event_id desc;
grant select on public.review_state to authenticated;
commit;

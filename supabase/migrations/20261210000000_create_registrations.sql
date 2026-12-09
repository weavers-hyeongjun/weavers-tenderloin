-- MCP apply_migration 으로 weavers-tenderloin 프로젝트에 적용됨 (2026-12-10)
create table public.registrations (
  id bigint generated always as identity primary key,
  name text not null check (char_length(btrim(name)) between 1 and 30),
  message text check (message is null or char_length(message) <= 300),
  created_at timestamptz not null default now()
);

comment on table public.registrations is '위버스 안심의 밤 참여 신청 (선착순 정원 제한은 register_guest 함수에서 처리)';

alter table public.registrations enable row level security;
revoke all on public.registrations from anon, authenticated;

create or replace function public.register_guest(p_name text, p_message text, p_capacity int)
returns json
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_count int;
  v_id bigint;
begin
  lock table public.registrations in share row exclusive mode;

  select count(*) into v_count from public.registrations;
  if v_count >= p_capacity then
    return json_build_object('ok', false, 'reason', 'full');
  end if;

  insert into public.registrations (name, message)
  values (btrim(p_name), nullif(btrim(coalesce(p_message, '')), ''))
  returning id into v_id;

  return json_build_object('ok', true, 'seat', v_count + 1);
end;
$$;

revoke all on function public.register_guest(text, text, int) from public, anon, authenticated;
grant execute on function public.register_guest(text, text, int) to service_role;

-- Private IoT desk checkpoints. No caller-supplied user ID or direct table API.
begin;
create table adiguniot_private.exercise_projects (
  owner_id uuid not null references adiguniot_private.product_accounts(user_id) on delete cascade,
  project_id uuid not null default gen_random_uuid(),
  revision bigint not null default 1 check(revision > 0),
  title text not null check(length(btrim(title)) between 1 and 96),
  checkpoint jsonb not null check(jsonb_typeof(checkpoint)='object' and octet_length(checkpoint::text)<=8192),
  updated_at timestamptz not null default clock_timestamp(),
  primary key(owner_id, project_id)
);
create table adiguniot_private.exercise_profiles (
  owner_id uuid primary key references adiguniot_private.product_accounts(user_id) on delete cascade,
  display_name text not null check(length(btrim(display_name)) between 1 and 80),
  revision bigint not null default 1 check(revision > 0)
);
alter table adiguniot_private.exercise_projects enable row level security;
alter table adiguniot_private.exercise_profiles enable row level security;
revoke all on adiguniot_private.exercise_projects, adiguniot_private.exercise_profiles from public,anon,authenticated;

create function public.adiguniot_exercise_workspace(worker_proof text, lease_id uuid, payload jsonb)
returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare
  actor uuid;
  op text := payload->>'operation';
  pid uuid;
  expected bigint;
  item jsonb := payload->'checkpoint';
  label text := btrim(payload->>'name');
  result jsonb;
begin
  if adiguniot_private.worker_is_authorized(worker_proof) is not true then return null; end if;
  -- Order concurrent revocation and writes by locking the verified session first.
  perform 1 from adiguniot_private.verified_sessions s
    join adiguniot_private.login_leases l on l.session_id=s.session_id
    where l.login_id=lease_id for key share of s;
  if not found then return null; end if;
  actor := (public.adiguniot_read_login(worker_proof,lease_id)->>'userId')::uuid;
  if actor is null then return null; end if;
  if jsonb_typeof(payload) is distinct from 'object' or octet_length(payload::text)>10000
      or op is null or op not in ('list','read','create','update','delete','read-profile','save-profile')
      or payload - array['operation','id','revision','name','checkpoint'] <> '{}'::jsonb then
    return jsonb_build_object('error','invalid-request');
  end if;
  if op in ('read','update','delete') then
    if coalesce(payload->>'id','') !~ '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$' then
      return jsonb_build_object('error','invalid-request');
    end if;
    pid := (payload->>'id')::uuid;
  end if;
  if op in ('update','delete','save-profile') then
    if coalesce(payload->>'revision','') !~ '^[0-9]{1,14}$' then return jsonb_build_object('error','invalid-request'); end if;
    expected := (payload->>'revision')::bigint;
  end if;
  if op in ('create','update','save-profile') and (
    jsonb_typeof(payload->'name') is distinct from 'string' or label ~ '[[:cntrl:]]'
    or length(label) not between 1 and (case when op='save-profile' then 80 else 96 end)
  ) then return jsonb_build_object('error','invalid-request'); end if;
  if op in ('create','update') then
    if jsonb_typeof(item) is distinct from 'object' or octet_length(item::text)>8192
      or item - array['desk','exercise','trace','choice'] <> '{}'::jsonb
      or jsonb_typeof(item->'desk') is distinct from 'string'
      or item->>'desk' !~ '^[a-z0-9-]{1,90}$'
      or jsonb_typeof(item->'exercise') is distinct from 'number' or item->>'exercise' !~ '^[0-9]{1,4}$'
      or jsonb_typeof(item->'choice') is distinct from 'number' or item->>'choice' !~ '^(-1|[0-9]{1,3})$'
      or jsonb_typeof(item->'trace') is distinct from 'string' or length(item->>'trace')=0
    then return jsonb_build_object('error','invalid-request'); end if;
  end if;
  case op
    when 'list' then
      select jsonb_build_object('projects',coalesce(jsonb_agg(jsonb_build_object(
        'id',project_id,'name',title,'revision',revision,'desk',checkpoint->>'desk'
      ) order by updated_at desc,project_id),'[]'::jsonb)) into result
        from adiguniot_private.exercise_projects where owner_id=actor;
    when 'create' then
      perform 1 from adiguniot_private.product_accounts where user_id=actor for no key update;
      if (select count(*) from adiguniot_private.exercise_projects where owner_id=actor)>=100 then
        return jsonb_build_object('error','workspace-full');
      end if;
      insert into adiguniot_private.exercise_projects(owner_id,title,checkpoint)
        values(actor,label,item) returning jsonb_build_object('id',project_id,'revision',revision) into result;
    when 'read' then
      select jsonb_build_object('id',project_id,'name',title,'checkpoint',checkpoint,'revision',revision) into result
        from adiguniot_private.exercise_projects where owner_id=actor and project_id=pid;
    when 'update' then
      update adiguniot_private.exercise_projects set title=label,checkpoint=item,revision=revision+1,updated_at=clock_timestamp()
        where owner_id=actor and project_id=pid and revision=expected
        returning jsonb_build_object('id',project_id,'revision',revision) into result;
    when 'delete' then
      delete from adiguniot_private.exercise_projects where owner_id=actor and project_id=pid and revision=expected
        returning jsonb_build_object('deleted',project_id) into result;
    when 'read-profile' then
      select jsonb_build_object('name',display_name,'revision',revision) into result
        from adiguniot_private.exercise_profiles where owner_id=actor;
      return jsonb_build_object('profile',result);
    when 'save-profile' then
      if expected=0 then
        insert into adiguniot_private.exercise_profiles(owner_id,display_name) values(actor,label)
          on conflict do nothing returning jsonb_build_object('revision',revision) into result;
      else
        update adiguniot_private.exercise_profiles set display_name=label,revision=revision+1
          where owner_id=actor and revision=expected returning jsonb_build_object('revision',revision) into result;
      end if;
  end case;
  return coalesce(result,jsonb_build_object('error','missing-or-changed'));
end $$;
revoke all on function public.adiguniot_exercise_workspace(text,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.adiguniot_exercise_workspace(text,uuid,jsonb) to anon;
commit;

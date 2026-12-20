-- Additive, service-owned login leases. Apply only to the existing IoT baseline.
begin;
create table adiguniot_private.login_leases (
  login_id uuid primary key default gen_random_uuid(),
  session_id uuid not null unique references adiguniot_private.verified_sessions(session_id) on delete cascade,
  expires_at timestamptz not null
);
alter table adiguniot_private.login_leases enable row level security;
revoke all on adiguniot_private.login_leases from public, anon, authenticated;

-- Mint only for a newly verified product session and limit the lease by all clocks.
create function public.adiguniot_issue_login(worker_proof text)
returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare
  claims jsonb := auth.jwt();
  issued uuid;
  deadline timestamptz;
  subject uuid;
  current_time_utc timestamptz := statement_timestamp();
begin
  if adiguniot_private.worker_is_authorized(worker_proof) is not true
     or auth.uid() is null or claims->>'is_anonymous'='true'
     or (jsonb_typeof(claims->'exp')='number' and claims->>'exp' ~ '^[0-9]{1,12}$') is not true then
    return null;
  end if;
  select v.user_id,least(v.expires_at,p.not_after,to_timestamp((claims->>'exp')::bigint),
                          current_time_utc + interval '8 hours')
    into subject, deadline
    from adiguniot_private.verified_sessions v
    join adiguniot_private.product_accounts a on a.user_id=v.user_id
    join auth.sessions p on p.id=v.session_id and p.user_id=v.user_id
    join auth.users u on u.id=v.user_id
   where v.session_id::text=claims->>'session_id' and v.user_id=auth.uid()
     and u.email_confirmed_at is not null and u.is_anonymous is not true
   for key share of v;
  if subject is null or deadline<=current_time_utc + interval '1 second' then return null; end if;
  insert into adiguniot_private.login_leases(session_id,expires_at)
  values ((claims->>'session_id')::uuid,deadline)
  on conflict(session_id) do nothing returning login_id into issued;
  if issued is null then return null; end if;
  return jsonb_build_object('loginId',issued,'userId',subject,
    'serverNow',floor(extract(epoch from current_time_utc)*1000),
    'expiresAt',floor(extract(epoch from deadline)*1000));
end $$;
revoke all on function public.adiguniot_issue_login(text) from public,anon,authenticated;
grant execute on function public.adiguniot_issue_login(text) to authenticated;

-- The random lease ID is held in an encrypted ticket. The browser never supplies a user ID.
create function public.adiguniot_read_login(worker_proof text, lease_id uuid)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare result jsonb;
begin
  if adiguniot_private.worker_is_authorized(worker_proof) is not true then return null; end if;
  select jsonb_build_object('loginId',l.login_id,'userId',v.user_id,
    'serverNow',floor(extract(epoch from statement_timestamp())*1000),
    'expiresAt',floor(extract(epoch from least(l.expires_at,v.expires_at,p.not_after))*1000))
    into result from adiguniot_private.login_leases l
    join adiguniot_private.verified_sessions v on v.session_id=l.session_id
    join adiguniot_private.product_accounts a on a.user_id=v.user_id
    join auth.sessions p on p.id=v.session_id and p.user_id=v.user_id
    join auth.users u on u.id=v.user_id
   where l.login_id=lease_id and u.email_confirmed_at is not null and u.is_anonymous is not true
     and least(l.expires_at,v.expires_at,p.not_after)>statement_timestamp();
  return result;
end $$;

create function public.adiguniot_revoke_login(worker_proof text, lease_id uuid)
returns boolean language plpgsql volatile security definer set search_path='' as $$
begin
  if adiguniot_private.worker_is_authorized(worker_proof) is not true or lease_id is null then return false; end if;
  delete from adiguniot_private.verified_sessions v using adiguniot_private.login_leases l
    where l.login_id=lease_id and l.session_id=v.session_id;
  return not exists(select 1 from adiguniot_private.login_leases where login_id=lease_id);
end $$;
revoke all on function public.adiguniot_read_login(text,uuid),public.adiguniot_revoke_login(text,uuid)
  from public,anon,authenticated;
grant execute on function public.adiguniot_read_login(text,uuid),public.adiguniot_revoke_login(text,uuid) to anon;
commit;

-- 2026-12: trainer certificate requests, official email log, issuer on certificates.
create table if not exists public.cert_requests (id text primary key, data jsonb not null, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.emails        (id text primary key, data jsonb not null, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
do $$ declare tb text; begin
  foreach tb in array array['cert_requests','emails'] loop
    execute format('drop trigger if exists trg_touch on public.%I', tb);
    execute format('create trigger trg_touch before update on public.%I for each row execute function public.touch_updated_at()', tb);
    execute format('alter table public.%I enable row level security', tb);
    execute format('drop policy if exists "admin all" on public.%I', tb);
    execute format('create policy "admin all" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', tb);
  end loop;
end $$;
grant select, insert, update, delete on public.cert_requests, public.emails to authenticated;

-- members marked "can_issue = yes" whose login email matches their account
create or replace function public.my_issuer_ids() returns setof text
language sql stable security definer set search_path = public as $$
  select p.id from public.people p
  where p.id in (select public.my_student_ids()) and p.data ->> 'can_issue' = 'yes';
$$;
revoke all on function public.my_issuer_ids() from public, anon;
grant execute on function public.my_issuer_ids() to authenticated;

drop policy if exists "issuer submit" on public.cert_requests;
create policy "issuer submit" on public.cert_requests for insert to authenticated
  with check (data ->> 'issuer' in (select public.my_issuer_ids()) and coalesce(data ->> 'status','pending') = 'pending'
              and not (data ? 'cert') and not (data ? 'certno') and length(data::text) < 6000);
drop policy if exists "issuer read own" on public.cert_requests;
create policy "issuer read own" on public.cert_requests for select to authenticated
  using (data ->> 'issuer' in (select public.my_student_ids()));

create or replace function public.verify_certificate(p_no text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('no', c.id,'name', c.data ->> 'name','prog', c.data ->> 'prog','kind', coalesce(c.data ->> 'kind','certificate'),
    'ctar', c.data ->> 'ctar','cten', c.data ->> 'cten','issuer', c.data ->> 'issuer','issued', c.data ->> 'issued','expires', c.data ->> 'expires','status', c.data ->> 'status','office', c.data -> 'office')
  from public.certificates c
  where upper(replace(c.id,' ','')) = upper(replace(trim(p_no),' ','')) and c.id <> ''
  order by (c.id = trim(p_no)) desc
  limit 1;
$$;
create or replace function public.member_certificates(p_sid text) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('no', c.id,'prog', c.data ->> 'prog','kind', coalesce(c.data ->> 'kind','certificate'),
    'ctar', c.data ->> 'ctar','cten', c.data ->> 'cten','issuer', c.data ->> 'issuer','issued', c.data ->> 'issued','expires', c.data ->> 'expires','status', c.data ->> 'status') order by c.data ->> 'issued' desc), '[]'::jsonb)
  from public.certificates c
  where c.data ->> 'sid' = p_sid and c.id <> '';
$$;
grant execute on function public.verify_certificate(text) to anon, authenticated;
grant execute on function public.member_certificates(text) to anon, authenticated;

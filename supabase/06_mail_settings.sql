-- 2026-12: SMTP settings editable from the admin panel. Password is encrypted in Supabase Vault
-- and can never be read back by the browser (only the send-email function, via service_role).
create table if not exists public.mail_settings (
  id int primary key default 1 check (id = 1),
  host text not null default 'smtp.hostinger.com',
  port int not null default 465,
  username text not null default 'info@theifbe.com',
  from_name text not null default 'IFBE — الاتحاد الدولي لخبراء التجميل',
  secret_id uuid,
  updated_at timestamptz not null default now(),
  updated_by text
);
alter table public.mail_settings enable row level security;   -- no policies: no direct client access
revoke all on public.mail_settings from anon, authenticated;
insert into public.mail_settings (id) values (1) on conflict do nothing;

create or replace function public.admin_mail_settings() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare r public.mail_settings;
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  select * into r from public.mail_settings where id = 1;
  return jsonb_build_object('host', r.host, 'port', r.port, 'user', r.username, 'from_name', r.from_name,
    'has_password', r.secret_id is not null, 'updated_at', r.updated_at, 'updated_by', r.updated_by);
end $$;

create or replace function public.admin_set_mail_settings(p_host text, p_port int, p_user text, p_from text, p_pass text default null)
returns jsonb language plpgsql security definer set search_path = public, vault as $$
declare sid uuid;
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if coalesce(trim(p_host),'') = '' or coalesce(trim(p_user),'') = '' or p_port not between 1 and 65535 then raise exception 'invalid_settings'; end if;
  select secret_id into sid from public.mail_settings where id = 1;
  if p_pass is not null and p_pass <> '' then
    if sid is null then sid := vault.create_secret(p_pass, 'ifbe_smtp_password', 'SMTP password for the IFBE official email');
    else perform vault.update_secret(sid, p_pass); end if;
  end if;
  update public.mail_settings set host = trim(p_host), port = p_port, username = trim(p_user),
    from_name = coalesce(nullif(trim(p_from),''), from_name), secret_id = sid, updated_at = now(),
    updated_by = coalesce(auth.jwt() ->> 'email','') where id = 1;
  return public.admin_mail_settings();
end $$;

-- service_role only: used by the send-email Edge Function
create or replace function public.get_mail_config() returns jsonb
language sql stable security definer set search_path = public, vault as $$
  select jsonb_build_object('host', m.host, 'port', m.port, 'user', m.username, 'from_name', m.from_name,
    'pass', (select decrypted_secret from vault.decrypted_secrets d where d.id = m.secret_id))
  from public.mail_settings m where m.id = 1;
$$;
revoke all on function public.admin_mail_settings() from public, anon;
revoke all on function public.admin_set_mail_settings(text,int,text,text,text) from public, anon;
revoke all on function public.get_mail_config() from public, anon, authenticated;
grant execute on function public.admin_mail_settings() to authenticated;
grant execute on function public.admin_set_mail_settings(text,int,text,text,text) to authenticated;
grant execute on function public.get_mail_config() to service_role;

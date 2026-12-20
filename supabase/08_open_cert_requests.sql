-- 2026-12-20: any signed-in account (even one not linked to a member) can request certificates
-- for itself or for its students; it can read only its own requests.
drop policy if exists "self submit" on public.cert_requests;
create policy "self submit" on public.cert_requests for insert to authenticated
  with check (lower(data ->> 'requester') = lower(auth.jwt() ->> 'email')
              and coalesce(data ->> 'issuer','') = ''
              and coalesce(data ->> 'status','pending') = 'pending'
              and not (data ? 'cert') and not (data ? 'certno') and length(data::text) < 300000);
drop policy if exists "requester read own" on public.cert_requests;
create policy "requester read own" on public.cert_requests for select to authenticated
  using (lower(data ->> 'requester') = lower(auth.jwt() ->> 'email'));

-- Candidatures « Nous rejoindre » (réseau de managers de transition).
-- Table séparée des demandes de prospects. Conservation : 2 ans (recommandation CNIL pour les candidatures).

create table if not exists public.candidate_applications (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  name         text not null check (char_length(name) between 2 and 120),
  email        text not null check (char_length(email) <= 200 and email ~* '^[^\s@]+@[^\s@]+\.[a-z]{2,}$'),
  phone        text check (phone is null or phone ~ '^\+[1-9][0-9]{7,14}$'),
  profile      text not null check (char_length(profile) between 2 and 120),
  daily_rate   text check (daily_rate is null or char_length(daily_rate) <= 40),
  summary      text check (summary is null or char_length(summary) <= 1500),
  profile_url  text not null check (char_length(profile_url) <= 300 and profile_url ~ '^https://'),
  consent      boolean not null check (consent = true),
  ip_hash      char(64) not null check (ip_hash ~ '^[0-9a-f]{64}$')
);

comment on table public.candidate_applications is
  'Candidatures du site. Conservées 2 ans au plus (purge_candidate_applications). IP jamais stockée : seulement un hachage salé.';

alter table public.candidate_applications enable row level security;
revoke all on table public.candidate_applications from anon, authenticated;
grant select, insert, delete on table public.candidate_applications to service_role;

create index if not exists candidate_applications_ip_hash_created_at_idx
  on public.candidate_applications (ip_hash, created_at desc);

create or replace function public.purge_candidate_applications()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  deleted integer;
begin
  delete from public.candidate_applications where created_at < now() - interval '2 years';
  get diagnostics deleted = row_count;
  return deleted;
end;
$$;

revoke all on function public.purge_candidate_applications() from public, anon, authenticated;
grant execute on function public.purge_candidate_applications() to service_role;

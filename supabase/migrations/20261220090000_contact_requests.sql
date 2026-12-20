-- Demandes de contact du site Octopus Line Conseil.
-- Seule la fonction serveur « contact » (clé de service) écrit dans cette table.

create table if not exists public.contact_requests (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 120),
  email       text not null check (char_length(email) <= 200 and email ~* '^[^\s@]+@[^\s@]+\.[a-z]{2,}$'),
  phone       text not null check (phone ~ '^\+[1-9][0-9]{7,14}$'),
  company     text not null check (char_length(company) between 2 and 160),
  role        text check (role is null or char_length(role) <= 120),
  message     text check (message is null or char_length(message) <= 2000),
  consent     boolean not null check (consent = true),
  ip_hash     char(64) not null check (ip_hash ~ '^[0-9a-f]{64}$')
);

comment on table public.contact_requests is
  'Demandes de contact du site. Conservées 3 ans au plus (purge_contact_requests). IP jamais stockée : seulement un hachage salé.';

-- Sécurité au niveau des lignes : aucune politique, donc aucun accès pour anon et authenticated.
alter table public.contact_requests enable row level security;
revoke all on table public.contact_requests from anon, authenticated;
grant select, insert, delete on table public.contact_requests to service_role;

-- Limite de 5 demandes par heure et par connexion.
create index if not exists contact_requests_ip_hash_created_at_idx
  on public.contact_requests (ip_hash, created_at desc);

-- Purge des demandes de plus de 3 ans, exécutable uniquement avec la clé de service.
create or replace function public.purge_contact_requests()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  deleted integer;
begin
  delete from public.contact_requests where created_at < now() - interval '3 years';
  get diagnostics deleted = row_count;
  return deleted;
end;
$$;

revoke all on function public.purge_contact_requests() from public, anon, authenticated;
grant execute on function public.purge_contact_requests() to service_role;

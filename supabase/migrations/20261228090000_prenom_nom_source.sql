-- Prénom et nom séparés, et provenance de chaque demande (source + canal d'arrivée).
-- Colonnes facultatives : les lignes existantes restent valides.
-- À exécuter AVANT de redéployer la fonction « quick-worker ».

alter table public.contact_requests
  add column if not exists first_name text check (first_name is null or char_length(first_name) between 1 and 60),
  add column if not exists last_name  text check (last_name  is null or char_length(last_name)  between 1 and 60),
  add column if not exists source     text check (source     is null or char_length(source)     <= 60),
  add column if not exists via        text check (via        is null or char_length(via)        <= 120);

alter table public.candidate_applications
  add column if not exists first_name text check (first_name is null or char_length(first_name) between 1 and 60),
  add column if not exists last_name  text check (last_name  is null or char_length(last_name)  between 1 and 60),
  add column if not exists source     text check (source     is null or char_length(source)     <= 60),
  add column if not exists via        text check (via        is null or char_length(via)        <= 120);

comment on column public.contact_requests.source is 'Site d''origine du formulaire (ex. « Site Octopus Line Conseil »).';
comment on column public.contact_requests.via    is 'Canal d''arrivée du visiteur : LinkedIn, Google, e-mail, accès direct, ou utm_source.';

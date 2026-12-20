-- CV joint aux candidatures : espace de stockage privé, accessible seulement par la clé de service.

alter table public.candidate_applications add column if not exists cv_path text
  check (cv_path is null or char_length(cv_path) <= 200);
alter table public.candidate_applications add column if not exists availability text
  check (availability is null or availability in ('Immédiate', 'Sous 1 mois', 'Sous 3 mois', 'À préciser'));
alter table public.candidate_applications add column if not exists status text
  check (status is null or status in ('Indépendant (société)', 'Portage salarial', 'Salarié en poste', 'En recherche / fin de contrat', 'Autre'));
alter table public.candidate_applications alter column profile_url drop not null;
alter table public.candidate_applications drop constraint if exists candidate_applications_profile_url_check;
alter table public.candidate_applications add constraint candidate_applications_profile_url_check
  check (profile_url is null or (char_length(profile_url) <= 300 and profile_url ~ '^https://'));
alter table public.candidate_applications drop constraint if exists candidate_cv_or_link;
alter table public.candidate_applications add constraint candidate_cv_or_link
  check (profile_url is not null or cv_path is not null);

-- Bucket privé : 4 Mo maximum, PDF et Word uniquement. Aucune politique d'accès : seule la clé de service y accède.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('candidate-cv', 'candidate-cv', false, 4194304,
        array['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

# Formulaire de contact : mise en service

Même modèle qu'AI Trust Platform : fonction serveur Supabase « contact » + table `contact_requests`.
Aucune clé n'est écrite dans le code ni dans la page.

## 1. Base de données
Exécuter `migrations/20261220090000_contact_requests.sql` (éditeur SQL de Supabase, ou `supabase db push`).

## 2. Fonction serveur
    supabase functions deploy contact --no-verify-jwt

## 3. Secrets à régler dans Supabase (Edge Functions > Secrets)
| Secret | Rôle |
|---|---|
| CONTACT_ORIGINS | Origines autorisées, séparées par des virgules : https://octopus-line-conseil.com,https://www.octopus-line-conseil.com (ajouter l'adresse d'aperçu Vercel pour tester) |
| CONTACT_SALT | Chaîne aléatoire longue, pour le hachage des adresses IP |
| RESEND_API_KEY | Facultatif : notification par e-mail |
| CONTACT_NOTIFY_EMAIL | Facultatif : destinataire de la notification |
| CONTACT_FROM | Facultatif : expéditeur validé dans Resend |
| CONTACT_WEBHOOK | Facultatif : webhook Teams ou Slack (sans le message) |

## 4. Variable du site (Vercel > Settings > Environment Variables)
`NEXT_PUBLIC_CONTACT_ENDPOINT` = `https://<projet>.supabase.co/functions/v1/contact` (adresse publique, ce n'est pas un secret).

## 5. Purge à 3 ans
`select public.purge_contact_requests();` avec la clé de service, par exemple chaque mois via pg_cron.

## Tests
    npm test

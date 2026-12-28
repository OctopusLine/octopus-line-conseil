# Brancher les formulaires du site sur « Suivi prospection »

Durée : 30 à 45 minutes. Ordre à respecter. Rien ne casse si on s'arrête en route : chaque étape fonctionne seule.

## Étape 1. Supabase : les nouvelles colonnes (5 min)

1. Supabase → projet octopus-line-conseil → **SQL Editor** → New query.
2. Coller le contenu de `supabase/migrations/20261228090000_prenom_nom_source.sql`, puis **Run**.
3. Résultat attendu : « Success. No rows returned ».

## Étape 2. Google Sheet : le script (15 min)

1. Ouvrir le Google Sheet **Suivi prospection – Woilide NAGMAR**.
2. **Extensions → Apps Script**. Supprimer le contenu, coller `docs/activation/google-apps-script.gs`, enregistrer.
3. **Paramètres du projet** (roue dentée) → **Propriétés du script** → Ajouter :
   - Propriété : `WEBHOOK_SECRET`
   - Valeur : une longue phrase inventée, sans espace (au moins 30 caractères). La noter, elle sert à l'étape 3. Ne pas la donner à Claude.
4. Test : en haut, choisir la fonction **testContact**, puis **Exécuter**. Accepter les autorisations Google demandées (Sheets, Drive, accès externe).
   Résultat attendu : une piste « Société Test (fictive) » dans Suivi, un contact dans Contacts, et la colonne **Source** ajoutée. Supprimer ces deux lignes de test.
5. **Déployer → Nouveau déploiement** → type **Application Web** :
   - Exécuter en tant que : **Moi**
   - Qui a accès : **Tout le monde** (le mot de passe partagé protège l'accès)
   - Copier l'**URL de l'application Web** (elle se termine par `/exec`).
6. Purge RGPD : **Déclencheurs** (réveil) → Ajouter un déclencheur → fonction **purgerCandidats**, source « Déclencheur horaire », « Minuteur mensuel », le 1er du mois.

## Étape 3. Supabase : les réglages de la fonction (5 min)

Edge Functions → **Secrets** → Custom Secrets, ajouter :

| Nom | Valeur |
|---|---|
| `SHEET_WEBHOOK_URL` | l'URL `/exec` copiée à l'étape 2 |
| `SHEET_WEBHOOK_SECRET` | la même phrase que `WEBHOOK_SECRET` |

(`RESEND_API_KEY`, `CONTACT_NOTIFY_EMAIL` et `CONTACT_FROM` sont déjà en place depuis le 28/12.)

## Étape 4. Supabase : la nouvelle version de la fonction (5 min)

1. Edge Functions → **quick-worker** → onglet **Code**.
2. Remplacer tout le contenu de `index.ts` par `docs/activation/quick-worker-index.ts`.
3. **Deploy**.

## Étape 5. Le test de bout en bout (5 min)

1. Sur www.octopus-line-conseil.com, envoyer une demande de contact de test, puis une candidature avec un petit PDF.
2. Vérifier :
   - **Hotmail** : deux mails mis en forme, avec un bouton « Répondre » et un bouton « Télécharger le CV ».
   - **Suivi prospection** : la piste apparaît dans les Relances (statut « À répondre », échéance J+2, source renseignée).
   - **Onglet Candidats** et dossier Drive **Octopus · Candidatures** : la candidature et le CV.
   - **Supabase → quick-worker → Logs** : aucune ligne « ALERTE ».
3. Supprimer les lignes et le fichier de test.

## Retour arrière

- Fonction : recoller la version précédente dans quick-worker (historique GitHub) et redéployer.
- Google Sheet : supprimer les secrets `SHEET_WEBHOOK_*` dans Supabase ; plus rien n'est écrit.
- Les colonnes ajoutées en base sont facultatives et peuvent rester.

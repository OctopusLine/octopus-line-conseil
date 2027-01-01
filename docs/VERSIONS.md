# Versions en production — octopus-line-conseil.com

Chaque mise en production correspond à un commit de la branche `main`.
Pour revenir en arrière :
- **Le plus rapide (1 minute)** : Vercel → projet octopus-line-conseil → Deployments → choisir une version « Production » précédente → « Instant Rollback ».
- **Par le code** : remettre `main` sur le commit voulu (demander à Claude, avec le numéro ci-dessous).

| Date | Commit | Contenu |
|---|---|---|
| 21/12/2026 | aae06c2 | Bloc « Avant la technique, la bascule » |
| 21/12/2026 | d9aa531 | Escalier IA 8 marches cliquable, quiz « Gouvernance & organisation » |
| 21/12/2026 | 642ae7c | Références anonymisées, délais cohérents, cabinet à taille humaine, lettre de mission |
| 21/12/2026 | cefc3cf | Réseau (libellé du CV) |
| 21/12/2026 | 9f6d672 | Boutons unifiés (contact / quiz) |
| 21/12/2026 | (ce commit) | Accueil moins technique, « Management de transition », « dès le premier jour de mission », espace dans Octopus Line Conseil |
| 21/12/2026 | (ce commit) | Diagnostic flash : entretiens et ateliers IT et métiers, restitution en comité de direction |
| 21/12/2026 | (ce commit) | Situations : fusion-acquisition, LBO ou carve-out ; retournement |
| 21/12/2026 | (ce commit) | Cartographie du SI, remplacement immédiat, regard objectif et externe |
| 21/12/2026 | (ce commit) | Haut de page : business partner SI, vision 360° |
| 22/12/2026 | (ce commit) | IA : chiffre Bain 5 % / 25 %, consultation du CSE |
| 22/12/2026 | (ce commit) | Redonner du sens avant de déployer ; premier rendez-vous en 4 temps ; FAQ |
| 22/12/2026 | (ce commit) | Quiz : coordonnées obligatoires avant de commencer (e-mail pro, téléphone, fonction, effectif), consentement décoché par défaut |
| 23/12/2026 | (ce commit) | Anti-robot Cloudflare Turnstile (invisible) côté site sur quiz, contact et candidature ; inactif tant que TURNSTILE_SECRET_KEY n est pas réglée dans Supabase |
| 23/12/2026 | (Supabase) | Fonction quick-worker redéployée avec Turnstile + secret TURNSTILE_SECRET_KEY réglé : anti-robot actif, test réel validé (fiche reçue 10 h 09). Retour arrière : supprimer le secret. |
| 23/12/2026 | (ce commit) | Page /formation (lien pied de page) et quiz étudiants /quiz-ibm634/ (noindex), à retirer après le 31/01/2027 |
| 23/12/2026 | (ce commit) | Quiz IBM 634 : surnom local, envoi anonyme facultatif (Turnstile), page #classe (moyennes dès 5 envois), jeu « Choisir une solution » (#choix), mentions légales quiz |
| 23/12/2026 | (ce commit) | Quiz #classe : garde la dernière moyenne si une actualisation échoue |
| 23/12/2026 | (ce commit) | Page Formation (formation phare IA, Entreprises, Enseignement) et nouvelle page Méthode (/methode), liens depuis l'accueil et le pied de page |
| 23/12/2026 | (ce commit) | Formation : éventail de cartes cliquable ; lien Formation dans le menu (ordinateur et téléphone) |
| 23/12/2026 | (ce commit) | Formation : libellés de l'éventail en clair, blocs « Pour qui ? » et « Formats » |
| 23/12/2026 | (ce commit) | Éventail : ordre IA → Écoles, symboles (joker IA, pique, cœur, carreau, trèfle), couleurs alternées, offre éclairée dans la couleur de la carte, COMEX / CODIR |
| 23/12/2026 | 0a39f94 | Formation : bandeau IA, cybersécurité, Green IT et conformité |
| 23/12/2026 | 2d366df | Formation : bloc « L’actualité entre en classe » (85 %, 2 jours, 4,4 %) |
| 23/12/2026 | 6c5a39b | Formation : vignettes du support dans « L’actualité entre en classe » |
| 23/12/2026 | 8dcbb4b | Formation : les trois cartes avec vignettes remontées en haut de page |
| 23/12/2026 | 66c1c92 | Relecture : typographie, NIS2, Data Hub, guillemets, éventail sur téléphone, mentions légales (diagnostic, Cloudflare), « Un temps de recul », majuscules |
| 23/12/2026 | 9a4a2c1 | Menu et étiquette de section : « IA & INNOVATION » devient « IA & DATA » (titre et carte CAIO inchangés) |
| 24/12/2026 | 35c1181 | Formation : vignette IA dans le nouveau style BD (robot qui tend un document dans un open space) |
| 24/12/2026 | b1c9dcc | Formation : vignettes Cybersécurité (bureau à l'arrêt après l'attaque de l'éditeur) et Green IT (reconditionnement en salle serveurs) dans le nouveau style BD |
| 24/12/2026 | 494194d | Accueil : offre DSI à temps partagé et comparatif transition / temps partagé (sans prix affiché) |
| 24/12/2026 | 4c73aa1 | Accueil : boutons de prise de rendez-vous Calendly (contact et temps partagé) |
| 24/12/2026 | b0a425e | Menu : bouton Rendez-vous (ordinateur, pages d'offre) et entrée dans le menu téléphone |
| 24/12/2026 | 70c0e65 | Fond du site en bleu nuit adouci (variante M), cartes accordées. Retour arrière possible vers ac76e97 (noir bleuté) |
| 24/12/2026 | 15a448a | Page locale DSI à Nice et Sophia Antipolis (/dsi-nice-sophia-antipolis), lien en pied de page |
| 24/12/2026 | 62b9677 | Page Nice et Sophia Antipolis : titre « de transition ou à temps partagé », Monaco dans la ligne du haut, titre Google DSI de transition et à temps partagé (FR et EN) |
| 24/12/2026 | 1b7a935 | Page Nice et Sophia Antipolis : bloc « Mes services » (6 offres cliquables) et formulaire de contact sur la page (rendez-vous, formulaire, téléphone) |
| 24/12/2026 | 71423c2 | Pages d'offre (Nice, DSI de transition, IA et cybersécurité) au style de l'accueil : police Inter, fond quadrillé en haut, bandes alternées, menu fixe |
| 24/12/2026 | 678af7b | Page Actualités (/actualites), veille du mois : première actualité ISO 42001 ; liens menu, menu téléphone et pied de page. Retour arrière possible vers d4b89a0 |
| 24/12/2026 | 24fb334 | Escalier IA en trois zones encadrées (Subir, Décider, Piloter / React, Decide, Lead), libellés en gras, bouton « Passer la bascule » vers Calendly. Retour arrière possible vers 87d8895 |
| 24/12/2026 | 98d23bb | Actualités : 3 publications (nouveaux modèles Claude et ChatGPT, loi NIS2 adoptée, guide ISO 42001). Retour arrière possible vers 7165ae1 |
| 25/12/2026 | 92b7d4e | Actualités : ajout AI Act (omnibus), lecture cyber renforcée sur les nouveaux modèles. Retour arrière possible vers 03eccf4 |
| 25/12/2026 | 0102e54 | Page Nice : bloc « La veille du mois » (3 dernières actualités, source cliquable). Page Actualités : source cliquable. Retour arrière possible vers 12e2491 |
| 25/12/2026 | f2d071a | Quiz IBM634 : ajout du jeu « Cybersécurité : vrai ou faux ? » (#cyber, QR de la slide 37), hors moyenne de la classe. Retour arrière possible vers d6b0e32 |
| 25/12/2026 | e6c8885 | Section IA : ajout « Dépendances & exposition cyber » (Diagnostic IA) et « Continuité & compétences IA » (Stratégie IA), FR/EN. Retour arrière possible vers 95241bc |
| 25/12/2026 | e5cbb68 | Actualités : incident d'agents IA chez OpenAI (gouvernance des agents), en tête de /actualites et de la veille page Nice. Retour arrière possible vers 640695a |
| 25/12/2026 | 04182a2 | Schéma directeur et cybersécurité : 4e volet dans chaque cadre (IA, cyber et conformité intégrées ; coûts et dépendances fournisseurs ; fournisseurs et shadow IT ; sensibilisation), relecture FR/EN. Retour arrière possible vers d243d0d |
| 25/12/2026 | 624f67d | robots.txt, sitemap.xml (9 pages publiques, sans le quiz) et .well-known/security.txt. Retour arrière possible vers c8e5ffd |
| 27/12/2026 | 505398f | Formulaires (contact, page Nice, candidature, diagnostic) : contrôle des e-mails côté navigateur (format, jetables, fictives, domaine sans e-mail via DNS Cloudflare, suggestion de correction) ; mention RGPD ajoutée. Retour arrière possible vers 1cb3343 |
| 28/12/2026 | e4d38a0 | Accueil : FAQ « L'IA en entreprise » (7 questions FR/EN, balisage FAQPage) ; actualités Gartner tendances 2027 et aéroport Nice Côte d'Azur (communiqué du 24/12). Retour arrière possible vers 3f2a6bd |
| 28/12/2026 | 026b04e | Corrections relecture : en-tête (badge et téléphone masqués sous 1180 px, menu burger sous 1024 px), lien FORMATION traduit, titre de /diagnostic, espaces insécables FAQ, actualités (source LMI, DORA, URL ActuIA). Retour arrière possible vers e4d38a0 |
| 28/12/2026 | b894e43 | Formation : vignette « Intelligence artificielle » sans robot (collaboratrice et assistants IA). Retour arrière possible vers c604390 |
| 28/12/2026 | 6d19828 | Formulaires contact et « Nous rejoindre » : prénom et nom séparés, contrôle de chaque champ (lettres, accents, tiret, apostrophe), mise en page 3 et 4 colonnes. Retour arrière possible vers b894e43 |
| 28/12/2026 | 2f11258 | Formulaires : provenance du visiteur (LinkedIn, Google, e-mail, accès direct, utm) et prénom/nom envoyés séparément ; prépare le branchement vers Suivi prospection (fonction, script Google et guide dans docs/activation, non activés). Retour arrière possible vers 53a92dc |
| 29/12/2026 | ef6c752 | Accueil : bandeau de 4 résultats chiffrés sous l'en-tête. Nouvelle page offre /schema-directeur (2 références anonymisées), liens depuis le menu, la section Schéma directeur et la page Nice. Page Nice : « Diagnostic et schéma directeur » et « Direction de programme ». Retour arrière possible vers 4768057 |
| 01/01/2027 | 338cc14 | Escalier de l'IA : « Freiner » reformulé (l'AI Act s'applique déjà), chaîne de valeur en 4 jalons sous l'escalier. Source de la fonction contact à jour (plusieurs destinataires, déjà déployée dans Supabase le 29/12). Retour arrière possible vers ef6c752 |

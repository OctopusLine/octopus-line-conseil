/**
 * Script Google rattaché au Google Sheet « Suivi prospection – Woilide NAGMAR ».
 * Reçoit les formulaires du site (via la fonction Supabase) et les range :
 *   - demande de contact → une piste dans « Suivi » + une ligne dans « Contacts » ;
 *   - candidature        → une ligne dans « Candidats » + le CV copié dans le dossier Drive « Octopus · Candidatures ».
 *
 * Installation : Extensions → Apps Script, coller ce fichier, puis suivre docs/activation/GUIDE.md.
 * Le mot de passe partagé se règle dans Paramètres du projet → Propriétés du script → WEBHOOK_SECRET
 * (jamais dans ce fichier).
 */

const SUIVI = "Suivi";            // A:L existantes + M « Source »
const CONTACTS = "Contacts";      // A:J existantes + K « Source »
const CANDIDATS = "Candidats";    // créé automatiquement
const DOSSIER_CV = "Octopus · Candidatures";
const CANDIDATS_ENTETES = ["Date", "Prénom", "Nom", "Profil", "TJM souhaité", "Disponibilité", "Situation",
  "E-mail", "Téléphone", "Lien profil", "CV (Drive)", "Résumé", "Source", "Statut", "Notes"];
const CONSERVATION_CANDIDATS_MOIS = 24; // promesse du formulaire : 2 ans

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const secret = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    if (!secret || d.secret !== secret) return reponse({ ok: false, error: "secret" });
    lock.waitLock(20000);
    const ss = SpreadsheetApp.getActive();
    preparer(ss);
    const source = [d.source, d.via].filter(String).join(" · via ");
    const aujourdhui = Utilities.formatDate(new Date(), "Europe/Paris", "yyyy-MM-dd");

    if (d.kind === "contact") {
      const echeance = Utilities.formatDate(new Date(Date.now() + 2 * 864e5), "Europe/Paris", "yyyy-MM-dd");
      const situation = (String(d.message || "").match(/^\[([^\]]+)\]/) || [])[1] || "";
      const notes = [
        situation && "Situation / délai : " + situation,
        "Téléphone : " + (d.phone || "—"),
        "E-mail : " + (d.email || "—"),
        String(d.message || "").replace(/^\[[^\]]+\]\n?/, "").trim(),
      ].filter(String).join("\n");
      ajouter(ss.getSheetByName(SUIVI), [
        d.company || "",                                        // Entreprise / cabinet
        situation.split(" · ")[0] || "Demande de contact",       // Poste / mission
        "À répondre",                                            // Statut
        "Rappeler sous 48 h",                                     // Prochaine action
        echeance,                                                // Échéance
        "Mission",                                               // Type
        [nomComplet(d), d.role].filter(String).join(" – "),      // Contact
        "Demande reçue via le formulaire",                       // Dernière action
        aujourdhui,                                              // Date
        "",                                                      // CV envoyé
        "",                                                      // Lieu
        notes,                                                   // Notes
        source,                                                  // Source
      ]);
      ajouter(ss.getSheetByName(CONTACTS), [
        d.first_name || "", d.last_name || d.name || "", d.company || "", d.role || "", d.email || "",
        "Prospect site", "", "", "", "Demande du " + aujourdhui, source,
      ]);
      return reponse({ ok: true });
    }

    if (d.kind === "candidature") {
      let lienCv = "";
      if (d.cv_url) {
        try {
          const blob = UrlFetchApp.fetch(d.cv_url).getBlob();
          const nom = [aujourdhui, nomComplet(d), d.profile].filter(String).join(" - ").replace(/[\\/:*?"<>|]/g, " ");
          blob.setName(nom + "." + (d.cv_ext || "pdf"));
          lienCv = dossier().createFile(blob).getUrl();
        } catch (err) {
          lienCv = "CV non copié (" + err.message + ") : voir Supabase";
        }
      }
      ajouter(ss.getSheetByName(CANDIDATS), [
        aujourdhui, d.first_name || "", d.last_name || d.name || "", d.profile || "", d.daily_rate || "",
        d.availability || "", d.status || "", d.email || "", d.phone || "", d.profile_url || "", lienCv,
        d.summary || "", source, "Nouveau", "",
      ]);
      return reponse({ ok: true });
    }
    return reponse({ ok: false, error: "kind" });
  } catch (err) {
    return reponse({ ok: false, error: String(err && err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (_) { /* rien */ }
  }
}

/** Ajoute la colonne Source et l'onglet Candidats s'ils manquent. Sans effet s'ils existent déjà. */
function preparer(ss) {
  const suivi = ss.getSheetByName(SUIVI);
  if (suivi.getRange("M1").getValue() !== "Source") suivi.getRange("M1").setValue("Source").setFontWeight("bold");
  const contacts = ss.getSheetByName(CONTACTS);
  if (contacts.getRange("K1").getValue() !== "Source") contacts.getRange("K1").setValue("Source").setFontWeight("bold");
  if (!ss.getSheetByName(CANDIDATS)) {
    const c = ss.insertSheet(CANDIDATS);
    c.getRange(1, 1, 1, CANDIDATS_ENTETES.length).setValues([CANDIDATS_ENTETES]).setFontWeight("bold");
    c.setFrozenRows(1);
  }
}

/** Écrit sur la première ligne vide après la dernière ligne remplie (même logique que l'application). */
function ajouter(feuille, valeurs) {
  const ligne = feuille.getLastRow() + 1;
  feuille.getRange(ligne, 1, 1, valeurs.length).setValues([valeurs]);
}

function nomComplet(d) {
  return [d.first_name, d.last_name].filter(String).join(" ") || d.name || "";
}

function dossier() {
  const it = DriveApp.getFoldersByName(DOSSIER_CV);
  return it.hasNext() ? it.next() : DriveApp.createFolder(DOSSIER_CV);
}

function reponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Purge RGPD : supprime les candidatures de plus de 2 ans dans l'onglet Candidats,
 * et met leur CV à la corbeille du Drive. À lancer chaque mois (déclencheur horaire, voir le guide).
 */
function purgerCandidats() {
  const feuille = SpreadsheetApp.getActive().getSheetByName(CANDIDATS);
  if (!feuille || feuille.getLastRow() < 2) return;
  const limite = new Date(); limite.setMonth(limite.getMonth() - CONSERVATION_CANDIDATS_MOIS);
  const donnees = feuille.getRange(2, 1, feuille.getLastRow() - 1, CANDIDATS_ENTETES.length).getValues();
  for (let i = donnees.length - 1; i >= 0; i--) {
    const date = new Date(donnees[i][0]);
    if (isNaN(date) || date >= limite) continue;
    const lien = String(donnees[i][10] || "");
    const id = (lien.match(/[-\w]{25,}/) || [])[0];
    if (id) { try { DriveApp.getFileById(id).setTrashed(true); } catch (_) { /* déjà supprimé */ } }
    feuille.deleteRow(i + 2);
  }
}

/** Test sans le site : Exécuter → testContact, puis vérifier les onglets (et supprimer les lignes de test). */
function testContact() {
  const secret = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
  const r = doPost({ postData: { contents: JSON.stringify({
    secret, kind: "contact", first_name: "Test", last_name: "Fictif", company: "Société Test (fictive)",
    role: "DSI", email: "test@example.com", phone: "+33600000000",
    message: "[IA & transformation · Dans le mois]\nTest technique, à supprimer.", source: "Site Octopus Line Conseil", via: "Test" }) } });
  Logger.log(r.getContent());
}

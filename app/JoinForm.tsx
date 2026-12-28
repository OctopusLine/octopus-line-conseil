"use client";

// Formulaire « Nous rejoindre » : candidatures au réseau de managers de transition.
// Même fonction serveur que le formulaire de contact, avec type = "candidature".
// Pas de dépôt de CV : un lien (LinkedIn, Drive, Dropbox) suffit, ce qui limite les données stockées.

import { useRef, useState } from "react";
import { AVAILABILITY, STATUSES, PROFILES, CANDIDATE_LIMITS, CV_MAX_BYTES, CV_TYPES, isValidEmail, isValidProfileUrl, normalizePhone, isValidPersonName } from "../supabase/functions/_shared/validate";

type Lang = "fr" | "en";
type Status = { kind: "ok" | "error"; text: string; mailto?: string } | null;

import { getTurnstileToken } from "./turnstile";
import { getVia } from "./provenance";
import { checkEmail, EmailInput } from "./emailCheck";
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "https://dgsibkgqxxxhywlxbdpm.supabase.co/functions/v1/quick-worker";
const STATUS_EN: Record<string, string> = { "Indépendant (société)": "Self-employed (company)", "Portage salarial": "Umbrella company", "Salarié en poste": "Currently employed", "En recherche / fin de contrat": "Looking / end of contract", Autre: "Other" };
const TJM = [...Array.from({ length: 9 }, (_, i) => `${(600 + i * 100).toLocaleString("fr-FR").replace(/\u202f|\s/g, " ")} à ${(700 + i * 100).toLocaleString("fr-FR").replace(/\u202f|\s/g, " ")} €`), "Plus de 1 500 €", "À discuter"];
const TJM_EN: Record<string, string> = { "Plus de 1 500 €": "Over €1,500", "À discuter": "To be discussed" };
const AVAIL_EN: Record<string, string> = { "Immédiate": "Immediate", "Sous 1 mois": "Within 1 month", "Sous 3 mois": "Within 3 months", "À préciser": "To be confirmed" };
const PROFILE_EN: Record<string, string> = { "DSI / CIO": "CIO", CTO: "CTO", CAIO: "CAIO", "RSSI / CISO": "CISO", "Directeur de programme": "Programme director", "Chef de projet": "Project manager", Architecte: "Architect", Autre: "Other" };
const field = { padding: "12px", borderRadius: "8px", border: "1px solid rgba(111,211,189,0.2)", background: "#18283A", color: "white", width: "100%" } as const;
const fallbackAddress = () => ["contact", ["octopus-line-conseil", "com"].join(".")].join("@");

function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}

export default function JoinForm({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const statusRef = useRef<HTMLDivElement>(null);
  const [profile, setProfile] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  const show = (s: Status) => { setStatus(s); requestAnimationFrame(() => statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })); };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const first = get("first_name"), last = get("last_name"), name = `${first} ${last}`.trim(), email = get("email"), url = get("profile_url"), rawPhone = get("phone");
    const file = f.get("cv") instanceof File && (f.get("cv") as File).size > 0 ? (f.get("cv") as File) : null;
    const phone = rawPhone ? normalizePhone(rawPhone) : "";
    const missing: string[] = [];
    if (!isValidPersonName(first)) missing.push(fr ? "prénom" : "first name");
    if (!isValidPersonName(last)) missing.push(fr ? "nom" : "last name");
    if (!isValidEmail(email)) missing.push(fr ? "e-mail valide" : "valid email");
    if (!get("profile")) missing.push(fr ? "profil" : "profile");
    if (rawPhone && !phone) missing.push(fr ? "téléphone valide" : "valid phone");
    if (file && (!CV_TYPES[file.type] || file.size > CV_MAX_BYTES)) missing.push(fr ? "CV au format PDF ou Word (.docx), 4 Mo maximum" : "CV as PDF or Word (.docx), 4 MB max");
    if (url ? !isValidProfileUrl(url) : !file) missing.push(fr ? "un CV joint ou un lien de profil en https" : "an attached CV or an https profile link");
    if (f.get("consent") !== "on") missing.push(fr ? "consentement" : "consent");
    if (missing.length) return show({ kind: "error", text: (fr ? "Merci de compléter : " : "Please complete: ") + missing.join(", ") + "." });

    const payload = { type: "candidature", name, first_name: first, last_name: last, source: "Site Octopus Line Conseil", via: getVia(), email, phone: rawPhone, profile: get("profile"), profile_other: get("profile_other"),
      daily_rate: get("daily_rate"), availability: get("availability"), status: get("status"), summary: get("summary"), profile_url: url, consent: true, website: get("website"), turnstile: "",
      cv: undefined as undefined | { type: string; data: string } };
    setSending(true);
    const emailErr = await checkEmail(email, fr);
    if (emailErr) { setSending(false); return show({ kind: "error", text: emailErr }); }
    try {
      if (file) payload.cv = { type: file.type, data: await toBase64(file) };
      payload.turnstile = await getTurnstileToken("candidature");
      const res = await fetch(ENDPOINT, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      if (res.ok) {
        (e.target as HTMLFormElement).reset(); setProfile("");
        show({ kind: "ok", text: fr ? `Merci ${first}, votre profil a bien été reçu. Nous revenons vers vous si une mission correspond.` : `Thank you ${first}, your profile has been received. We will be in touch if an assignment matches.` });
      } else if (res.status === 429) {
        show({ kind: "error", text: fr ? "Trop de demandes depuis votre connexion. Merci de réessayer dans une heure." : "Too many requests. Please try again in an hour." });
      } else if (res.status === 403) {
        show({ kind: "error", text: fr ? "La vérification anti-robot a échoué. Merci de recharger la page et de réessayer." : "The anti-bot check failed. Please reload the page and try again." });
      } else if (res.status === 422) {
        show({ kind: "error", text: fr ? "Certains champs ne sont pas valides. Merci de les vérifier." : "Some fields are not valid. Please check them." });
      } else { throw new Error("server"); }
    } catch {
      const body = [`Nom : ${name}`, `Profil : ${get("profile")} ${get("profile_other")}`.trim(), `TJM : ${get("daily_rate")}`, `Disponibilité : ${get("availability")}`, `Situation : ${get("status")}`, `Lien : ${url}`, "", get("summary")].join("\n");
      show({ kind: "error", text: fr ? "L'envoi n'a pas abouti. Vous pouvez nous écrire directement :" : "Sending failed. You can email us directly:",
        mailto: `mailto:${fallbackAddress()}?subject=${encodeURIComponent("Candidature réseau : " + name)}&body=${encodeURIComponent(body)}` });
    } finally { setSending(false); }
  }

  const label = (t: string) => <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.55)", marginBottom: "5px", display: "block" }}>{t}</span>;

  return (
    <form onSubmit={onSubmit} noValidate>
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: "1px", height: "1px", overflow: "hidden" }}>
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: "12px" }}>
        <label>{label(fr ? "Prénom *" : "First name *")}<input name="first_name" required maxLength={60} autoComplete="given-name" style={field} /></label>
        <label>{label(fr ? "Nom *" : "Last name *")}<input name="last_name" required maxLength={60} autoComplete="family-name" style={field} /></label>
        <label>{label(fr ? "E-mail *" : "Email *")}<EmailInput fr={fr} maxLength={CANDIDATE_LIMITS.email} style={field} /></label>
        <label>{label(fr ? "Téléphone" : "Phone")}<input name="phone" type="tel" maxLength={25} autoComplete="tel" style={field} /></label>
        <label>{label(fr ? "Profil *" : "Profile *")}
          <select name="profile" value={profile} onChange={(e) => setProfile(e.target.value)} style={field}>
            <option value="">{fr ? "— Choisir —" : "— Select —"}</option>
            {PROFILES.map((p) => <option key={p} value={p}>{fr ? p : PROFILE_EN[p]}</option>)}
          </select>
        </label>
        {profile === "Autre" && <label>{label(fr ? "Précisez" : "Specify")}<input name="profile_other" maxLength={CANDIDATE_LIMITS.profile} style={field} /></label>}
        <label>{label(fr ? "TJM souhaité" : "Expected daily rate")}
          <select name="daily_rate" defaultValue="" style={field}>
            <option value="">{fr ? "— Choisir —" : "— Select —"}</option>
            {TJM.map((t) => <option key={t} value={t}>{fr ? t : (TJM_EN[t] ?? t.replace(/^([\d ]+) à ([\d ]+) €$/, (_m, a, b) => `€${a.replace(/ /g, ",")}–${b.replace(/ /g, ",")}`))}</option>)}
          </select>
        </label>
        <label>{label(fr ? "Situation" : "Status")}
          <select name="status" defaultValue="" style={field}>
            <option value="">{fr ? "— Choisir —" : "— Select —"}</option>
            {STATUSES.map((a) => <option key={a} value={a}>{fr ? a : STATUS_EN[a]}</option>)}
          </select>
        </label>
        <label>{label(fr ? "Disponibilité" : "Availability")}
          <select name="availability" defaultValue="" style={field}>
            <option value="">{fr ? "— Choisir —" : "— Select —"}</option>
            {AVAILABILITY.map((a) => <option key={a} value={a}>{fr ? a : AVAIL_EN[a]}</option>)}
          </select>
        </label>
      </div>
      <div style={{ marginTop: "12px", padding: "14px", border: "1px dashed rgba(111,211,189,0.35)", borderRadius: "10px", background: "rgba(111,211,189,0.04)" }}>
        <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#6fd3bd", marginBottom: "4px" }}>{fr ? "Votre CV * : joignez le fichier ou donnez un lien" : "Your CV *: attach the file or share a link"}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "12px", marginTop: "8px" }}>
          <label>{label(fr ? "Fichier PDF ou Word (.docx), 4 Mo maximum" : "PDF or Word (.docx) file, 4 MB max")}
            <input name="cv" type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" style={{ ...field, padding: "9px" }} />
          </label>
          <label>{label(fr ? "Ou lien : LinkedIn, Google Drive, Dropbox…" : "Or link: LinkedIn, Google Drive, Dropbox…")}
            <input name="profile_url" type="url" maxLength={CANDIDATE_LIMITS.link} placeholder="https://www.linkedin.com/in/…" style={field} />
          </label>
        </div>
      </div>
      <label style={{ display: "block", marginTop: "12px" }}>{label(fr ? "Résumé de profil (facultatif)" : "Profile summary (optional)")}
        <textarea name="summary" maxLength={CANDIDATE_LIMITS.summary} placeholder={fr ? "Missions, secteurs, ERP, cybersécurité, IA, management de transition…" : "Assignments, sectors, ERP, cybersecurity, AI, interim leadership…"} style={{ ...field, minHeight: "110px", resize: "vertical" }} />
      </label>
      <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", marginTop: "12px", fontSize: "0.78rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.6, cursor: "pointer" }}>
        <input type="checkbox" name="consent" style={{ marginTop: "4px" }} />
        <span>{fr ? "J'accepte que mes informations soient conservées 2 ans pour me proposer des missions. " : "I agree that my information will be kept for 2 years to offer me assignments. "}
          <a href="/mentions-legales" style={{ color: "#6fd3bd" }}>{fr ? "Mentions légales" : "Legal notice"}</a> *</span>
      </label>
      <button className="btn-primary" type="submit" disabled={sending} style={{ marginTop: "16px", opacity: sending ? 0.7 : 1 }}>
        {sending ? (fr ? "Envoi en cours…" : "Sending…") : (fr ? "Envoyer mon profil →" : "Submit my profile →")}
      </button>
      <div ref={statusRef} role="status" aria-live="polite" style={{ marginTop: "12px", minHeight: "1.5em" }}>
        {status && (
          <div style={{ padding: "12px 14px", borderRadius: "10px", fontSize: "0.9rem", lineHeight: 1.6,
            background: status.kind === "ok" ? "rgba(111,211,189,0.12)" : "rgba(255,107,107,0.12)",
            border: `1px solid ${status.kind === "ok" ? "rgba(111,211,189,0.5)" : "rgba(255,107,107,0.5)"}` }}>
            {status.text}{" "}
            {status.mailto && <a href={status.mailto} style={{ color: "#6fd3bd", fontWeight: 700 }}>{fr ? "Ouvrir un e-mail pré-rempli" : "Open a pre-filled email"}</a>}
          </div>
        )}
      </div>
    </form>
  );
}

"use client";

// Formulaire de contact. Toute la logique est ici, dans un fichier séparé de la page.
// Envoi vers la fonction serveur Supabase « contact » (adresse publique, sans clé) :
//   NEXT_PUBLIC_CONTACT_ENDPOINT = https://<projet>.supabase.co/functions/v1/contact

import { useRef, useState } from "react";
import { ROLES, LIMITS, isValidEmail, normalizePhone, isValidPersonName } from "../supabase/functions/_shared/validate";

type Lang = "fr" | "en";
type Status = { kind: "ok" | "error" | "info"; text: string; mailto?: string } | null;

import { getTurnstileToken } from "./turnstile";
import { getVia } from "./provenance";
import { checkEmail, EmailInput } from "./emailCheck";
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "https://dgsibkgqxxxhywlxbdpm.supabase.co/functions/v1/quick-worker";

const ROLE_EN: Record<string, string> = { "Direction générale": "Executive management", DSI: "CIO", RSSI: "CISO", DPO: "DPO", DAF: "CFO", Autre: "Other" };

const field = { padding: "14px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", background: "#18283A", color: "white", width: "100%" } as const;

// Adresse de secours assemblée ici, jamais écrite telle quelle dans la page.
const fallbackAddress = () => ["contact", ["octopus-line-conseil", "com"].join(".")].join("@");

export default function ContactForm({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const statusRef = useRef<HTMLDivElement>(null);
  const [role, setRole] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  const show = (s: Status) => {
    setStatus(s);
    requestAnimationFrame(() => statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();

    const first = get("first_name"), last = get("last_name"), name = `${first} ${last}`.trim(), email = get("email"), company = get("company");
    const phone = normalizePhone(get("phone"));
    const consent = f.get("consent") === "on";
    const missing: string[] = [];
    if (!isValidPersonName(first)) missing.push(fr ? "prénom" : "first name");
    if (!isValidPersonName(last)) missing.push(fr ? "nom" : "last name");
    if (company.length < 2) missing.push(fr ? "entreprise" : "company");
    if (!isValidEmail(email)) missing.push(fr ? "e-mail professionnel valide" : "valid business email");
    if (!phone) missing.push(fr ? "téléphone valide" : "valid phone number");
    if (!consent) missing.push(fr ? "consentement" : "consent");
    if (missing.length) return show({ kind: "error", text: (fr ? "Merci de compléter : " : "Please complete: ") + missing.join(", ") + "." });

    const extra = [get("situation"), get("timeline")].filter(Boolean).join(" · ");
    const message = [extra && `[${extra}]`, get("message")].filter(Boolean).join("\n").slice(0, LIMITS.message);
    const payload = {
      name, first_name: first, last_name: last, source: "Site Octopus Line Conseil", via: getVia(),
      email, phone, company, role: get("role"), role_other: get("role_other"),
      message, consent: true, website: get("website"), turnstile: "",
    };

    setSending(true);
    const emailErr = await checkEmail(email, fr);
    if (emailErr) { setSending(false); return show({ kind: "error", text: emailErr }); }
    try {
      if (!ENDPOINT) throw new Error("endpoint");
      payload.turnstile = await getTurnstileToken("contact");
      const res = await fetch(ENDPOINT, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      if (res.ok) {
        (e.target as HTMLFormElement).reset(); setRole("");
        show({ kind: "ok", text: fr ? `Merci ${first}, nous vous recontactons sous deux jours ouvrés.` : `Thank you ${first}, we will get back to you within two business days.` });
      } else if (res.status === 429) {
        show({ kind: "error", text: fr ? "Trop de demandes depuis votre connexion. Merci de réessayer dans une heure." : "Too many requests from your connection. Please try again in an hour." });
      } else if (res.status === 403) {
        show({ kind: "error", text: fr ? "La vérification anti-robot a échoué. Merci de recharger la page et de réessayer." : "The anti-bot check failed. Please reload the page and try again." });
      } else if (res.status === 422) {
        show({ kind: "error", text: fr ? "Certains champs ne sont pas valides. Merci de les vérifier." : "Some fields are not valid. Please check them." });
      } else {
        throw new Error("server");
      }
    } catch {
      const body = [`Nom : ${name}`, `Fonction : ${get("role")} ${get("role_other")}`.trim(), `Entreprise : ${company}`, `Téléphone : ${phone}`, "", message].join("\n");
      const mailto = `mailto:${fallbackAddress()}?subject=${encodeURIComponent("Demande de contact : " + company)}&body=${encodeURIComponent(body)}`;
      show({ kind: "error", text: fr ? "L'envoi n'a pas abouti. Vous pouvez nous écrire directement :" : "Sending failed. You can email us directly:", mailto });
    } finally {
      setSending(false);
    }
  }

  const label = (t: string) => <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.55)", marginBottom: "6px", display: "block" }}>{t}</span>;

  return (
    <form onSubmit={onSubmit} noValidate>
      {/* Piège à robots : invisible pour un humain */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: "1px", height: "1px", overflow: "hidden" }}>
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "14px" }}>
        <label>{label(fr ? "Prénom *" : "First name *")}<input name="first_name" required maxLength={60} autoComplete="given-name" style={field} /></label>
        <label>{label(fr ? "Nom *" : "Last name *")}<input name="last_name" required maxLength={60} autoComplete="family-name" style={field} /></label>
        <label>{label(fr ? "Fonction" : "Role")}
          <select name="role" value={role} onChange={(e) => setRole(e.target.value)} style={field}>
            <option value="">{fr ? "— Choisir —" : "— Select —"}</option>
            {ROLES.map((r) => <option key={r} value={r}>{fr ? r : ROLE_EN[r]}</option>)}
          </select>
        </label>
        {role === "Autre" && <label>{label(fr ? "Précisez votre fonction" : "Specify your role")}<input name="role_other" maxLength={LIMITS.role} style={field} /></label>}
        <label>{label(fr ? "Entreprise *" : "Company *")}<input name="company" required maxLength={LIMITS.company} autoComplete="organization" style={field} /></label>
        <label>{label(fr ? "E-mail professionnel *" : "Business email *")}<EmailInput fr={fr} maxLength={LIMITS.email} style={field} /></label>
        <label>{label(fr ? "Téléphone *" : "Phone *")}<input name="phone" type="tel" required maxLength={25} autoComplete="tel" placeholder="06 12 34 56 78" style={field} /></label>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "14px", marginTop: "14px" }}>
        <select name="situation" style={field} defaultValue="">
          <option value="">{fr ? "— Votre situation —" : "— Your situation —"}</option>
          <option>{fr ? "DSI de transition / vacance managériale" : "Interim CIO / leadership vacancy"}</option>
          <option>{fr ? "Gestion de crise SI" : "IT crisis management"}</option>
          <option>{fr ? "Cybersécurité & conformité" : "Cybersecurity & compliance"}</option>
          <option>{fr ? "Migration ERP / projet bloqué" : "ERP migration / blocked project"}</option>
          <option>{fr ? "IA & transformation" : "AI & transformation"}</option>
          <option>{fr ? "Post-fusion / M&A" : "Post-merger / M&A"}</option>
        </select>
        <select name="timeline" style={field} defaultValue="">
          <option value="">{fr ? "— Délai souhaité —" : "— Expected timeline —"}</option>
          <option>{fr ? "Urgence" : "Urgent"}</option>
          <option>{fr ? "Cette semaine" : "This week"}</option>
          <option>{fr ? "Dans le mois" : "Within the month"}</option>
          <option>{fr ? "À définir ensemble" : "To be defined"}</option>
        </select>
      </div>

      <textarea name="message" maxLength={1900} placeholder={fr ? "Votre contexte, en quelques lignes (facultatif)" : "Your context, in a few lines (optional)"} style={{ ...field, minHeight: "140px", marginTop: "14px", resize: "vertical" }} />

      <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", marginTop: "14px", fontSize: "0.8rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.6, cursor: "pointer" }}>
        <input type="checkbox" name="consent" required style={{ marginTop: "4px" }} />
        <span>{fr ? "J'accepte que mes informations soient utilisées pour être recontacté. " : "I agree that my information will be used to contact me. "}
          <a href="/mentions-legales" style={{ color: "#6fd3bd" }}>{fr ? "Mentions légales" : "Legal notice"}</a> *</span>
      </label>

      <button className="btn-primary" type="submit" disabled={sending} style={{ marginTop: "20px", opacity: sending ? 0.7 : 1 }}>
        {sending ? (fr ? "Envoi en cours…" : "Sending…") : (fr ? "Envoyer ma demande →" : "Send request →")}
      </button>

      <div ref={statusRef} role="status" aria-live="polite" style={{ marginTop: "14px", minHeight: "1.5em" }}>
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

// Fonction serveur Supabase « contact » (Deno).
// À déployer sans vérification de jeton, car le site n'embarque aucune clé :
//   supabase functions deploy contact --no-verify-jwt
//
// Secrets à régler dans Supabase (jamais dans le code) :
//   CONTACT_ORIGINS        origines autorisées, séparées par des virgules
//   CONTACT_SALT           sel aléatoire pour le hachage des adresses IP
//   RESEND_API_KEY         facultatif : notification par e-mail via Resend
//   CONTACT_NOTIFY_EMAIL   destinataire(s) de la notification, séparés par une virgule
//   CONTACT_FROM           facultatif : expéditeur validé dans Resend
//   CONTACT_WEBHOOK        facultatif : webhook Teams ou Slack
//   SHEET_WEBHOOK_URL      facultatif : adresse du script Google rattaché au Google Sheet « Suivi prospection »
//   SHEET_WEBHOOK_SECRET   facultatif : mot de passe partagé avec ce script (même valeur des deux côtés)
//   TURNSTILE_SECRET_KEY   clé secrète Cloudflare Turnstile : dès qu'elle est réglée,
//                          toute fiche sans jeton valide est refusée (403)
// SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY sont fournis automatiquement par Supabase.

import { createClient } from "npm:@supabase/supabase-js@2";
import { validateContact, validateCandidate, checkCv } from "../_shared/validate.ts";

const LIMIT_PER_HOUR = 5;

const escHtml = (v: unknown) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

/** Mail de notification aux couleurs du site : un tableau, un bouton, pas d'adresse interminable. */
function mailHtml(title: string, rows: [string, string][], note: string, button: { href: string; label: string } | null, footer: string): string {
  const tr = rows.map(([k, v]) => `<tr><td style="padding:8px 12px;color:#5b6b7a;font-size:13px;white-space:nowrap;vertical-align:top">${escHtml(k)}</td><td style="padding:8px 12px;color:#0f1b2a;font-size:14px">${escHtml(v)}</td></tr>`).join("");
  const btn = button ? `<p style="margin:22px 0 6px"><a href="${escHtml(button.href)}" style="display:inline-block;background:#6fd3bd;color:#0f1b2a;font-weight:700;text-decoration:none;padding:12px 22px;border-radius:8px">${escHtml(button.label)}</a></p>` : "";
  const msg = note ? `<div style="margin-top:18px;padding:14px;background:#f3f6f8;border-radius:8px;color:#0f1b2a;font-size:14px;white-space:pre-wrap">${escHtml(note)}</div>` : "";
  return `<!doctype html><html lang="fr"><body style="margin:0;background:#eef2f5;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:600px;margin:0 auto;padding:24px">
<div style="background:#0f1b2a;color:#fff;padding:16px 20px;border-radius:10px 10px 0 0;font-weight:700">Octopus Line <span style="color:#6fd3bd">Conseil</span></div>
<div style="background:#fff;padding:22px 20px;border-radius:0 0 10px 10px">
<h1 style="margin:0 0 14px;font-size:20px;color:#0f1b2a">${escHtml(title)}</h1>
<table style="border-collapse:collapse;width:100%">${tr}</table>${msg}${btn}
${footer ? `<p style="margin:10px 0 0;color:#5b6b7a;font-size:12px">${escHtml(footer)}</p>` : ""}
</div></div></body></html>`;
}

function cors(origin: string): HeadersInit {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

function json(body: unknown, status: number, origin: string): Response {
  return new Response(JSON.stringify(body), { status, headers: { ...cors(origin), "content-type": "application/json" } });
}

async function sha256(value: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function clientIp(req: Request): string {
  return (req.headers.get("cf-connecting-ip")
    ?? req.headers.get("x-real-ip")
    ?? (req.headers.get("x-forwarded-for") ?? "").split(",")[0]
    ?? "").trim() || "inconnue";
}

// Vérifie le jeton Cloudflare Turnstile auprès de Cloudflare. Échec ou panne = refus.
async function turnstileOk(secret: string, token: unknown, ip: string): Promise<boolean> {
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  const form = new FormData();
  form.append("secret", secret); form.append("response", token);
  if (ip && ip !== "inconnue") form.append("remoteip", ip);
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const j = await r.json() as { success?: boolean };
    return j.success === true;
  } catch { return false; }
}

Deno.serve(async (req) => {
  // Secrets relus à chaque appel : une modification dans Supabase s'applique tout de suite.
  const ORIGINS = (Deno.env.get("CONTACT_ORIGINS") ?? "").split(",").map((o) => o.trim().replace(/\/+$/, "")).filter(Boolean);
  const SALT = Deno.env.get("CONTACT_SALT") ?? "";
  const origin = req.headers.get("origin") ?? "";
  if (!ORIGINS.includes(origin)) return new Response("Forbidden", { status: 403 });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
  if (req.method !== "POST") return json({ ok: false, error: "method" }, 405, origin);
  if (!SALT) { console.error("contact: configuration incomplète"); return json({ ok: false, error: "server" }, 500, origin); }

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ ok: false, error: "format" }, 400, origin); }

  // Anti-robot : contrôlé avant toute lecture ou écriture en base.
  const TS_SECRET = Deno.env.get("TURNSTILE_SECRET_KEY") ?? "";
  if (TS_SECRET && !(await turnstileOk(TS_SECRET, body.turnstile, clientIp(req)))) {
    return json({ ok: false, error: "captcha" }, 403, origin);
  }

  const isCandidate = body.type === "candidature";

  // CV joint facultatif (candidatures) : { type, data } en base64, 4 Mo maximum, PDF ou DOCX.
  let cvBytes: Uint8Array | null = null, cvType = "", cvExt: string | null = null;
  const cv = body.cv as { type?: unknown; data?: unknown } | undefined;
  if (isCandidate && cv && typeof cv.data === "string" && typeof cv.type === "string") {
    try { cvBytes = Uint8Array.from(atob(cv.data), (c) => c.charCodeAt(0)); } catch { cvBytes = null; }
    cvType = cv.type;
    cvExt = cvBytes ? checkCv(cvType, cvBytes) : null;
    if (!cvExt) return json({ ok: false, error: "validation", fields: ["cv"] }, 422, origin);
  }

  const v = isCandidate ? validateCandidate(body, !!cvExt) : validateContact(body);
  if (v.ok && v.bot) return json({ ok: true }, 200, origin);
  if (!v.ok) return json({ ok: false, error: "validation", fields: v.errors }, 422, origin);

  const table = isCandidate ? "candidate_applications" : "contact_requests";
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const ipHash = await sha256(`${SALT}|${clientIp(req)}`);

  const since = new Date(Date.now() - 3600_000).toISOString();
  const { count, error: countErr } = await db.from(table)
    .select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", since);
  if (countErr) { console.error("contact: lecture limite", countErr.code); return json({ ok: false, error: "server" }, 500, origin); }
  if ((count ?? 0) >= LIMIT_PER_HOUR) return json({ ok: false, error: "rate" }, 429, origin);

  // deno-lint-ignore no-explicit-any
  const d: any = v.data;

  // Dépôt du CV dans un espace de stockage privé (bucket candidate-cv), jamais public.
  let cvPath: string | null = null;
  if (cvBytes && cvExt) {
    cvPath = `${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.${cvExt}`;
    const { error: upErr } = await db.storage.from("candidate-cv").upload(cvPath, cvBytes, { contentType: cvType, upsert: false });
    if (upErr) { console.error("contact: dépôt du CV", upErr.name); return json({ ok: false, error: "server" }, 500, origin); }
  }
  const row = isCandidate
    ? { name: d.name, email: d.email, phone: d.phone, profile: d.profile, daily_rate: d.daily_rate || null, availability: d.availability, status: d.status,
        summary: d.summary || null, profile_url: d.profile_url, cv_path: cvPath, consent: true, ip_hash: ipHash,
        first_name: d.first_name, last_name: d.last_name, source: d.source, via: d.via }
    : { name: d.name, email: d.email, phone: d.phone, company: d.company, role: d.role || null,
        message: d.message || null, consent: true, ip_hash: ipHash,
        first_name: d.first_name, last_name: d.last_name, source: d.source, via: d.via };
  const { error: insErr } = await db.from(table).insert(row);
  if (insErr) {
    if (cvPath) await db.storage.from("candidate-cv").remove([cvPath]);
    console.error("contact: enregistrement", insErr.code); return json({ ok: false, error: "server" }, 500, origin);
  }

  // Lien de téléchargement temporaire (30 jours) pour la notification et le Google Sheet.
  let cvLink = "";
  if (cvPath) {
    const { data: signed } = await db.storage.from("candidate-cv").createSignedUrl(cvPath, 30 * 24 * 3600);
    cvLink = signed?.signedUrl ?? "";
  }

  // Notification e-mail. Un réglage manquant est signalé dans les journaux : plus de panne silencieuse.
  const key = Deno.env.get("RESEND_API_KEY");
  // Un ou plusieurs destinataires, séparés par une virgule : "contact@…,moi@…".
  const toList = (Deno.env.get("CONTACT_NOTIFY_EMAIL") ?? "").split(",").map((x) => x.trim()).filter((x) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)).slice(0, 5);
  const to = toList.length ? toList : null;
  const from = Deno.env.get("CONTACT_FROM");
  const missing = [!key && "RESEND_API_KEY", !to && "CONTACT_NOTIFY_EMAIL", !from && "CONTACT_FROM"].filter(Boolean);
  if (missing.length) {
    console.warn("contact: ALERTE notification e-mail désactivée, réglage manquant :", missing.join(", "));
  } else {
    const subject = isCandidate ? `Candidature réseau : ${d.name} · ${d.profile}` : `Demande de contact : ${d.name} · ${d.company}`;
    const provenance = [d.source, d.via].filter(Boolean).join(" · via ");
    const rows: [string, string][] = isCandidate
      ? [["Nom", d.name], ["Profil", d.profile], ["TJM souhaité", d.daily_rate || "—"], ["Disponibilité", d.availability || "—"],
         ["Situation", d.status || "—"], ["E-mail", d.email], ["Téléphone", d.phone || "—"], ["Lien profil", d.profile_url || "—"], ["Provenance", provenance]]
      : [["Nom", d.name], ["Entreprise", d.company], ["Fonction", d.role || "—"], ["E-mail", d.email], ["Téléphone", d.phone], ["Provenance", provenance]];
    const note = isCandidate ? (d.summary || "") : (d.message || "");
    const button = isCandidate
      ? (cvLink ? { href: cvLink, label: "Télécharger le CV" } : null)
      : { href: `mailto:${d.email}?subject=${encodeURIComponent("Votre demande · Octopus Line Conseil")}`, label: "Répondre" };
    const html = mailHtml(isCandidate ? "Nouvelle candidature réseau" : "Nouvelle demande de contact", rows, note, button,
      isCandidate && cvLink ? "Lien valable 30 jours. Le CV reste aussi dans Supabase et dans le dossier Drive « Octopus · Candidatures »." : "");
    const text = [...rows.map(([k, v]) => `${k} : ${v}`), isCandidate ? `CV : ${cvLink ? "lien dans la version HTML (30 jours)" : "non joint"}` : "", "", note].join("\n");
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({ from, to, reply_to: d.email, subject, html, text }),
      });
      if (r.ok) console.log("contact: notification e-mail", r.status);
      else console.error("contact: ALERTE notification e-mail refusée par Resend", r.status);
    } catch (e) { console.error("contact: ALERTE notification e-mail", (e as Error).name); }
  }

  // Google Sheet « Suivi prospection » : piste + contact, ou candidat + CV dans Drive.
  const sheetUrl = Deno.env.get("SHEET_WEBHOOK_URL");
  const sheetSecret = Deno.env.get("SHEET_WEBHOOK_SECRET");
  if (sheetUrl && sheetSecret) {
    const fields = isCandidate
      ? { kind: "candidature", first_name: d.first_name, last_name: d.last_name, name: d.name, email: d.email, phone: d.phone, profile: d.profile,
          daily_rate: d.daily_rate, availability: d.availability, status: d.status, summary: d.summary, profile_url: d.profile_url,
          cv_url: cvLink || null, cv_ext: cvExt, source: d.source, via: d.via }
      : { kind: "contact", first_name: d.first_name, last_name: d.last_name, name: d.name, email: d.email, phone: d.phone, company: d.company,
          role: d.role, message: d.message, source: d.source, via: d.via };
    try {
      const r = await fetch(sheetUrl, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ secret: sheetSecret, ...fields }), redirect: "follow" });
      const j = await r.json().catch(() => null) as { ok?: boolean; error?: string } | null;
      if (j?.ok) console.log("contact: Google Sheet", r.status);
      else console.error("contact: ALERTE Google Sheet", r.status, j?.error ?? "réponse inattendue");
    } catch (e) { console.error("contact: ALERTE Google Sheet", (e as Error).name); }
  } else {
    console.warn("contact: Google Sheet non branché (SHEET_WEBHOOK_URL ou SHEET_WEBHOOK_SECRET absent)");
  }

  // Webhook Teams ou Slack (facultatif) : sans le message.
  const hook = Deno.env.get("CONTACT_WEBHOOK");
  if (hook) {
    const textMsg = isCandidate ? `Nouvelle candidature : ${d.name}, ${d.profile}, disponibilité ${d.availability || "non précisée"}` : `Nouvelle demande : ${d.name}, ${d.role || "fonction non précisée"}, ${d.company}`;
    try {
      const r = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: textMsg }) });
      console.log("contact: webhook", r.status);
    } catch (e) { console.error("contact: webhook", (e as Error).name); }
  }

  return json({ ok: true }, 200, origin);
});

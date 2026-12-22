// Fonction serveur Supabase « contact » (Deno).
// À déployer sans vérification de jeton, car le site n'embarque aucune clé :
//   supabase functions deploy contact --no-verify-jwt
//
// Secrets à régler dans Supabase (jamais dans le code) :
//   CONTACT_ORIGINS        origines autorisées, séparées par des virgules
//   CONTACT_SALT           sel aléatoire pour le hachage des adresses IP
//   RESEND_API_KEY         facultatif : notification par e-mail via Resend
//   CONTACT_NOTIFY_EMAIL   facultatif : destinataire de la notification
//   CONTACT_FROM           facultatif : expéditeur validé dans Resend
//   CONTACT_WEBHOOK        facultatif : webhook Teams ou Slack
//   TURNSTILE_SECRET_KEY   clé secrète Cloudflare Turnstile : dès qu'elle est réglée,
//                          toute fiche sans jeton valide est refusée (403)
// SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY sont fournis automatiquement par Supabase.

import { createClient } from "npm:@supabase/supabase-js@2";
import { validateContact, validateCandidate, checkCv } from "../_shared/validate.ts";

const LIMIT_PER_HOUR = 5;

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
        summary: d.summary || null, profile_url: d.profile_url, cv_path: cvPath, consent: true, ip_hash: ipHash }
    : { name: d.name, email: d.email, phone: d.phone, company: d.company, role: d.role || null,
        message: d.message || null, consent: true, ip_hash: ipHash };
  const { error: insErr } = await db.from(table).insert(row);
  if (insErr) {
    if (cvPath) await db.storage.from("candidate-cv").remove([cvPath]);
    console.error("contact: enregistrement", insErr.code); return json({ ok: false, error: "server" }, 500, origin);
  }

  // Lien de téléchargement temporaire (7 jours) pour la notification.
  let cvLink = "";
  if (cvPath) {
    const { data: signed } = await db.storage.from("candidate-cv").createSignedUrl(cvPath, 7 * 24 * 3600);
    cvLink = signed?.signedUrl ?? "";
  }

  // Notification e-mail (facultative). Les données ne sont jamais journalisées.
  const key = Deno.env.get("RESEND_API_KEY");
  const to = Deno.env.get("CONTACT_NOTIFY_EMAIL");
  const from = Deno.env.get("CONTACT_FROM");
  if (key && to && from) {
    const subject = isCandidate ? `Candidature réseau : ${d.name}` : `Demande de contact : ${d.company}`;
    const lines = isCandidate
      ? [`Nom : ${d.name}`, `Profil : ${d.profile}`, `E-mail : ${d.email}`, `Téléphone : ${d.phone || "—"}`,
         `TJM souhaité : ${d.daily_rate || "—"}`, `Disponibilité : ${d.availability || "—"}`, `Situation : ${d.status || "—"}`, `Lien : ${d.profile_url || "—"}`,
         `CV : ${cvLink ? cvLink + " (lien valable 7 jours)" : "non joint"}`, "", d.summary || "(pas de résumé)"]
      : [`Nom : ${d.name}`, `Fonction : ${d.role || "—"}`, `Entreprise : ${d.company}`,
         `E-mail : ${d.email}`, `Téléphone : ${d.phone}`, "", d.message || "(pas de message)"];
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({ from, to: [to], reply_to: d.email, subject, text: lines.join("\n") }),
      });
      console.log("contact: notification e-mail", r.status);
    } catch (e) { console.error("contact: notification e-mail", (e as Error).name); }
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

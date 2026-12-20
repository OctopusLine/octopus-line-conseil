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
// SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY sont fournis automatiquement par Supabase.

import { createClient } from "npm:@supabase/supabase-js@2";

// ---- Validation (copie de _shared/validate.ts) ----

export const LIMITS = { name: 120, email: 200, company: 160, role: 120, message: 2000, phone: 20 } as const;

export const ROLES = ["Direction générale", "DSI", "RSSI", "DPO", "DAF", "Autre"] as const;

export type ContactInput = {
  name?: unknown; email?: unknown; phone?: unknown; company?: unknown;
  role?: unknown; role_other?: unknown; message?: unknown; consent?: unknown; website?: unknown;
};

export type ContactClean = {
  name: string; email: string; phone: string; company: string; role: string; message: string; consent: true;
};

export type ValidationResult =
  | { ok: true; bot: false; data: ContactClean }
  | { ok: true; bot: true }
  | { ok: false; errors: string[] };

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-zA-Z]{2,}$/;

/** Retire les caractères de contrôle. Les retours à la ligne sont gardés si keepNewlines. */
export function stripControl(value: string, keepNewlines = false): string {
  const re = keepNewlines ? /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return value.replace(re, "").replace(/\r\n?/g, "\n");
}

function text(v: unknown, max: number, keepNewlines = false): string {
  if (typeof v !== "string") return "";
  return stripControl(v, keepNewlines).trim().slice(0, max);
}

export function isValidEmail(email: string): boolean {
  return email.length <= LIMITS.email && EMAIL_RE.test(email);
}

/**
 * Convertit un numéro au format international E.164.
 * « 06 12 34 56 78 » → « +33612345678 » ; « 0041… » → « +41… ». Renvoie null si invalide.
 */
export function normalizePhone(raw: string): string | null {
  let s = raw.replace(/[\s.\-()/]/g, "");
  if (s.startsWith("00")) s = "+" + s.slice(2);
  else if (/^0[1-9]\d{8}$/.test(s)) s = "+33" + s.slice(1);
  if (/^\+330/.test(s)) s = "+33" + s.slice(4);
  return /^\+[1-9]\d{7,14}$/.test(s) ? s : null;
}

export function validateContact(input: ContactInput): ValidationResult {
  // Piège à robots : un humain ne voit pas ce champ.
  if (typeof input.website === "string" && input.website.trim() !== "") return { ok: true, bot: true };

  const errors: string[] = [];
  const name = text(input.name, LIMITS.name);
  const email = text(input.email, LIMITS.email).toLowerCase();
  const company = text(input.company, LIMITS.company);
  const rawRole = text(input.role, LIMITS.role);
  const roleOther = text(input.role_other, LIMITS.role);
  const message = text(input.message, LIMITS.message, true);
  const phone = normalizePhone(text(input.phone, 40));

  if (name.length < 2) errors.push("name");
  if (!isValidEmail(email)) errors.push("email");
  if (company.length < 2) errors.push("company");
  if (!phone) errors.push("phone");
  let role = rawRole;
  if (rawRole && !(ROLES as readonly string[]).includes(rawRole)) errors.push("role");
  if (rawRole === "Autre") role = roleOther ? `Autre : ${roleOther}`.slice(0, LIMITS.role) : "Autre";
  if (input.consent !== true) errors.push("consent");

  if (errors.length) return { ok: false, errors };
  return { ok: true, bot: false, data: { name, email, phone: phone!, company, role, message, consent: true } };
}

/** Prénom pour le message de remerciement. */
export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? "";
}

// ---- Fonction ----

const ORIGINS = (Deno.env.get("CONTACT_ORIGINS") ?? "").split(",").map((o) => o.trim()).filter(Boolean);
const SALT = Deno.env.get("CONTACT_SALT") ?? "";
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

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  if (!ORIGINS.includes(origin)) return new Response("Forbidden", { status: 403 });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
  if (req.method !== "POST") return json({ ok: false, error: "method" }, 405, origin);
  if (!SALT) { console.error("contact: configuration incomplète"); return json({ ok: false, error: "server" }, 500, origin); }

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ ok: false, error: "format" }, 400, origin); }

  const v = validateContact(body);
  if (v.ok && v.bot) return json({ ok: true }, 200, origin);
  if (!v.ok) return json({ ok: false, error: "validation", fields: v.errors }, 422, origin);

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const ipHash = await sha256(`${SALT}|${clientIp(req)}`);

  const since = new Date(Date.now() - 3600_000).toISOString();
  const { count, error: countErr } = await db.from("contact_requests")
    .select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", since);
  if (countErr) { console.error("contact: lecture limite", countErr.code); return json({ ok: false, error: "server" }, 500, origin); }
  if ((count ?? 0) >= LIMIT_PER_HOUR) return json({ ok: false, error: "rate" }, 429, origin);

  const d = v.data;
  const { error: insErr } = await db.from("contact_requests").insert({
    name: d.name, email: d.email, phone: d.phone, company: d.company,
    role: d.role || null, message: d.message || null, consent: true, ip_hash: ipHash,
  });
  if (insErr) { console.error("contact: enregistrement", insErr.code); return json({ ok: false, error: "server" }, 500, origin); }

  // Notification e-mail (facultative). Les données du prospect ne sont jamais journalisées.
  const key = Deno.env.get("RESEND_API_KEY");
  const to = Deno.env.get("CONTACT_NOTIFY_EMAIL");
  const from = Deno.env.get("CONTACT_FROM");
  if (key && to && from) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({
          from, to: [to], reply_to: d.email,
          subject: `Demande de contact : ${d.company}`,
          text: [`Nom : ${d.name}`, `Fonction : ${d.role || "—"}`, `Entreprise : ${d.company}`,
            `E-mail : ${d.email}`, `Téléphone : ${d.phone}`, "", d.message || "(pas de message)"].join("\n"),
        }),
      });
      console.log("contact: notification e-mail", r.status);
    } catch (e) { console.error("contact: notification e-mail", (e as Error).name); }
  }

  // Webhook Teams ou Slack (facultatif) : sans le message.
  const hook = Deno.env.get("CONTACT_WEBHOOK");
  if (hook) {
    try {
      const r = await fetch(hook, {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: `Nouvelle demande : ${d.name}, ${d.role || "fonction non précisée"}, ${d.company}` }),
      });
      console.log("contact: webhook", r.status);
    } catch (e) { console.error("contact: webhook", (e as Error).name); }
  }

  return json({ ok: true }, 200, origin);
});

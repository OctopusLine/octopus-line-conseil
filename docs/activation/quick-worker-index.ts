// Version en un seul fichier de supabase/functions/contact/index.ts, à coller dans Supabase → Edge Functions → quick-worker → Code.
// Générée automatiquement : modifier les sources, pas ce fichier.
// supabase/functions/contact/index.ts
import { createClient } from "npm:@supabase/supabase-js@2";

// supabase/functions/_shared/validate.ts
var LIMITS = { name: 120, email: 200, company: 160, role: 120, message: 2e3, phone: 20 };
var ROLES = ["Direction g\xE9n\xE9rale", "DSI", "RSSI", "DPO", "DAF", "Autre"];
var EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-zA-Z]{2,}$/;
function stripControl(value, keepNewlines = false) {
  const re = keepNewlines ? /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return value.replace(re, "").replace(/\r\n?/g, "\n");
}
function text(v, max, keepNewlines = false) {
  if (typeof v !== "string") return "";
  return stripControl(v, keepNewlines).trim().slice(0, max);
}
function isValidEmail(email) {
  return email.length <= LIMITS.email && EMAIL_RE.test(email);
}
function normalizePhone(raw) {
  let s = raw.replace(/[\s.\-()/]/g, "");
  if (s.startsWith("00")) s = "+" + s.slice(2);
  else if (/^0[1-9]\d{8}$/.test(s)) s = "+33" + s.slice(1);
  if (/^\+330/.test(s)) s = "+33" + s.slice(4);
  return /^\+[1-9]\d{7,14}$/.test(s) ? s : null;
}
function validateContact(input) {
  if (typeof input.website === "string" && input.website.trim() !== "") return { ok: true, bot: true };
  const errors = [];
  const o = readOrigin(input, errors);
  const name = o.name;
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
  if (rawRole && !ROLES.includes(rawRole)) errors.push("role");
  if (rawRole === "Autre") role = roleOther ? `Autre : ${roleOther}`.slice(0, LIMITS.role) : "Autre";
  if (input.consent !== true) errors.push("consent");
  if (errors.length) return { ok: false, errors };
  return { ok: true, bot: false, data: { name, email, phone, company, role, message, consent: true, first_name: o.first_name, last_name: o.last_name, source: o.source, via: o.via } };
}
function isValidPersonName(v) {
  const t = v.trim();
  return t.length >= 1 && t.length <= 60 && /^\p{L}[\p{L}\p{M}'’ .-]*$/u.test(t);
}
var SOURCES = ["Site Octopus Line Conseil", "Site Trust IA"];
function readOrigin(input, errors) {
  const first = text(input.first_name, 60), last = text(input.last_name, 60);
  let name = text(input.name, LIMITS.name);
  if (first || last) {
    if (!isValidPersonName(first)) errors.push("first_name");
    if (!isValidPersonName(last)) errors.push("last_name");
    name = `${first} ${last}`.trim().slice(0, LIMITS.name);
  }
  const rawSource = text(input.source, 60);
  const source = SOURCES.includes(rawSource) ? rawSource : "Site Octopus Line Conseil";
  const via = text(input.via, 120).replace(/[<>]/g, "") || null;
  return { name, first_name: first || null, last_name: last || null, source, via };
}
var AVAILABILITY = ["Imm\xE9diate", "Sous 1 mois", "Sous 3 mois", "\xC0 pr\xE9ciser"];
var STATUSES = ["Ind\xE9pendant (soci\xE9t\xE9)", "Portage salarial", "Salari\xE9 en poste", "En recherche / fin de contrat", "Autre"];
var PROFILES = ["DSI / CIO", "CTO", "CAIO", "RSSI / CISO", "Directeur de programme", "Chef de projet", "Architecte", "Autre"];
var CANDIDATE_LIMITS = { name: 120, email: 200, profile: 120, rate: 40, summary: 1500, link: 300 };
function isValidProfileUrl(url) {
  if (url.length > CANDIDATE_LIMITS.link) return false;
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.hostname.includes(".");
  } catch {
    return false;
  }
}
function validateCandidate(input, hasCv = false) {
  if (typeof input.website === "string" && input.website.trim() !== "") return { ok: true, bot: true };
  const errors = [];
  const o = readOrigin(input, errors);
  const name = o.name;
  const email = text(input.email, CANDIDATE_LIMITS.email).toLowerCase();
  const rawProfile = text(input.profile, CANDIDATE_LIMITS.profile);
  const profileOther = text(input.profile_other, CANDIDATE_LIMITS.profile);
  const daily_rate = text(input.daily_rate, CANDIDATE_LIMITS.rate);
  const availability = text(input.availability, 40);
  const status = text(input.status, 60);
  const summary = text(input.summary, CANDIDATE_LIMITS.summary, true);
  const profile_url = text(input.profile_url, CANDIDATE_LIMITS.link);
  const rawPhone = text(input.phone, 40);
  const phone = rawPhone ? normalizePhone(rawPhone) : null;
  if (name.length < 2) errors.push("name");
  if (!isValidEmail(email)) errors.push("email");
  if (!rawProfile || !PROFILES.includes(rawProfile)) errors.push("profile");
  if (rawPhone && !phone) errors.push("phone");
  if (profile_url ? !isValidProfileUrl(profile_url) : !hasCv) errors.push("profile_url");
  if (status && !STATUSES.includes(status)) errors.push("status");
  if (availability && !AVAILABILITY.includes(availability)) errors.push("availability");
  if (input.consent !== true) errors.push("consent");
  const profile = rawProfile === "Autre" && profileOther ? `Autre : ${profileOther}`.slice(0, CANDIDATE_LIMITS.profile) : rawProfile;
  if (errors.length) return { ok: false, errors };
  return { ok: true, bot: false, data: { name, email, phone, profile, daily_rate, availability: availability || null, status: status || null, summary, profile_url: profile_url || null, consent: true, first_name: o.first_name, last_name: o.last_name, source: o.source, via: o.via } };
}
var CV_MAX_BYTES = 4 * 1024 * 1024;
var CV_TYPES = {
  "application/pdf": "pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx"
};
function checkCv(type, bytes) {
  const ext = CV_TYPES[type];
  if (!ext) return null;
  if (bytes.length === 0 || bytes.length > CV_MAX_BYTES) return null;
  const sig = String.fromCharCode(...bytes.slice(0, 4));
  if (ext === "pdf" && sig !== "%PDF") return null;
  if (ext === "docx" && sig.slice(0, 2) !== "PK") return null;
  return ext;
}

// supabase/functions/contact/index.ts
var LIMIT_PER_HOUR = 5;
var escHtml = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
function mailHtml(title, rows, note, button, footer) {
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
function cors(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}
function json(body, status, origin) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors(origin), "content-type": "application/json" } });
}
async function sha256(value) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function clientIp(req) {
  return (req.headers.get("cf-connecting-ip") ?? req.headers.get("x-real-ip") ?? (req.headers.get("x-forwarded-for") ?? "").split(",")[0] ?? "").trim() || "inconnue";
}
async function turnstileOk(secret, token, ip) {
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  if (ip && ip !== "inconnue") form.append("remoteip", ip);
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const j = await r.json();
    return j.success === true;
  } catch {
    return false;
  }
}
Deno.serve(async (req) => {
  const ORIGINS = (Deno.env.get("CONTACT_ORIGINS") ?? "").split(",").map((o) => o.trim().replace(/\/+$/, "")).filter(Boolean);
  const SALT = Deno.env.get("CONTACT_SALT") ?? "";
  const origin = req.headers.get("origin") ?? "";
  if (!ORIGINS.includes(origin)) return new Response("Forbidden", { status: 403 });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
  if (req.method !== "POST") return json({ ok: false, error: "method" }, 405, origin);
  if (!SALT) {
    console.error("contact: configuration incompl\xE8te");
    return json({ ok: false, error: "server" }, 500, origin);
  }
  let body;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "format" }, 400, origin);
  }
  const TS_SECRET = Deno.env.get("TURNSTILE_SECRET_KEY") ?? "";
  if (TS_SECRET && !await turnstileOk(TS_SECRET, body.turnstile, clientIp(req))) {
    return json({ ok: false, error: "captcha" }, 403, origin);
  }
  const isCandidate = body.type === "candidature";
  let cvBytes = null, cvType = "", cvExt = null;
  const cv = body.cv;
  if (isCandidate && cv && typeof cv.data === "string" && typeof cv.type === "string") {
    try {
      cvBytes = Uint8Array.from(atob(cv.data), (c) => c.charCodeAt(0));
    } catch {
      cvBytes = null;
    }
    cvType = cv.type;
    cvExt = cvBytes ? checkCv(cvType, cvBytes) : null;
    if (!cvExt) return json({ ok: false, error: "validation", fields: ["cv"] }, 422, origin);
  }
  const v = isCandidate ? validateCandidate(body, !!cvExt) : validateContact(body);
  if (v.ok && v.bot) return json({ ok: true }, 200, origin);
  if (!v.ok) return json({ ok: false, error: "validation", fields: v.errors }, 422, origin);
  const table = isCandidate ? "candidate_applications" : "contact_requests";
  const db = createClient(Deno.env.get("SUPABASE_URL"), Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });
  const ipHash = await sha256(`${SALT}|${clientIp(req)}`);
  const since = new Date(Date.now() - 36e5).toISOString();
  const { count, error: countErr } = await db.from(table).select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", since);
  if (countErr) {
    console.error("contact: lecture limite", countErr.code);
    return json({ ok: false, error: "server" }, 500, origin);
  }
  if ((count ?? 0) >= LIMIT_PER_HOUR) return json({ ok: false, error: "rate" }, 429, origin);
  const d = v.data;
  let cvPath = null;
  if (cvBytes && cvExt) {
    cvPath = `${(/* @__PURE__ */ new Date()).toISOString().slice(0, 7)}/${crypto.randomUUID()}.${cvExt}`;
    const { error: upErr } = await db.storage.from("candidate-cv").upload(cvPath, cvBytes, { contentType: cvType, upsert: false });
    if (upErr) {
      console.error("contact: d\xE9p\xF4t du CV", upErr.name);
      return json({ ok: false, error: "server" }, 500, origin);
    }
  }
  const row = isCandidate ? {
    name: d.name,
    email: d.email,
    phone: d.phone,
    profile: d.profile,
    daily_rate: d.daily_rate || null,
    availability: d.availability,
    status: d.status,
    summary: d.summary || null,
    profile_url: d.profile_url,
    cv_path: cvPath,
    consent: true,
    ip_hash: ipHash,
    first_name: d.first_name,
    last_name: d.last_name,
    source: d.source,
    via: d.via
  } : {
    name: d.name,
    email: d.email,
    phone: d.phone,
    company: d.company,
    role: d.role || null,
    message: d.message || null,
    consent: true,
    ip_hash: ipHash,
    first_name: d.first_name,
    last_name: d.last_name,
    source: d.source,
    via: d.via
  };
  const { error: insErr } = await db.from(table).insert(row);
  if (insErr) {
    if (cvPath) await db.storage.from("candidate-cv").remove([cvPath]);
    console.error("contact: enregistrement", insErr.code);
    return json({ ok: false, error: "server" }, 500, origin);
  }
  let cvLink = "";
  if (cvPath) {
    const { data: signed } = await db.storage.from("candidate-cv").createSignedUrl(cvPath, 30 * 24 * 3600);
    cvLink = signed?.signedUrl ?? "";
  }
  const key = Deno.env.get("RESEND_API_KEY");
  const toList = (Deno.env.get("CONTACT_NOTIFY_EMAIL") ?? "").split(",").map((x) => x.trim()).filter((x) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)).slice(0, 5);
  const to = toList.length ? toList : null;
  const from = Deno.env.get("CONTACT_FROM");
  const missing = [!key && "RESEND_API_KEY", !to && "CONTACT_NOTIFY_EMAIL", !from && "CONTACT_FROM"].filter(Boolean);
  if (missing.length) {
    console.warn("contact: ALERTE notification e-mail d\xE9sactiv\xE9e, r\xE9glage manquant :", missing.join(", "));
  } else {
    const subject = isCandidate ? `Candidature r\xE9seau : ${d.name} \xB7 ${d.profile}` : `Demande de contact : ${d.name} \xB7 ${d.company}`;
    const provenance = [d.source, d.via].filter(Boolean).join(" \xB7 via ");
    const rows = isCandidate ? [
      ["Nom", d.name],
      ["Profil", d.profile],
      ["TJM souhait\xE9", d.daily_rate || "\u2014"],
      ["Disponibilit\xE9", d.availability || "\u2014"],
      ["Situation", d.status || "\u2014"],
      ["E-mail", d.email],
      ["T\xE9l\xE9phone", d.phone || "\u2014"],
      ["Lien profil", d.profile_url || "\u2014"],
      ["Provenance", provenance]
    ] : [["Nom", d.name], ["Entreprise", d.company], ["Fonction", d.role || "\u2014"], ["E-mail", d.email], ["T\xE9l\xE9phone", d.phone], ["Provenance", provenance]];
    const note = isCandidate ? d.summary || "" : d.message || "";
    const button = isCandidate ? cvLink ? { href: cvLink, label: "T\xE9l\xE9charger le CV" } : null : { href: `mailto:${d.email}?subject=${encodeURIComponent("Votre demande \xB7 Octopus Line Conseil")}`, label: "R\xE9pondre" };
    const html = mailHtml(
      isCandidate ? "Nouvelle candidature r\xE9seau" : "Nouvelle demande de contact",
      rows,
      note,
      button,
      isCandidate && cvLink ? "Lien valable 30 jours. Le CV reste aussi dans Supabase et dans le dossier Drive \xAB Octopus \xB7 Candidatures \xBB." : ""
    );
    const text2 = [...rows.map(([k, v2]) => `${k} : ${v2}`), isCandidate ? `CV : ${cvLink ? "lien dans la version HTML (30 jours)" : "non joint"}` : "", "", note].join("\n");
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({ from, to, reply_to: d.email, subject, html, text: text2 })
      });
      if (r.ok) console.log("contact: notification e-mail", r.status);
      else console.error("contact: ALERTE notification e-mail refus\xE9e par Resend", r.status);
    } catch (e) {
      console.error("contact: ALERTE notification e-mail", e.name);
    }
  }
  const sheetUrl = Deno.env.get("SHEET_WEBHOOK_URL");
  const sheetSecret = Deno.env.get("SHEET_WEBHOOK_SECRET");
  if (sheetUrl && sheetSecret) {
    const fields = isCandidate ? {
      kind: "candidature",
      first_name: d.first_name,
      last_name: d.last_name,
      name: d.name,
      email: d.email,
      phone: d.phone,
      profile: d.profile,
      daily_rate: d.daily_rate,
      availability: d.availability,
      status: d.status,
      summary: d.summary,
      profile_url: d.profile_url,
      cv_url: cvLink || null,
      cv_ext: cvExt,
      source: d.source,
      via: d.via
    } : {
      kind: "contact",
      first_name: d.first_name,
      last_name: d.last_name,
      name: d.name,
      email: d.email,
      phone: d.phone,
      company: d.company,
      role: d.role,
      message: d.message,
      source: d.source,
      via: d.via
    };
    try {
      const r = await fetch(sheetUrl, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ secret: sheetSecret, ...fields }), redirect: "follow" });
      const j = await r.json().catch(() => null);
      if (j?.ok) console.log("contact: Google Sheet", r.status);
      else console.error("contact: ALERTE Google Sheet", r.status, j?.error ?? "r\xE9ponse inattendue");
    } catch (e) {
      console.error("contact: ALERTE Google Sheet", e.name);
    }
  } else {
    console.warn("contact: Google Sheet non branch\xE9 (SHEET_WEBHOOK_URL ou SHEET_WEBHOOK_SECRET absent)");
  }
  const hook = Deno.env.get("CONTACT_WEBHOOK");
  if (hook) {
    const textMsg = isCandidate ? `Nouvelle candidature : ${d.name}, ${d.profile}, disponibilit\xE9 ${d.availability || "non pr\xE9cis\xE9e"}` : `Nouvelle demande : ${d.name}, ${d.role || "fonction non pr\xE9cis\xE9e"}, ${d.company}`;
    try {
      const r = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: textMsg }) });
      console.log("contact: webhook", r.status);
    } catch (e) {
      console.error("contact: webhook", e.name);
    }
  }
  return json({ ok: true }, 200, origin);
});

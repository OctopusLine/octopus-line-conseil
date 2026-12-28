// Règles de validation du formulaire de contact, partagées entre le site (navigateur)
// et la fonction serveur Supabase. Aucune dépendance : TypeScript standard.

export const LIMITS = { name: 120, email: 200, company: 160, role: 120, message: 2000, phone: 20 } as const;

export const ROLES = ["Direction générale", "DSI", "RSSI", "DPO", "DAF", "Autre"] as const;

export type ContactInput = {
  name?: unknown; email?: unknown; phone?: unknown; company?: unknown;
  role?: unknown; role_other?: unknown; message?: unknown; consent?: unknown; website?: unknown;
  first_name?: unknown; last_name?: unknown; source?: unknown; via?: unknown;
};

export type ContactClean = {
  name: string; email: string; phone: string; company: string; role: string; message: string; consent: true;
} & Origin;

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
  const o = readOrigin(input as Record<string, unknown>, errors);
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
  if (rawRole && !(ROLES as readonly string[]).includes(rawRole)) errors.push("role");
  if (rawRole === "Autre") role = roleOther ? `Autre : ${roleOther}`.slice(0, LIMITS.role) : "Autre";
  if (input.consent !== true) errors.push("consent");

  if (errors.length) return { ok: false, errors };
  return { ok: true, bot: false, data: { name, email, phone: phone!, company, role, message, consent: true, first_name: o.first_name, last_name: o.last_name, source: o.source, via: o.via } };
}

/** Prénom pour le message de remerciement. */
/** Prénom ou nom : lettres (accents compris), espaces, tirets, apostrophes et points, 1 à 60 caractères. */
export function isValidPersonName(v: string): boolean {
  const t = v.trim();
  return t.length >= 1 && t.length <= 60 && /^\p{L}[\p{L}\p{M}'’ .-]*$/u.test(t);
}

/** Sites autorisés à se déclarer comme source d'un formulaire. */
export const SOURCES = ["Site Octopus Line Conseil", "Site Trust IA"] as const;

export type Origin = { first_name: string | null; last_name: string | null; source: string; via: string | null };

/**
 * Prénom, nom et provenance, communs aux deux formulaires.
 * Si prénom et nom sont fournis, ils sont contrôlés et forment le champ « name ».
 * Sans eux, l'ancien champ « name » reste accepté (compatibilité).
 */
export function readOrigin(input: Record<string, unknown>, errors: string[]): Origin & { name: string } {
  const first = text(input.first_name, 60), last = text(input.last_name, 60);
  let name = text(input.name, LIMITS.name);
  if (first || last) {
    if (!isValidPersonName(first)) errors.push("first_name");
    if (!isValidPersonName(last)) errors.push("last_name");
    name = `${first} ${last}`.trim().slice(0, LIMITS.name);
  }
  const rawSource = text(input.source, 60);
  const source = (SOURCES as readonly string[]).includes(rawSource) ? rawSource : "Site Octopus Line Conseil";
  const via = text(input.via, 120).replace(/[<>]/g, "") || null;
  return { name, first_name: first || null, last_name: last || null, source, via };
}

export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? "";
}

// ---------- Candidatures « Nous rejoindre » ----------

export const AVAILABILITY = ["Immédiate", "Sous 1 mois", "Sous 3 mois", "À préciser"] as const;

export const STATUSES = ["Indépendant (société)", "Portage salarial", "Salarié en poste", "En recherche / fin de contrat", "Autre"] as const;

export const PROFILES = ["DSI / CIO", "CTO", "CAIO", "RSSI / CISO", "Directeur de programme", "Chef de projet", "Architecte", "Autre"] as const;

export const CANDIDATE_LIMITS = { name: 120, email: 200, profile: 120, rate: 40, summary: 1500, link: 300 } as const;

export type CandidateClean = {
  name: string; email: string; phone: string | null; profile: string; daily_rate: string; availability: string | null; status: string | null; summary: string; profile_url: string | null; consent: true;
} & Origin;

export type CandidateResult =
  | { ok: true; bot: false; data: CandidateClean }
  | { ok: true; bot: true }
  | { ok: false; errors: string[] };

/** Lien de profil : https uniquement (LinkedIn, Drive, Dropbox ou autre). */
export function isValidProfileUrl(url: string): boolean {
  if (url.length > CANDIDATE_LIMITS.link) return false;
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.hostname.includes(".");
  } catch { return false; }
}

export function validateCandidate(input: Record<string, unknown>, hasCv = false): CandidateResult {
  if (typeof input.website === "string" && input.website.trim() !== "") return { ok: true, bot: true };
  const errors: string[] = [];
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
  if (!rawProfile || !(PROFILES as readonly string[]).includes(rawProfile)) errors.push("profile");
  if (rawPhone && !phone) errors.push("phone");
  if (profile_url ? !isValidProfileUrl(profile_url) : !hasCv) errors.push("profile_url");
  if (status && !(STATUSES as readonly string[]).includes(status)) errors.push("status");
  if (availability && !(AVAILABILITY as readonly string[]).includes(availability)) errors.push("availability");
  if (input.consent !== true) errors.push("consent");
  const profile = rawProfile === "Autre" && profileOther ? `Autre : ${profileOther}`.slice(0, CANDIDATE_LIMITS.profile) : rawProfile;

  if (errors.length) return { ok: false, errors };
  return { ok: true, bot: false, data: { name, email, phone, profile, daily_rate, availability: availability || null, status: status || null, summary, profile_url: profile_url || null, consent: true, first_name: o.first_name, last_name: o.last_name, source: o.source, via: o.via } };
}

// ---------- CV joint ----------

export const CV_MAX_BYTES = 4 * 1024 * 1024;
export const CV_TYPES: Record<string, string> = {
  "application/pdf": "pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};

/** Vérifie le type déclaré, la taille et la signature réelle du fichier (PDF : %PDF, DOCX : PK). */
export function checkCv(type: string, bytes: Uint8Array): string | null {
  const ext = CV_TYPES[type];
  if (!ext) return null;
  if (bytes.length === 0 || bytes.length > CV_MAX_BYTES) return null;
  const sig = String.fromCharCode(...bytes.slice(0, 4));
  if (ext === "pdf" && sig !== "%PDF") return null;
  if (ext === "docx" && sig.slice(0, 2) !== "PK") return null;
  return ext;
}

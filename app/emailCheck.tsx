"use client";

// Contrôles d'adresse e-mail côté navigateur, communs aux formulaires du site.
// 1. Format de l'adresse.  2. Adresses jetables et fictives refusées.
// 3. Faute de frappe sur un domaine connu : suggestion « Vouliez-vous dire … ? ».
// 4. Le domaine reçoit-il des e-mails ? Vérification DNS (MX) via le résolveur public de Cloudflare.
//    Seul le domaine est envoyé (jamais l'adresse complète). En cas de panne réseau, on laisse passer.

import { useRef, useState } from "react";
import { isValidEmail } from "../supabase/functions/_shared/validate";

const DISPOSABLE = new Set([
  "yopmail.com", "yopmail.fr", "yopmail.net", "mailinator.com", "guerrillamail.com", "guerrillamail.net", "guerrillamailblock.com",
  "10minutemail.com", "10minutemail.net", "tempmail.com", "temp-mail.org", "temp-mail.io", "tempmail.net", "tempail.com", "trashmail.com",
  "trashmail.fr", "jetable.org", "jetable.fr", "sharklasers.com", "dispostable.com", "maildrop.cc", "getnada.com", "nada.email",
  "throwawaymail.com", "mailnesia.com", "mohmal.com", "emailondeck.com", "fakeinbox.com", "spamgourmet.com", "moakt.com",
  "minuteinbox.com", "mintemail.com", "mailcatch.com", "spambox.us", "33mail.com", "burnermail.io", "inboxkitten.com",
  "emailfake.com", "crazymailing.com", "tempr.email", "discard.email", "mail-temp.com", "luxusmail.org", "fexbox.org",
]);

const FAKE_DOMAINS = new Set([
  "toto.com", "toto.fr", "test.com", "test.fr", "example.com", "example.fr", "example.org", "exemple.com", "exemple.fr",
  "demo.com", "fake.com", "aaa.com", "abc.com", "azerty.com", "qwerty.com", "domain.com", "email.com", "mail.fr",
]);

const FAKE_USER = /^(test|toto|tata|titi|aaa+|abc|azerty|qwerty|xxx+|demo|fake|noreply|no-reply|nom|prenom|asdf)$/i;

// Domaines courants, pour repérer une faute de frappe.
const KNOWN = [
  "gmail.com", "googlemail.com", "hotmail.com", "hotmail.fr", "live.com", "live.fr", "outlook.com", "outlook.fr", "msn.com",
  "yahoo.com", "yahoo.fr", "icloud.com", "me.com", "orange.fr", "wanadoo.fr", "free.fr", "sfr.fr", "neuf.fr", "laposte.net",
  "bbox.fr", "gmx.fr", "gmx.com", "proton.me", "protonmail.com", "aol.com",
];
const TLD_FIX: Record<string, string> = { con: "com", cmo: "com", ocm: "com", vom: "com", xom: "com", comm: "com", fe: "fr", frr: "fr", rf: "fr", nte: "net", ner: "net" };

function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

/** Adresse corrigée si le domaine ressemble à un domaine courant mal tapé, sinon null. */
export function suggestEmail(raw: string): string | null {
  const email = raw.trim().toLowerCase();
  const at = email.lastIndexOf("@");
  if (at < 1) return null;
  const user = email.slice(0, at);
  let domain = email.slice(at + 1);
  if (!domain || KNOWN.includes(domain)) return null;
  const parts = domain.split(".");
  const tld = parts[parts.length - 1];
  if (TLD_FIX[tld]) { parts[parts.length - 1] = TLD_FIX[tld]; domain = parts.join("."); }
  if (KNOWN.includes(domain)) return `${user}@${domain}`;
  let best: string | null = null, bestD = 3;
  for (const k of KNOWN) {
    const dd = distance(domain, k);
    if (dd < bestD) { bestD = dd; best = k; }
  }
  // Une ou deux fautes sur un domaine courant (deux seulement pour un domaine assez long, même première lettre).
  if (best && (bestD === 1 || (bestD === 2 && best.length >= 9 && best[0] === domain[0]))) return `${user}@${best}`;
  return domain !== email.slice(at + 1) ? `${user}@${domain}` : null;
}

const mxCache = new Map<string, boolean | null>();

/** true : le domaine peut recevoir des e-mails. false : il n'existe pas ou refuse les e-mails. null : vérification impossible. */
export async function domainAcceptsMail(domain: string): Promise<boolean | null> {
  if (mxCache.has(domain)) return mxCache.get(domain)!;
  const ask = async (type: string) => {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 3000);
    try {
      const r = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=${type}`, { headers: { accept: "application/dns-json" }, signal: ctrl.signal });
      if (!r.ok) return null;
      return (await r.json()) as { Status: number; Answer?: { type: number; data: string }[] };
    } catch { return null; } finally { clearTimeout(t); }
  };
  let result: boolean | null = null;
  const mx = await ask("MX");
  if (mx) {
    if (mx.Status === 3) result = false; // le domaine n'existe pas
    else {
      const recs = (mx.Answer || []).filter((a) => a.type === 15).map((a) => a.data.trim());
      if (recs.length) result = !recs.every((d) => /^0\s+\.?$/.test(d)); // « MX 0 . » : le domaine refuse tout e-mail
      else {
        const a = await ask("A");
        result = a ? (a.Status === 0 && (a.Answer || []).some((x) => x.type === 1)) : null;
      }
    }
  }
  mxCache.set(domain, result);
  return result;
}

/**
 * Contrôle complet. Renvoie null si l'adresse est acceptée, sinon le message d'erreur à afficher.
 * pro : refuse en plus les messageries grand public (utilisé par le diagnostic).
 */
export async function checkEmail(raw: string, fr: boolean, opts: { pro?: boolean } = {}): Promise<string | null> {
  const email = raw.trim().toLowerCase();
  if (!isValidEmail(email)) return fr ? "L'adresse e-mail n'est pas valide." : "The email address is not valid.";
  const [user, domain] = [email.slice(0, email.lastIndexOf("@")), email.slice(email.lastIndexOf("@") + 1)];
  if (DISPOSABLE.has(domain)) return fr ? "Les adresses e-mail jetables ne sont pas acceptées." : "Disposable email addresses are not accepted.";
  if (FAKE_DOMAINS.has(domain) || FAKE_USER.test(user)) return fr ? "Merci d'indiquer une adresse e-mail réelle." : "Please enter a real email address.";
  if (opts.pro && KNOWN.includes(domain)) return fr ? "Merci d'indiquer votre e-mail professionnel (pas de Gmail, Hotmail, Orange…)." : "Please use your business email.";
  const ok = await domainAcceptsMail(domain);
  if (ok === false) {
    const s = suggestEmail(email);
    return fr
      ? `Le domaine « ${domain} » ne reçoit pas d'e-mails. Vérifiez l'adresse${s ? ` : vouliez-vous dire ${s} ?` : "."}`
      : `The domain "${domain}" does not receive email. Please check the address${s ? `: did you mean ${s}?` : "."}`;
  }
  return null;
}

/** Champ e-mail avec suggestion de correction en cas de faute de frappe. */
export function EmailInput({ fr, style, placeholder, maxLength = 200 }: { fr: boolean; style?: React.CSSProperties; placeholder?: string; maxLength?: number }) {
  const ref = useRef<HTMLInputElement>(null);
  const [hint, setHint] = useState<string | null>(null);
  return (
    <>
      <input ref={ref} name="email" type="email" required maxLength={maxLength} autoComplete="email" inputMode="email" placeholder={placeholder} style={style}
        onBlur={(e) => setHint(suggestEmail(e.currentTarget.value))} onChange={() => hint && setHint(null)} />
      {hint && (
        <span style={{ display: "block", fontSize: "0.8rem", marginTop: "6px", color: "#ffc85a" }}>
          {fr ? "Vouliez-vous dire " : "Did you mean "}
          <button type="button" onClick={() => { if (ref.current) ref.current.value = hint; setHint(null); }}
            style={{ background: "none", border: "none", padding: 0, color: "#6fd3bd", fontWeight: 800, textDecoration: "underline", cursor: "pointer", font: "inherit" }}>{hint}</button>
          {" ?"}
        </span>
      )}
    </>
  );
}

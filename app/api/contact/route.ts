// Formulaire de contact : validation côté serveur et envoi par l'API transactionnelle de Brevo.
// Variables d'environnement (Vercel) :
//   BREVO_API_KEY  (obligatoire)
//   CONTACT_TO     (destinataire, par défaut contact@octopus-line-conseil.com)
//   CONTACT_FROM   (expéditeur validé dans Brevo, par défaut contact@octopus-line-conseil.com)

const MAX = { nom: 100, email: 150, telephone: 30, entreprise: 120, sujet: 120, delai: 80, message: 3000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const hits = new Map<string, number[]>();

function allowedOrigin(origin: string | null) {
  if (!origin) return false;
  try {
    const h = new URL(origin).hostname;
    return h === "octopus-line-conseil.com" || h === "www.octopus-line-conseil.com"
      || (h.startsWith("octopus-line-conseil") && h.endsWith(".vercel.app"))
      || h === "localhost";
  } catch { return false; }
}

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export async function POST(request: Request) {
  if (!allowedOrigin(request.headers.get("origin"))) return Response.json({ ok: false, error: "origin" }, { status: 403 });
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "inconnu";
  if (rateLimited(ip)) return Response.json({ ok: false, error: "rate" }, { status: 429 });

  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return Response.json({ ok: false, error: "format" }, { status: 400 }); }

  // Champ piège : un robot le remplit, un humain ne le voit pas. On répond « OK » sans rien envoyer.
  if (typeof body._gotcha === "string" && body._gotcha.trim() !== "") return Response.json({ ok: true });

  const f: Record<string, string> = {};
  for (const k of Object.keys(MAX) as (keyof typeof MAX)[]) {
    const v = typeof body[k] === "string" ? (body[k] as string).trim() : "";
    f[k] = v.slice(0, MAX[k]);
  }
  if (f.nom.length < 2 || !EMAIL_RE.test(f.email) || f.message.length < 10 || body.consentement !== "oui") {
    return Response.json({ ok: false, error: "validation" }, { status: 422 });
  }

  const key = process.env.BREVO_API_KEY;
  if (!key) return Response.json({ ok: false, error: "config" }, { status: 500 });
  const to = process.env.CONTACT_TO || "contact@octopus-line-conseil.com";
  const from = process.env.CONTACT_FROM || "contact@octopus-line-conseil.com";

  const rows = [["Nom", f.nom], ["E-mail", f.email], ["Téléphone", f.telephone], ["Entreprise", f.entreprise], ["Sujet", f.sujet], ["Délai souhaité", f.delai]]
    .filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#555">${k}</td><td>${esc(v)}</td></tr>`).join("");
  const html = `<h2>Nouvelle demande depuis le site</h2><table>${rows}</table><p style="white-space:pre-wrap;margin-top:16px">${esc(f.message)}</p><p style="color:#888;font-size:12px">Consentement RGPD donné le ${new Date().toISOString()}</p>`;

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": key, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: { name: "Site Octopus Line Conseil", email: from },
      to: [{ email: to }],
      replyTo: { email: f.email, name: f.nom },
      subject: `[Site] ${f.sujet || "Nouvelle demande"} — ${f.nom}${f.entreprise ? " (" + f.entreprise + ")" : ""}`,
      htmlContent: html,
    }),
  });
  if (!res.ok) return Response.json({ ok: false, error: "envoi" }, { status: 502 });
  return Response.json({ ok: true });
}

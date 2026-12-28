// Provenance du visiteur : d'où il arrivait quand il a ouvert le site.
// Capturée une fois par session (premier chargement), puis jointe aux formulaires.
// Aucune donnée personnelle : seulement le canal (LinkedIn, Google, e-mail, accès direct…).

const KEY = "olc_via";

function channel(): string {
  const p = new URLSearchParams(location.search);
  const utm = [p.get("utm_source"), p.get("utm_medium"), p.get("utm_campaign")].filter(Boolean).join(" / ");
  if (utm) return utm.slice(0, 120);
  let host = "";
  try { host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; } catch { host = ""; }
  if (!host) return "Accès direct";
  if (host === location.hostname.replace(/^www\./, "")) return "Accès direct";
  if (/(^|\.)linkedin\.com$|^lnkd\.in$/.test(host)) return "LinkedIn";
  if (/(^|\.)google\./.test(host)) return "Google";
  if (/(^|\.)bing\.com$|duckduckgo\.com$|qwant\.com$|ecosia\.org$/.test(host)) return "Moteur de recherche";
  if (/outlook\.|mail\.|gmail\.|safelinks\.protection\.outlook\.com$/.test(host)) return "E-mail";
  if (/(^|\.)(facebook|instagram|x|twitter|t)\.(com|co)$/.test(host)) return "Réseaux sociaux";
  return ("Lien : " + host).slice(0, 120);
}

/** À appeler au chargement de chaque page : ne garde que la première arrivée de la session. */
export function captureVia(): void {
  try { if (!sessionStorage.getItem(KEY)) sessionStorage.setItem(KEY, channel()); } catch { /* navigation privée */ }
}

/** Canal d'arrivée, pour les formulaires. */
export function getVia(): string {
  try { return sessionStorage.getItem(KEY) || channel(); } catch { return channel(); }
}

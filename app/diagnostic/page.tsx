"use client";
import Link from "next/link";
import { ROLES, isValidEmail, normalizePhone } from "../../supabase/functions/_shared/validate";
const FAKE = ["toto.com","toto.fr","test.com","test.fr","example.com","example.fr","exemple.com","exemple.fr","demo.com","fake.com","aaa.com","abc.com","azerty.com","qwerty.com","yopmail.com","yopmail.fr","mailinator.com","guerrillamail.com","10minutemail.com","tempmail.com","temp-mail.org","trashmail.com","jetable.org","sharklasers.com","dispostable.com","maildrop.cc","getnada.com","throwawaymail.com"];
const FAKE_USER = /^(test|toto|tata|titi|aaa+|abc|azerty|qwerty|xxx+|demo|fake|noreply|no-reply|nom|prenom)$/i;
function emailReel(e: string): boolean {
  if (!isValidEmail(e)) return false;
  const [u, d] = e.toLowerCase().split("@");
  if (FAKE.includes(d) || FAKE_USER.test(u)) return false;
  const tld = d.split(".").pop() || "";
  return tld.length >= 2 && !/^(\w)\1+$/.test(d.split(".")[0]);
}
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "https://dgsibkgqxxxhywlxbdpm.supabase.co/functions/v1/quick-worker";

import { useMemo, useState } from "react";

// Diagnostic de maturité SI & IA : 13 questions, 4 axes, score calculé dans le navigateur.
// Aucune donnée n'est envoyée : le résultat s'affiche immédiatement, sans e-mail.

type Q = { axe: number; q: string; opts: string[]; reco: string };

const AXES = ["Gouvernance & organisation", "Sécurité & conformité", "IA & changement", "Projets & continuité"];

const QUESTIONS: Q[] = [
  { axe: 0, q: "Avez-vous une feuille de route informatique validée par la direction ?",
    opts: ["Non", "Oui, mais ancienne", "Oui, peu suivie", "Oui, revue chaque année", "Oui, pilotée en comité de direction"],
    reco: "Construire ou actualiser la feuille de route SI, et la faire valider par la direction." },
  { axe: 0, q: "Qui décide des priorités informatiques ?",
    opts: ["L'urgence du moment", "L'informatique seule", "Les métiers, au cas par cas", "Un comité régulier", "Un comité, sur des critères de valeur"],
    reco: "Mettre en place un comité d'arbitrage direction-métiers avec des critères de valeur." },
  { axe: 0, q: "Savez-vous ce que l'informatique vous coûte et vous rapporte ?",
    opts: ["Non", "Le budget seulement", "En partie", "Oui, tableau de bord partagé", "Oui, suivi en comité de direction"],
    reco: "Installer un tableau de bord coûts, valeur et qualité de service lisible par la direction." },
  { axe: 0, q: "Chacun sait-il qui décide quoi entre la DSI, les métiers et les prestataires ?",
    opts: ["Non, c'est flou", "Ça dépend des sujets", "Oui, mais non écrit", "Oui, rôles écrits", "Oui, rôles écrits et appliqués"],
    reco: "Clarifier l'organisation de la DSI : rôles et responsabilités (RACI), dimensionnement de l'équipe, place des prestataires." },
  { axe: 1, q: "Si vos systèmes tombent demain, savez-vous en combien de temps vous repartez ?",
    opts: ["Aucune idée", "Plan écrit, jamais testé", "Testé il y a plus d'un an", "Testé cette année", "Testé, avec un délai garanti"],
    reco: "Formaliser et tester le plan de reprise, en priorité sur les activités critiques." },
  { axe: 1, q: "Connaissez-vous vos obligations cyber et RGPD (NIS2, DORA) ?",
    opts: ["Pas du tout", "Vaguement", "Analyse en cours", "Oui, plan défini", "Oui, plan en cours avec preuves"],
    reco: "Qualifier votre exposition réglementaire et bâtir un plan de mise en conformité priorisé." },
  { axe: 1, q: "Une cyberattaque toucherait-elle durement votre activité ?",
    opts: ["Oui, sans doute", "Probablement", "Partiellement", "Peu, protections en place", "Non, protections testées"],
    reco: "Généraliser la double authentification, revoir les accès et isoler les sauvegardes." },
  { axe: 2, q: "L'usage de l'IA par vos équipes est-il encadré ?",
    opts: ["On ne sait pas", "Quelques usages connus", "Une charte existe", "Usages recensés, comité IA", "Gouvernance IA conforme à l'AI Act"],
    reco: "Recenser les usages de l'IA, maîtriser le shadow AI et créer un comité IA." },
  { axe: 2, q: "L'IA vous fait-elle déjà gagner du temps ou de l'argent, de façon mesurée ?",
    opts: ["Non", "Des essais individuels", "Des tests sans suite", "1 ou 2 usages en production", "Plusieurs usages, gains mesurés"],
    reco: "Prioriser 2 ou 3 cas d'usage par la valeur et les passer du test à la production." },
  { axe: 2, q: "Vos équipes adoptent-elles les nouveaux outils ?",
    opts: ["Rarement", "Avec beaucoup de résistance", "Inégalement", "Plutôt bien, avec formation", "Oui, accompagnement structuré"],
    reco: "Structurer la conduite du changement : sponsors, formation, mesure de l'adoption." },
  { axe: 3, q: "Votre ERP et vos logiciels métiers tiendront-ils vos ambitions à 3 ans ?",
    opts: ["Non, ils freinent", "Difficilement", "Sans visibilité", "Oui, trajectoire définie", "Oui, modernisation en cours"],
    reco: "Définir la trajectoire ERP et applicative, avec des scénarios chiffrés." },
  { axe: 3, q: "Vos projets informatiques tiennent-ils délais et budget ?",
    opts: ["Rarement", "Parfois", "Souvent, avec des dérives", "Généralement", "Toujours"],
    reco: "Renforcer la direction de programme : jalons, risques et comités de pilotage." },
  { axe: 3, q: "Votre informatique dépend-elle d'une ou deux personnes clés ?",
    opts: ["Totalement", "Fortement", "Sur certains sujets", "Peu", "Non"],
    reco: "Réduire la dépendance aux personnes clés : documentation, binômes, contrats." },
];

const NIVEAUX = [
  { max: 1.5, nom: "Réactif", msg: "Le SI subit : la priorité est de stabiliser et de sécuriser." },
  { max: 2.5, nom: "Structuré", msg: "Les bases existent ; le pilotage reste à construire." },
  { max: 3.5, nom: "Piloté", msg: "Le SI est maîtrisé ; la création de valeur, notamment par l'IA, reste à accélérer." },
  { max: 5.1, nom: "Partenaire stratégique", msg: "Le SI est un levier : il s'agit de sécuriser l'avance." },
];

const C = { bg: "#020b18", card: "#071120", vert: "#6fd3bd", txt: "rgba(255,255,255,0.75)", bord: "rgba(111,211,189,0.2)" };


function Radar({ values, labels }: { values: number[]; labels: string[] }) {
  const size = 360, c = size / 2, r = 120, n = values.length;
  const pt = (i: number, v: number) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return [c + Math.cos(a) * r * (v / 5), c + Math.sin(a) * r * (v / 5)];
  };
  const poly = (v: number[]) => v.map((x, i) => pt(i, x).join(",")).join(" ");
  return (
    <svg viewBox={`-130 -10 ${size + 260} ${size + 20}`} style={{ width: "100%", maxWidth: "620px", display: "block", margin: "0 auto" }} role="img" aria-label="Radar de maturité">
      {[1, 2, 3, 4, 5].map((k) => (
        <polygon key={k} points={poly(Array(n).fill(k))} fill="none" stroke="rgba(255,255,255,0.12)" />
      ))}
      {values.map((_, i) => { const [x, y] = pt(i, 5); return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="rgba(255,255,255,0.12)" />; })}
      <polygon points={poly(values)} fill="rgba(111,211,189,0.28)" stroke="#6fd3bd" strokeWidth={2.5} />
      {values.map((v, i) => { const [x, y] = pt(i, v); return <circle key={i} cx={x} cy={y} r={4} fill="#6fd3bd" />; })}
      {labels.map((l, i) => {
        const [x, y] = pt(i, 6.1);
        const anchor = Math.abs(x - c) < 5 ? "middle" : x > c ? "start" : "end";
        return (
          <text key={l} x={x} y={y} fill="#fff" fontSize="13" fontWeight={700} textAnchor={anchor}>
            <tspan x={x} dy="-0.3em">{l}</tspan>
            <tspan x={x} dy="1.3em" fill="#6fd3bd" fontWeight={900}>{values[i].toFixed(1)} / 5</tspan>
          </text>
        );
      })}
    </svg>
  );
}

export default function Diagnostic() {
  const [i, setI] = useState(-1);
  const [rep, setRep] = useState<number[]>([]);
  const [unlocked, setUnlocked] = useState(false);
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState("");
  const fini = rep.length === QUESTIONS.length && i >= QUESTIONS.length;

  const res = useMemo(() => {
    if (!fini) return null;
    const parAxe = AXES.map((_, a) => {
      const v = QUESTIONS.map((q, k) => (q.axe === a ? rep[k] : null)).filter((x): x is number => x !== null);
      return v.reduce((s, x) => s + x, 0) / v.length;
    });
    const global = rep.reduce((s, x) => s + x, 0) / rep.length;
    const niveau = NIVEAUX.find((n) => global < n.max)!;
    const prios = rep.map((v, k) => ({ v, k })).sort((a, b) => a.v - b.v).slice(0, 3).map((x) => QUESTIONS[x.k].reco);
    return { parAxe, global, niveau, prios };
  }, [fini, rep]);

  const choisir = (v: number) => {
    const r = [...rep]; r[i] = v; setRep(r); setI(i + 1);
  };

  return (
    <main style={{ background: C.bg, color: "#fff", minHeight: "100vh", padding: "5vw 6%", fontFamily: "system-ui, sans-serif" }}>
      <style>{`.diag-form{display:grid;grid-template-columns:1fr 1fr;gap:10px}.diag-form input,.diag-form select{background:#020817;color:#fff;border:1px solid rgba(111,211,189,0.3);border-radius:8px;padding:12px;font-size:0.95rem}@media(max-width:600px){.diag-form{grid-template-columns:1fr}}`}</style>
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <Link href="/" style={{ color: C.vert, textDecoration: "none", fontSize: "0.9rem" }}>← Retour au site</Link>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", margin: "1.5rem 0 1rem" }}>
          <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{ borderRadius: "22%" }} />
          <div style={{ fontSize: "0.75rem", fontWeight: 700, color: C.vert, letterSpacing: "0.1em" }}>OCTOPUS LINE CONSEIL · DIAGNOSTIC</div>
        </div>

        {i === -1 && (
          <section>
            <h1 style={{ fontSize: "2.2rem", fontWeight: 900, lineHeight: 1.1, margin: "0 0 1rem" }}>Quelle est la maturité de votre SI ?</h1>
            <p style={{ color: C.txt, lineHeight: 1.8 }}>13 questions, 5 minutes, sur 4 axes : gouvernance et organisation, sécurité et conformité, IA et changement, projets et continuité. Votre niveau s&apos;affiche immédiatement. Pour voir votre radar détaillé et vos 3 priorités, il vous suffit de laisser vos coordonnées.</p>
            <button onClick={() => setI(0)} style={{ marginTop: "1.5rem", background: C.vert, color: "#02121a", border: "none", padding: "14px 26px", borderRadius: "6px", fontWeight: 800, fontSize: "1rem", cursor: "pointer" }}>Commencer le diagnostic →</button>
          </section>
        )}

        {i >= 0 && i < QUESTIONS.length && (
          <section>
            <div style={{ height: "6px", background: "rgba(255,255,255,0.08)", borderRadius: "3px", overflow: "hidden", marginBottom: "1rem" }}>
              <div style={{ width: `${(i / QUESTIONS.length) * 100}%`, height: "100%", background: C.vert, transition: "width .3s" }} />
            </div>
            <div style={{ fontSize: "0.75rem", color: C.vert, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Question {i + 1} / {QUESTIONS.length} · {AXES[QUESTIONS[i].axe]}
            </div>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, lineHeight: 1.3, margin: "0.6rem 0 1.4rem" }}>{QUESTIONS[i].q}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {QUESTIONS[i].opts.map((o, v) => (
                <button key={v} onClick={() => choisir(v + 1)} style={{ textAlign: "left", background: rep[i] === v + 1 ? "rgba(111,211,189,0.15)" : C.card, color: "#fff", border: `1px solid ${C.bord}`, borderRadius: "10px", padding: "14px 16px", fontSize: "0.95rem", cursor: "pointer" }}>
                  {o}
                </button>
              ))}
            </div>
            {i > 0 && <button onClick={() => setI(i - 1)} style={{ marginTop: "1rem", background: "transparent", color: C.txt, border: "none", cursor: "pointer" }}>← Question précédente</button>}
          </section>
        )}

        {res && (
          <section>
            <h1 style={{ fontSize: "2rem", fontWeight: 900, margin: "0 0 0.4rem" }}>Votre niveau : <span style={{ color: C.vert }}>{res.niveau.nom}</span></h1>
            <p style={{ color: C.txt, lineHeight: 1.7 }}>Score global : <strong>{res.global.toFixed(1)} / 5</strong>. {res.niveau.msg}</p>
            {unlocked ? (<>
            <div style={{ margin: "1.5rem 0" }}><Radar values={res.parAxe} labels={AXES} /></div>
            <h2 style={{ fontSize: "1.2rem", fontWeight: 800, margin: "1.5rem 0 0.8rem" }}>Vos 3 priorités</h2>
            <ol style={{ color: C.txt, lineHeight: 1.8, paddingLeft: "1.2rem" }}>
              {res.prios.map((p, k) => <li key={p} style={{ listStyle: "none" }}><strong style={{ color: C.vert }}>{k + 1}.</strong> {p}</li>)}
            </ol>
            </>) : (
            <form onSubmit={async (e) => {
              e.preventDefault(); setErr("");
              const f = new FormData(e.currentTarget); const g = (k: string) => String(f.get(k) || "").trim();
              const phone = normalizePhone(g("phone"));
              const miss: string[] = [];
              if (g("name").length < 2) miss.push("nom");
              if (!emailReel(g("email"))) miss.push("une adresse e-mail réelle (les adresses jetables ou de test sont refusées)");
              if (g("company").length < 2) miss.push("entreprise");
              if (!phone) miss.push("téléphone");
              if (f.get("consent") !== "on") miss.push("consentement");
              if (miss.length) { setErr("Merci de compléter : " + miss.join(", ") + "."); return; }
              const message = ["[Diagnostic SI en ligne]", `Niveau : ${res.niveau.nom} · score ${res.global.toFixed(1)} / 5`,
                ...AXES.map((a, k) => `${a} : ${res.parAxe[k].toFixed(1)} / 5`), "Priorités :", ...res.prios.map((p, k) => `${k + 1}. ${p}`)].join("\n").slice(0, 2000);
              setSending(true);
              try {
                const r = await fetch(ENDPOINT, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: g("name"), email: g("email"), phone, company: g("company"), role: g("role"), message, consent: true, website: g("website") }) });
                if (r.ok) setUnlocked(true); else setErr("L'envoi n'a pas abouti. Merci de réessayer dans un instant.");
              } catch { setErr("L'envoi n'a pas abouti. Merci de réessayer dans un instant."); }
              setSending(false);
            }} style={{ margin: "1.5rem 0", padding: "1.5rem", border: `1px solid ${C.bord}`, borderRadius: "12px", background: C.card }}>
              <div style={{ fontWeight: 800, fontSize: "1.1rem", marginBottom: "0.4rem" }}>Débloquez votre radar détaillé et vos 3 priorités</div>
              <p style={{ color: C.txt, lineHeight: 1.6, margin: "0 0 1rem", fontSize: "0.92rem" }}>Votre analyse par axe et nos recommandations s&apos;affichent dès l&apos;envoi.</p>
              <div className="diag-form">
                <input name="name" placeholder="Nom et prénom *" autoComplete="name" />
                <input name="email" type="email" placeholder="E-mail professionnel *" autoComplete="email" />
                <input name="company" placeholder="Entreprise *" autoComplete="organization" />
                <input name="phone" type="tel" placeholder="Téléphone *" autoComplete="tel" />
                <select name="role" defaultValue=""><option value="">Fonction</option>{ROLES.map((r) => <option key={r} value={r}>{r}</option>)}</select>
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
              </div>
              <label style={{ display: "flex", gap: "8px", alignItems: "flex-start", color: C.txt, fontSize: "0.82rem", margin: "1rem 0", lineHeight: 1.5 }}>
                <input type="checkbox" name="consent" style={{ marginTop: "3px" }} />
                <span>J&apos;accepte qu&apos;Octopus Line Conseil utilise ces informations et mes résultats pour me recontacter au sujet de ma demande. Ni revente ni newsletter. Voir les <Link href="/mentions-legales" style={{ color: C.vert }}>mentions légales</Link>.</span>
              </label>
              {err && <div style={{ color: "#ff9b9b", fontSize: "0.88rem", marginBottom: "0.8rem" }}>{err}</div>}
              <button type="submit" disabled={sending} style={{ background: C.vert, color: "#02121a", border: "none", padding: "13px 24px", borderRadius: "6px", fontWeight: 800, fontSize: "1rem", cursor: "pointer", opacity: sending ? 0.6 : 1 }}>{sending ? "Envoi…" : "Voir mon analyse complète →"}</button>
            </form>
            )}
            <div style={{ marginTop: "2rem", padding: "1.5rem", border: `1px solid ${C.bord}`, borderRadius: "12px", background: C.card }}>
              <div style={{ fontWeight: 800, marginBottom: "0.4rem" }}>Aller plus loin</div>
              <p style={{ color: C.txt, lineHeight: 1.7, margin: "0 0 1rem" }}>Ce résultat est une première photographie. Un diagnostic sur site, de 30 jours à 3 mois selon le périmètre, permet de le confirmer et de chiffrer votre feuille de route.</p>
              <Link href="/#contact" style={{ display: "inline-block", background: C.vert, color: "#02121a", padding: "12px 22px", borderRadius: "6px", fontWeight: 800, textDecoration: "none" }}>Parler de votre situation (30 min) →</Link>
            </div>
            <button onClick={() => { setRep([]); setI(-1); setUnlocked(false); }} style={{ marginTop: "1rem", background: "transparent", color: C.txt, border: "none", cursor: "pointer" }}>Refaire le diagnostic</button>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem", marginTop: "2rem" }}>Résultat indicatif, calculé sur vos seules réponses. Il ne constitue ni un audit ni une certification.</p>
          </section>
        )}
      </div>
    </main>
  );
}

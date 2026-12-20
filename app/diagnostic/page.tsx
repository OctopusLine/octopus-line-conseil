"use client";

import { useMemo, useState } from "react";

// Diagnostic de maturité SI & IA : 12 questions, 4 axes, score calculé dans le navigateur.
// Aucune donnée n'est envoyée : le résultat s'affiche immédiatement, sans e-mail.

type Q = { axe: number; q: string; opts: string[]; reco: string };

const AXES = ["Gouvernance & pilotage", "Sécurité & conformité", "IA & data", "Socle & projets"];

const QUESTIONS: Q[] = [
  { axe: 0, q: "Votre schéma directeur SI est-il à jour et partagé avec la direction générale ?",
    opts: ["Il n'en existe pas", "Il existe mais date de plus de 3 ans", "Il existe, peu suivi", "À jour, revu chaque année", "À jour, piloté en comité de direction"],
    reco: "Construire ou actualiser le schéma directeur, et le faire valider par la DG." },
  { axe: 0, q: "Comment sont arbitrées les priorités IT ?",
    opts: ["Au fil de l'eau, selon l'urgence", "Par la DSI seule", "Avec les métiers, ponctuellement", "En comité régulier avec les métiers", "En comité, sur des critères de valeur chiffrés"],
    reco: "Mettre en place un comité d'arbitrage IT-métiers avec des critères de valeur." },
  { axe: 0, q: "Suivez-vous des indicateurs de valeur et de coût de l'IT ?",
    opts: ["Aucun", "Le budget uniquement", "Quelques indicateurs techniques", "Un tableau de bord partagé", "Coûts, valeur et satisfaction suivis en direction"],
    reco: "Installer un tableau de bord coûts, valeur et qualité de service lisible par la direction." },
  { axe: 1, q: "Votre plan de reprise d'activité (PRA) a-t-il été testé dans les 12 derniers mois ?",
    opts: ["Pas de PRA", "Un PRA existe, jamais testé", "Testé il y a plus d'un an", "Testé dans l'année", "Testé, avec des améliorations suivies"],
    reco: "Formaliser et tester le PRA, en priorité sur les applications critiques." },
  { axe: 1, q: "Connaissez-vous votre exposition à NIS2, DORA et au RGPD ?",
    opts: ["Pas du tout", "Vaguement", "Analyse en cours", "Exposition connue, plan défini", "Plan en cours d'exécution, avec preuves"],
    reco: "Qualifier votre exposition réglementaire et bâtir un plan de mise en conformité priorisé." },
  { axe: 1, q: "Les accès et les sauvegardes sont-ils maîtrisés ?",
    opts: ["Non", "Partiellement", "Double authentification sur les comptes clés", "Double authentification généralisée, revue des accès", "Revue régulière, sauvegardes isolées et testées"],
    reco: "Généraliser la double authentification, revoir les accès et isoler les sauvegardes." },
  { axe: 2, q: "Les usages de l'IA dans l'entreprise sont-ils recensés et encadrés ?",
    opts: ["Inconnus", "Quelques usages connus", "Charte d'usage diffusée", "Registre des usages et comité IA", "Gouvernance IA alignée sur l'AI Act"],
    reco: "Recenser les usages de l'IA, maîtriser le shadow AI et créer un comité IA." },
  { axe: 2, q: "Avez-vous des cas d'usage IA en production, avec des gains mesurés ?",
    opts: ["Aucun", "Des tests individuels", "Des POC sans suite", "1 à 2 cas en production", "Plusieurs cas en production, gains mesurés"],
    reco: "Prioriser 2 ou 3 cas d'usage par la valeur et les passer du POC à la production." },
  { axe: 2, q: "La qualité et la gouvernance de vos données sont-elles maîtrisées ?",
    opts: ["Non", "Données dispersées", "Quelques référentiels", "Data platform et référentiels clés", "Gouvernance data en place, propriétaires désignés"],
    reco: "Fiabiliser les données clés et désigner des propriétaires de données." },
  { axe: 3, q: "Votre ERP et vos applications cœur de métier sont-ils maîtrisés ?",
    opts: ["Obsolètes et critiques", "Lourde dette technique", "Fonctionnels, sans trajectoire", "Trajectoire définie", "Modernisés ou en cours, avec un plan suivi"],
    reco: "Définir la trajectoire ERP et applicative, avec des scénarios chiffrés." },
  { axe: 3, q: "Vos projets IT sont-ils livrés dans les délais et le budget ?",
    opts: ["Rarement", "Parfois", "Souvent, avec des dérives", "Généralement", "Toujours, avec un pilotage outillé"],
    reco: "Renforcer la direction de programme : jalons, risques et comités de pilotage." },
  { axe: 3, q: "Dépendez-vous d'une ou deux personnes clés pour faire tourner le SI ?",
    opts: ["Totalement", "Fortement", "Pour certains sujets", "Peu, la documentation existe", "Non, organisation et prestataires maîtrisés"],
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
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <a href="/" style={{ color: C.vert, textDecoration: "none", fontSize: "0.9rem" }}>← Retour au site</a>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", margin: "1.5rem 0 1rem" }}>
          <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{ borderRadius: "22%" }} />
          <div style={{ fontSize: "0.75rem", fontWeight: 700, color: C.vert, letterSpacing: "0.1em" }}>OCTOPUS LINE CONSEIL · DIAGNOSTIC</div>
        </div>

        {i === -1 && (
          <section>
            <h1 style={{ fontSize: "2.2rem", fontWeight: 900, lineHeight: 1.1, margin: "0 0 1rem" }}>Quelle est la maturité de votre SI ?</h1>
            <p style={{ color: C.txt, lineHeight: 1.8 }}>12 questions, 5 minutes, sur 4 axes : gouvernance, sécurité et conformité, IA et data, socle et projets. Votre résultat s&apos;affiche immédiatement, avec vos 3 priorités. Aucune donnée n&apos;est demandée ni enregistrée.</p>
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
            <div style={{ margin: "1.5rem 0" }}><Radar values={res.parAxe} labels={AXES} /></div>
            <h2 style={{ fontSize: "1.2rem", fontWeight: 800, margin: "1.5rem 0 0.8rem" }}>Vos 3 priorités</h2>
            <ol style={{ color: C.txt, lineHeight: 1.8, paddingLeft: "1.2rem" }}>
              {res.prios.map((p, k) => <li key={p} style={{ listStyle: "none" }}><strong style={{ color: C.vert }}>{k + 1}.</strong> {p}</li>)}
            </ol>
            <div style={{ marginTop: "2rem", padding: "1.5rem", border: `1px solid ${C.bord}`, borderRadius: "12px", background: C.card }}>
              <div style={{ fontWeight: 800, marginBottom: "0.4rem" }}>Aller plus loin</div>
              <p style={{ color: C.txt, lineHeight: 1.7, margin: "0 0 1rem" }}>Ce résultat est une première photographie. Un diagnostic flash de 30 jours permet de le confirmer et de chiffrer votre feuille de route.</p>
              <a href="/#contact" style={{ display: "inline-block", background: C.vert, color: "#02121a", padding: "12px 22px", borderRadius: "6px", fontWeight: 800, textDecoration: "none" }}>Échanger 30 minutes avec un expert →</a>
            </div>
            <button onClick={() => { setRep([]); setI(-1); }} style={{ marginTop: "1rem", background: "transparent", color: C.txt, border: "none", cursor: "pointer" }}>Refaire le diagnostic</button>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem", marginTop: "2rem" }}>Résultat indicatif, calculé sur vos seules réponses. Il ne constitue ni un audit ni une certification.</p>
          </section>
        )}
      </div>
    </main>
  );
}

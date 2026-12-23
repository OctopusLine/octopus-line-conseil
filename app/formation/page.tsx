import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Formation et séminaires · Octopus Line Conseil",
  description: "Interventions pour écoles, comités de direction et séminaires DSI : informatique, IA, cybersécurité, RGPD, conduite du changement et numérique responsable.",
};

const C = { bg: "#020b18", card: "#071120", vert: "#6fd3bd", txt: "rgba(255,255,255,0.75)", bord: "rgba(111,211,189,0.2)" };

const OFFRES = [
  {
    pour: "Écoles et universités",
    titre: "Comprendre l'informatique d'entreprise",
    format: "Une journée ou un module",
    texte: "Une vision d'ensemble pour les futurs commerciaux et managers : les directions métiers et leurs logiciels (ERP, CRM, BI), les données, le développement, le support aux utilisateurs, l'IA, la cybersécurité, et comment on mène une transformation.",
    points: ["Cas pratiques et jeux de rôle", "Quiz sur téléphone, moyenne de la classe en direct", "Exemples réels, chiffrés et sourcés"],
  },
  {
    pour: "Direction générale et COMEX",
    titre: "Les enjeux de l'IT, de l'IA et de la cybersécurité",
    format: "Une demi-journée, ou une journée : les enjeux le matin, quiz et cas d'usage l'après-midi",
    texte: "Ce qu'un comité de direction doit savoir pour décider : faire du numérique un sujet de stratégie, porté par la direction et les métiers, pas seulement par la DSI. Où l'IA crée de la valeur, quels risques elle ajoute, et comment garder la main.",
    points: ["Stratégie numérique et schéma directeur : aligner le SI sur la stratégie de l'entreprise", "IA : cas d'usage, gains réels, passage du pilote à la production", "Cybersécurité : attaques récentes, exposition de l'entreprise, réponse à incident", "RGPD et règlement européen sur l'IA", "Gouvernance : qui décide, qui pilote, qui contrôle", "Conduite du changement : former et mettre à jour les équipes"],
  },
  {
    pour: "Équipes métiers et managers",
    titre: "Séminaire entreprise : le numérique et l'IA au quotidien",
    format: "Une demi-journée, ou une journée : les repères le matin, les ateliers l'après-midi",
    texte: "Comprendre l'informatique de son entreprise et bien utiliser l'IA, avec des cas tirés de votre métier.",
    points: ["ERP, CRM, données, support, projets : qui fait quoi", "Ateliers ChatGPT, Copilot, NotebookLM : bien demander, vérifier, gagner du temps", "Règles d'usage : données protégées, sources vérifiées", "Cybersécurité : les bons réflexes face à l'hameçonnage et aux fuites de données"],
  },
  {
    pour: "Directions des systèmes d'information",
    titre: "Séminaire DSI",
    format: "Une demi-journée ou une journée",
    texte: "Le temps de recul de fin d'année : faire le point sur l'organisation et préparer les nouveaux enjeux avec les équipes.",
    points: ["Bilan et organisation de la DSI", "Cybersécurité : menaces, NIS 2, continuité et plan de réponse", "IA et transformation des métiers", "Conduite du changement, acculturation et formation des métiers", "Green IT et engagements RSE"],
  },
];

export default function Formation() {
  return (
    <main lang="fr" style={{ background: C.bg, color: "#fff", minHeight: "100vh", padding: "5vw 6%", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column" }}>
      <div style={{ maxWidth: "1200px", width: "100%", margin: "0 auto", flex: 1 }}>
        <Link href="/" style={{ color: C.vert, textDecoration: "none", fontSize: "0.9rem" }}>← Retour au site</Link>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", margin: "1.5rem 0 1rem" }}>
          <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{ borderRadius: "22%" }} />
          <div style={{ fontSize: "0.75rem", fontWeight: 700, color: C.vert, letterSpacing: "0.1em" }}>OCTOPUS LINE CONSEIL · FORMATION</div>
        </div>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 2.8rem)", fontWeight: 900, margin: "0 0 1rem" }}>Formation et séminaires</h1>
        <p style={{ color: C.txt, lineHeight: 1.8, fontSize: "1.1rem", margin: "0 0 1rem", maxWidth: "62ch" }}>
          Transmettre fait partie du métier. J&apos;interviens auprès d&apos;étudiants, de comités de direction, d&apos;équipes métiers et d&apos;équipes informatiques, sur le numérique, l&apos;IA et la cybersécurité, avec l&apos;expérience de vingt ans en direction des systèmes d&apos;information.
        </p>
        <p style={{ color: "#fff", lineHeight: 1.7, fontSize: "1.05rem", margin: "0 0 2.4rem", maxWidth: "62ch", borderLeft: `3px solid ${C.vert}`, paddingLeft: "1rem" }}>
          Le fil rouge : les métiers utilisent déjà l&apos;IA, souvent sans cadre. Leurs outils doivent être pilotés et gouvernés, pas interdits, et les équipes formées et mises à jour : la formation fait partie de la conduite du changement.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "1.2rem", marginBottom: "2.4rem" }}>
          {OFFRES.map((o) => (
            <section key={o.pour} style={{ background: C.card, border: `1px solid ${C.bord}`, borderRadius: "14px", padding: "clamp(1.3rem, 3vw, 1.7rem)", display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: C.vert, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.5rem" }}>{o.pour}</div>
              <h2 style={{ fontSize: "1.3rem", fontWeight: 800, margin: "0 0 0.3rem" }}>{o.titre}</h2>
              <div style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.55)", marginBottom: "0.9rem" }}>{o.format}</div>
              <p style={{ color: C.txt, lineHeight: 1.65, margin: "0 0 1rem" }}>{o.texte}</p>
              <ul style={{ color: C.txt, lineHeight: 1.6, margin: 0, paddingLeft: "1.1rem", listStyle: "disc" }}>
                {o.points.map((p) => <li key={p} style={{ marginBottom: "0.35rem" }}>{p}</li>)}
              </ul>
            </section>
          ))}
        </div>

        <section style={{ background: C.card, border: `1px solid ${C.bord}`, borderRadius: "14px", padding: "clamp(1.3rem, 4vw, 2rem)", marginBottom: "1.2rem" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 800, margin: "0 0 0.6rem" }}>Un contenu adapté, pas un catalogue</h2>
          <p style={{ color: C.txt, lineHeight: 1.7, margin: "0 0 1.4rem", maxWidth: "70ch" }}>
            Une demi-journée ne couvre pas tout. Vous choisissez quatre thèmes au plus, selon votre contexte, et chaque intervention s&apos;appuie sur des cas publics et sourcés.
          </p>
          <Link href="/#contact" style={{ display: "inline-block", background: C.vert, color: "#02121a", padding: "14px 26px", borderRadius: "6px", fontWeight: 800, fontSize: "1rem", textDecoration: "none" }}>Organiser une intervention →</Link>
        </section>

        <section style={{ border: `1px solid ${C.bord}`, borderRadius: "14px", padding: "clamp(1.3rem, 4vw, 2rem)" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 800, margin: "0 0 0.6rem" }}>Quiz : les logiciels métiers</h2>
          <p style={{ color: C.txt, lineHeight: 1.7, margin: "0 0 1.4rem" }}>ERP, CRM, BI et IA : testez-vous en quelques minutes, sur votre téléphone.</p>
          <a href="/quiz-ibm634/" style={{ display: "inline-block", border: `1px solid ${C.vert}`, color: C.vert, padding: "12px 24px", borderRadius: "6px", fontWeight: 800, fontSize: "1rem", textDecoration: "none" }}>Commencer le quiz →</a>
        </section>
      </div>
      <footer style={{ maxWidth: "1200px", width: "100%", margin: "3rem auto 0", fontSize: "0.85rem", color: "rgba(255,255,255,0.45)" }}>
        © 2026 Octopus Line Conseil · <Link href="/mentions-legales" style={{ color: "inherit" }}>Mentions légales</Link>
      </footer>
    </main>
  );
}

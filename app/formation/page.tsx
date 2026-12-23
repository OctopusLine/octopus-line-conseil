import Link from "next/link";
import type { Metadata } from "next";
import Eventail from "./Eventail";

export const metadata: Metadata = {
  title: "Formation et séminaires · Octopus Line Conseil",
  description: "Interventions pour écoles, comités de direction et séminaires DSI : informatique, IA, cybersécurité, RGPD, conduite du changement et numérique responsable.",
};

const C = { bg: "#020b18", card: "#071120", vert: "#6fd3bd", txt: "rgba(255,255,255,0.75)", bord: "rgba(111,211,189,0.2)" };

const PHARE = {
  pour: "Formation phare",
  titre: "IA : usages, risques et conformité",
  format: "Une matinée pour la direction, une journée pour les équipes",
  texte: "Partir des usages réels de l'IA dans l'entreprise, puis regarder les risques en face, et repartir avec des règles simples.",
  points: [
    "Les usages qui créent de la valeur, démontrés sur ChatGPT, Copilot, NotebookLM",
    "Shadow AI : les outils utilisés sans cadre, et ce qu'ils exposent",
    "Données et confidentialité : ce qui ne doit jamais sortir",
    "Conformité : règlement européen sur l'IA, RGPD",
    "Cybersécurité : hameçonnage dopé à l'IA, fausses voix, fuites de données",
    "Gouvernance : politique d'usage, outils autorisés, comité IA",
  ],
};

const ENTREPRISES = [
  {
    pour: "Dirigeants · COMEX / CODIR",
    titre: "Les enjeux du numérique, de l'IA et de la cybersécurité",
    format: "Une matinée",
    texte: "Ce qu'un comité de direction doit savoir pour décider : faire du numérique un sujet de stratégie, porté par la direction et les métiers, pas seulement par la DSI.",
    points: ["Stratégie numérique et schéma directeur", "IA : où elle crée de la valeur, ce qu'elle coûte, ce qu'elle expose", "Cybersécurité : attaques récentes, exposition de l'entreprise, réponse à incident", "Gouvernance : qui décide, qui pilote, qui contrôle"],
  },
  {
    pour: "Équipes métiers et managers",
    titre: "Le numérique et l'IA au quotidien",
    format: "Une journée : les repères le matin, les ateliers l'après-midi",
    texte: "Comprendre l'informatique de son entreprise et bien utiliser l'IA, avec des cas tirés de votre métier et des données fictives.",
    points: ["ERP, CRM, données, support, projets : qui fait quoi", "Ateliers ChatGPT, Copilot, NotebookLM : bien demander, vérifier, gagner du temps", "Les bons réflexes cyber face à l'hameçonnage et aux fuites de données"],
  },
  {
    pour: "Directions des systèmes d'information",
    titre: "Piloter le système d'information",
    format: "Une journée, trois ou quatre modules au choix",
    texte: "Le temps de recul de fin d'année : où en est la DSI, et ce qu'elle doit préparer avec les métiers.",
    points: ["Maturité et organisation de la DSI", "Schéma directeur, portefeuille projets, gouvernance avec les métiers", "Développement, données, support aux utilisateurs, ERP", "IA et conduite du changement", "Cybersécurité : NIS 2, continuité, plan de réponse", "Green IT et engagements RSE"],
  },
];

const ENSEIGNEMENT = {
  pour: "Écoles, universités et associations",
  titre: "Comprendre le numérique en entreprise",
  format: "Une journée ou un module",
  texte: "Une vision d'ensemble pour les futurs commerciaux et managers : les directions métiers et leurs logiciels (ERP, CRM, BI), les données, le développement, le support aux utilisateurs, l'IA, la cybersécurité, et comment on mène une transformation.",
  points: ["Cas pratiques et jeux de rôle", "Quiz sur téléphone, moyenne de la classe en direct", "Exemples réels, chiffrés et sourcés"],
};

type Offre = { pour: string; titre: string; format: string; texte: string; points: string[] };
function Carte({ o, phare = false, id }: { o: Offre; phare?: boolean; id: string }) {
  return (
    <section id={id} className="offre" style={{ background: C.card, border: `1px solid ${phare ? C.vert : C.bord}`, borderRadius: "14px", padding: "clamp(1.3rem, 3vw, 1.7rem)", display: "flex", flexDirection: "column" }}>
      <div style={{ fontSize: "0.72rem", fontWeight: 700, color: C.vert, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.5rem" }}>{o.pour}</div>
      <h3 style={{ fontSize: phare ? "1.6rem" : "1.25rem", fontWeight: 800, margin: "0 0 0.3rem" }}>{o.titre}</h3>
      <div style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.55)", marginBottom: "0.9rem" }}>{o.format}</div>
      <p style={{ color: C.txt, lineHeight: 1.65, margin: "0 0 1rem" }}>{o.texte}</p>
      <ul style={{ color: C.txt, lineHeight: 1.6, margin: 0, paddingLeft: "1.1rem", listStyle: "disc", columns: phare ? "2 300px" : undefined, columnGap: "2rem" }}>
        {o.points.map((p) => <li key={p} style={{ marginBottom: "0.35rem", breakInside: "avoid" }}>{p}</li>)}
      </ul>
    </section>
  );
}
const titreBloc = { fontSize: "1.4rem", fontWeight: 900, margin: "2.6rem 0 1rem" } as const;


export default function Formation() {
  return (
    <main lang="fr" style={{ background: C.bg, color: "#fff", minHeight: "100vh", padding: "5vw 6%", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column" }}>
      <div style={{ maxWidth: "1200px", width: "100%", margin: "0 auto", flex: 1 }}>
        <Link href="/" style={{ color: C.vert, textDecoration: "none", fontSize: "0.9rem" }}>← Retour au site</Link>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", margin: "1.5rem 0 1rem" }}>
          <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{ borderRadius: "22%" }} />
          <div style={{ fontSize: "0.75rem", fontWeight: 700, color: C.vert, letterSpacing: "0.1em" }}>OCTOPUS LINE CONSEIL · FORMATION</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "2rem", flexWrap: "wrap", marginBottom: "2.4rem" }}>
          <div style={{ flex: "1 1 420px" }}>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 2.8rem)", fontWeight: 900, margin: "0 0 1rem" }}>Formation et séminaires</h1>
        <p style={{ color: C.txt, lineHeight: 1.8, fontSize: "1.1rem", margin: "0 0 1rem", maxWidth: "62ch" }}>
          Transmettre fait partie du métier. J&apos;interviens auprès d&apos;étudiants, de comités de direction, d&apos;équipes métiers et d&apos;équipes informatiques, sur le numérique, l&apos;IA et la cybersécurité, avec l&apos;expérience de vingt ans en direction des systèmes d&apos;information.
        </p>
        <p style={{ color: "#fff", lineHeight: 1.7, fontSize: "1.05rem", margin: "0", maxWidth: "62ch", borderLeft: `3px solid ${C.vert}`, paddingLeft: "1rem" }}>
          Le fil rouge : les métiers utilisent déjà l&apos;IA, souvent sans cadre. Leurs outils doivent être pilotés et gouvernés, pas interdits, et les équipes formées et mises à jour : la formation fait partie de la conduite du changement.
        </p>
          </div>
          <Eventail />
        </div>

        <div aria-label="Trois sujets d'actualité dans toutes nos formations" style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "0.8rem 1.4rem", border: `1px solid ${C.vert}`, borderRadius: "14px", padding: "1rem 1.4rem", margin: "0 0 2rem" }}>
          <span style={{ fontWeight: 800, color: "#fff", fontSize: "1.05rem" }}>Trois sujets d&apos;actualité dans toutes nos formations</span>
          {["Intelligence artificielle", "Cybersécurité", "Green IT et conformité"].map((t) => (
            <span key={t} style={{ background: C.vert, color: "#0b1622", fontWeight: 700, borderRadius: "999px", padding: "0.35rem 0.9rem", fontSize: "0.95rem" }}>{t}</span>
          ))}
        </div>

        <Carte o={PHARE} phare id="f-ia" />

        <h2 style={titreBloc}>Entreprises</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "1.2rem" }}>
          {ENTREPRISES.map((o, i) => <Carte key={o.pour} o={o} id={["f-comex", "f-metiers", "f-dsi"][i]} />)}
        </div>

        <h2 style={titreBloc}>Enseignement</h2>
        <div style={{ marginBottom: "1.2rem" }}><Carte o={ENSEIGNEMENT} id="f-ecoles" /></div>
        <div style={{ background: C.card, border: `1px solid ${C.bord}`, borderRadius: "14px", padding: "clamp(1.3rem, 3vw, 1.7rem)", marginBottom: "2.4rem" }}>
          <h3 style={{ fontSize: "1.15rem", fontWeight: 800, margin: "0 0 0.3rem" }}>L&apos;actualité entre en classe</h3>
          <p style={{ color: C.txt, margin: "0 0 1.1rem", fontSize: "0.95rem" }}>Trois sujets qui font réagir, traités pendant la matinée.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "1rem" }}>
            {[
              { t: "Intelligence artificielle", img: "/formation/actu-ia.jpg", alt: "Extrait du support : l'IA est déjà dans votre journée, six exemples dessinés", c: "85 %", l: "des 18-24 ans ont déjà utilisé l'IA générative", s: "Et au travail ? Trois règles pour s'en servir sans risque." },
              { t: "Cybersécurité", img: "/formation/actu-cyber.jpg", alt: "Extrait du support : quand l'éditeur est attaqué, ses clients s'arrêtent", c: "2 jours", l: "sans logiciel de gestion après une cyberattaque", s: "Un cas français récent, puis un quiz." },
              { t: "Green IT et conformité", img: "/formation/actu-green.jpg", alt: "Extrait du support : RGPD, conformité, RSE, ce que le client doit prouver", c: "4,4 %", l: "de l'empreinte carbone de la France vient du numérique", s: "RGPD, RSE, loi cyber : ce que l'acheteur va vérifier." },
            ].map((x) => (
              <div key={x.t} style={{ borderLeft: `3px solid ${C.vert}`, paddingLeft: "0.9rem" }}>
                <div style={{ fontSize: "0.8rem", fontWeight: 700, color: C.vert, letterSpacing: "0.05em" }}>{x.t.toUpperCase()}</div>
                <div style={{ fontSize: "1.8rem", fontWeight: 900, color: "#E8C46A", margin: "0.2rem 0" }}>{x.c}</div>
                <div style={{ color: "#fff", fontSize: "0.95rem", lineHeight: 1.5, minHeight: "3em" }}>{x.l}</div>
                <img src={x.img} alt={x.alt} loading="lazy" style={{ width: "100%", height: "auto", borderRadius: "8px", margin: "0.7rem 0 0.2rem", display: "block" }} />
                <div style={{ color: C.txt, fontSize: "0.9rem", lineHeight: 1.5, marginTop: "0.4rem" }}>{x.s}</div>
              </div>
            ))}
          </div>
          <p style={{ color: C.txt, fontSize: "0.75rem", margin: "1rem 0 0" }}>Sources : Crédoc, baromètre du numérique 2026 ; Livres Hebdo, novembre 2026 ; Ademe et Arcep, données 2022.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: "1.2rem", marginBottom: "1.2rem" }}>
          <section style={{ border: `1px solid ${C.bord}`, borderRadius: "14px", padding: "clamp(1.3rem, 3vw, 1.7rem)" }}>
            <h2 style={{ fontSize: "1.2rem", fontWeight: 800, margin: "0 0 0.8rem" }}>Pour qui ?</h2>
            <p style={{ color: C.txt, lineHeight: 1.7, margin: 0 }}>Dirigeants et membres de comité de direction, directeurs financiers, DSI et responsables informatiques, responsables métiers et chefs de projet, managers et leurs équipes, étudiants.</p>
          </section>
          <section style={{ border: `1px solid ${C.bord}`, borderRadius: "14px", padding: "clamp(1.3rem, 3vw, 1.7rem)" }}>
            <h2 style={{ fontSize: "1.2rem", fontWeight: 800, margin: "0 0 0.8rem" }}>Formats</h2>
            <ul style={{ color: C.txt, lineHeight: 1.7, margin: 0, paddingLeft: "1.1rem", listStyle: "disc" }}>
              <li><b style={{ color: "#fff" }}>Intra-entreprise</b> : pour vos équipes, dans vos locaux ou à distance.</li>
              <li><b style={{ color: "#fff" }}>Sur mesure</b> : un programme construit à partir de vos cas et de vos outils.</li>
              <li><b style={{ color: "#fff" }}>Écoles et associations</b> : modules intégrés à vos cursus.</li>
            </ul>
          </section>
        </div>

        <section style={{ background: C.card, border: `1px solid ${C.bord}`, borderRadius: "14px", padding: "clamp(1.3rem, 4vw, 2rem)", marginBottom: "1.2rem" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 800, margin: "0 0 0.6rem" }}>Un contenu adapté, pas un catalogue</h2>
          <p style={{ color: C.txt, lineHeight: 1.7, margin: "0 0 1.4rem", maxWidth: "70ch" }}>
            Une matinée ne couvre pas tout. Vous choisissez les thèmes selon votre contexte, dans vos locaux ou à distance, et chaque intervention s&apos;appuie sur des cas publics et sourcés.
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

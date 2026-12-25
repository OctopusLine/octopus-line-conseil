import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Actualités : la veille IA, cybersécurité et numérique · Octopus Line Conseil",
  description: "Chaque mois, une sélection de publications utiles aux dirigeants sur l'IA, la cybersécurité et le numérique, avec la lecture d'un DSI.",
  alternates: { canonical: "/actualites" },
};

const C = { bg: "#101C2B", card: "#18283A", vert: "#6fd3bd", or: "#c9a24a", txt: "rgba(255,255,255,0.75)", gris: "rgba(255,255,255,0.55)", bord: "rgba(111,211,189,0.2)" };

// Pour ajouter une actualité : copier un bloc en tête de liste (la plus récente en premier).
const NEWS = [
  {
    date: "Décembre 2026",
    theme: "IA · Modèles",
    titre: "Claude et ChatGPT : une nouvelle génération de modèles, encore plus puissants",
    source: "Économie Matin · publié le 22 décembre 2026",
    url: "https://www.economiematin.fr/intelligence-artificielle-openai-anthropic-claude-5-6-gpt-6-2-cyber",
    resume: "Le 21 décembre, Anthropic a lancé Claude Opus 5.6 et Sonnet 5.6, en progrès sur la programmation, le raisonnement et les tâches complexes, à prix inchangés. OpenAI a présenté le même jour GPT-6.2 Cyber, spécialisé dans la recherche et la correction de failles de sécurité, réservé à des clients sélectionnés. Les chiffres de performance cités viennent pour l'essentiel des éditeurs eux-mêmes.",
    lecture: "Un nouveau modèle sort presque chaque mois : choisir « le meilleur » n'est plus le sujet. Ce qui crée de la valeur, c'est de tester les modèles sur vos propres cas d'usage, de ne pas dépendre d'un seul éditeur et de piloter les coûts. Côté cyber, c'est un tournant : les modèles qui trouvent des failles en série existent, les meilleurs sont réservés à quelques clients, et les attaquants disposent déjà de modèles ouverts. Vos logiciels vont être fouillés plus vite que vous ne les corrigez : c'est un argument de plus pour traiter NIS2 sans attendre.",
  },
  {
    date: "Décembre 2026",
    theme: "Cybersécurité · NIS2",
    titre: "NIS2 : la loi française est adoptée, place à la mise en œuvre",
    source: "Le Monde Informatique · publié le 16 décembre 2026",
    url: "https://www.lemondeinformatique.fr/it-direction/nis-2-la-france-adopte-enfin-son-projet-de-loi-sur-la-cybersecurite",
    resume: "Le Parlement a définitivement adopté le 15 décembre la loi Résilience, qui transpose NIS2 avec les directives REC et DORA. Environ 15 000 organisations de 18 secteurs sont concernées, contre 500 auparavant, avec une alerte d'incident sous 24 h, une notification sous 72 h et des amendes jusqu'à 10 M€ ou 2 % du chiffre d'affaires mondial. Les décrets d'application doivent encore préciser les objectifs de sécurité.",
    lecture: "Les décrets ne sont pas encore publiés, mais il ne faut pas attendre : le référentiel de l'ANSSI (ReCyF) donne déjà les mesures attendues. Trois chantiers à ouvrir dès maintenant : vérifier si vous êtes entité essentielle ou importante, mesurer l'écart avec le ReCyF, et tester la procédure de notification sous 24 h et 72 h. La direction générale est responsable : le sujet se traite en CODIR, pas seulement à la DSI.",
  },
  {
    date: "Décembre 2026",
    theme: "IA · AI Act",
    titre: "AI Act : ce qui s'applique déjà, ce que l'omnibus reporte",
    source: "ActuIA · publié le 6 octobre 2026",
    url: "https://www.actuia.com/actualite/calendrier-ai-act-ce-qui-sapplique-ce-quelomnibus-reporte/",
    resume: "Le règlement omnibus (UE) 2026/1744 décale les obligations des systèmes d'IA à haut risque au 2 décembre 2027 pour l'annexe III (emploi, crédit, éducation, biométrie) et au 2 août 2028 pour l'annexe I. Les pratiques interdites, la formation des équipes à l'IA et les règles de transparence s'appliquent déjà, et deux nouvelles interdictions sont en vigueur depuis le 2 décembre 2026.",
    lecture: "Un report n'est pas une annulation. 2027 sert à savoir qui utilise quelle IA, sur quelles données et avec quels droits, à classer ce qui pourrait être à haut risque, notamment en RH, et à installer le comité IA. Les entreprises qui attendront fin 2027 devront tout faire en quelques mois.",
  },
  {
    date: "Décembre 2026",
    theme: "IA · Gouvernance",
    titre: "Le guide ISO 42001 : système de management de l'IA",
    source: "IT Social · livre blanc FeelAgile, publié le 15 janvier 2026",
    url: "https://itsocial.fr/contenus/livres-blancs/le-guide-iso-42001-systeme-de-management-de-lia-lb-landing-feelagile/",
    resume: "Les principes de la norme ISO/IEC 42001, une méthode pour structurer un système de management de l'IA, les liens avec l'AI Act et le RGPD, et une feuille de route vers la certification.",
    lecture: "L'ISO 42001 fait pour l'IA ce que l'ISO 27001 fait pour la sécurité : des rôles, des risques, des contrôles et une amélioration continue. Pour un dirigeant, c'est le moyen le plus simple de montrer à un client, un auditeur ou un assureur que l'usage de l'IA est maîtrisé, et de se préparer à l'AI Act sans partir de zéro.",
  },
];

export default function Actualites() {
  return (
    <main lang="fr" style={{ background: C.bg, color: "#fff", minHeight: "100vh", padding: "5vw 6%", fontFamily: "Inter, sans-serif", display: "flex", flexDirection: "column" }}>
      <div style={{ maxWidth: "1100px", width: "100%", margin: "0 auto", flex: 1 }}>
        <Link href="/" style={{ color: C.vert, textDecoration: "none", fontSize: "0.9rem" }}>← Retour au site</Link>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", margin: "1.5rem 0 1rem" }}>
          <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{ borderRadius: "22%" }} />
          <div style={{ fontSize: "0.75rem", fontWeight: 700, color: C.vert, letterSpacing: "0.1em" }}>OCTOPUS LINE CONSEIL · ACTUALITÉS</div>
        </div>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 2.8rem)", fontWeight: 900, margin: "0 0 1rem", letterSpacing: "-0.03em" }}>
          La veille du mois, <span style={{ color: C.vert }}>lue par un DSI.</span>
        </h1>
        <p style={{ color: C.txt, lineHeight: 1.7, margin: "0 0 2.2rem", maxWidth: "68ch", fontSize: "1.05rem" }}>
          IA, cybersécurité, conformité, numérique : chaque mois, une sélection de publications utiles aux dirigeants, avec ce qu&apos;il faut en retenir pour votre entreprise.
        </p>

        <div style={{ display: "grid", gap: "1.2rem" }}>
          {NEWS.map((n) => (
            <article key={n.titre} style={{ background: C.card, border: `1px solid ${C.bord}`, borderRadius: "14px", padding: "clamp(1.2rem, 3vw, 1.8rem)" }}>
              <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap", fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.6rem" }}>
                <span style={{ color: C.or }}>{n.date}</span>
                <span style={{ color: C.vert }}>{n.theme}</span>
              </div>
              <h2 style={{ fontSize: "clamp(1.25rem, 2.6vw, 1.55rem)", fontWeight: 900, margin: "0 0 0.4rem" }}>{n.titre}</h2>
              <div style={{ color: C.gris, fontSize: "0.85rem", marginBottom: "1rem" }}>{n.source}</div>
              <p style={{ color: C.txt, lineHeight: 1.65, margin: "0 0 1rem" }}>{n.resume}</p>
              <div style={{ background: "rgba(111,211,189,0.06)", borderLeft: `3px solid ${C.vert}`, borderRadius: "6px", padding: "0.9rem 1rem", margin: "0 0 1.1rem" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 800, color: C.vert, letterSpacing: "0.08em", marginBottom: "0.35rem" }}>NOTRE LECTURE</div>
                <p style={{ color: "#fff", lineHeight: 1.65, margin: 0 }}>{n.lecture}</p>
              </div>
              <a href={n.url} target="_blank" rel="noopener noreferrer" style={{ color: C.vert, fontWeight: 800, textDecoration: "none" }}>Lire la publication ↗</a>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "2.5rem", background: "rgba(111,211,189,0.04)", border: `1px solid ${C.bord}`, borderRadius: "14px", padding: "1.4rem", display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap", justifyContent: "space-between" }}>
          <div style={{ color: C.txt, maxWidth: "60ch" }}>Une de ces actualités concerne votre entreprise ? Parlons-en 30 minutes.</div>
          <a href="https://calendly.com/woilide_nagmar" target="_blank" rel="noopener noreferrer" style={{ background: C.or, color: "#101C2B", fontWeight: 800, padding: "12px 20px", borderRadius: "6px", textDecoration: "none" }}>Prendre rendez-vous</a>
        </div>
      </div>
    </main>
  );
}

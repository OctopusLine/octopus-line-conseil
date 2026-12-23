import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Méthode : diagnostic et stratégie SI · Octopus Line Conseil",
  description: "État des lieux de la DSI, bilan de l'organisation, plan d'action, maturité de la DSI, schéma directeur et pilotage : la méthode Octopus Line Conseil.",
};

const C = { bg: "#020b18", card: "#071120", vert: "#6fd3bd", txt: "rgba(255,255,255,0.75)", gris: "rgba(255,255,255,0.55)", bord: "rgba(111,211,189,0.2)" };
const carte = { background: C.card, border: `1px solid ${C.bord}`, borderRadius: "14px", padding: "clamp(1.2rem, 3vw, 1.6rem)" } as const;
const grille = (min: number) => ({ display: "grid", gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}px), 1fr))`, gap: "1rem" }) as const;
const h2 = { fontSize: "clamp(1.4rem, 3vw, 1.8rem)", fontWeight: 900, margin: "3rem 0 0.5rem" } as const;
const intro = { color: C.txt, lineHeight: 1.7, margin: "0 0 1.4rem", maxWidth: "68ch" } as const;

function Etape({ n, titre, children }: { n: string; titre: string; children: React.ReactNode }) {
  return (
    <div style={carte}>
      <div style={{ fontSize: "0.72rem", fontWeight: 700, color: C.vert, letterSpacing: "0.08em", marginBottom: "0.4rem" }}>{n}</div>
      <h3 style={{ fontSize: "1.1rem", fontWeight: 800, margin: "0 0 0.6rem" }}>{titre}</h3>
      <div style={{ color: C.txt, lineHeight: 1.65, fontSize: "0.95rem" }}>{children}</div>
    </div>
  );
}

export default function Methode() {
  return (
    <main lang="fr" style={{ background: C.bg, color: "#fff", minHeight: "100vh", padding: "5vw 6%", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column" }}>
      <div style={{ maxWidth: "1200px", width: "100%", margin: "0 auto", flex: 1 }}>
        <Link href="/" style={{ color: C.vert, textDecoration: "none", fontSize: "0.9rem" }}>← Retour au site</Link>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", margin: "1.5rem 0 1rem" }}>
          <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{ borderRadius: "22%" }} />
          <div style={{ fontSize: "0.75rem", fontWeight: 700, color: C.vert, letterSpacing: "0.1em" }}>OCTOPUS LINE CONSEIL · MÉTHODE</div>
        </div>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 2.8rem)", fontWeight: 900, margin: "0 0 1rem" }}>Diagnostic et stratégie SI : la méthode</h1>
        <p style={{ ...intro, fontSize: "1.1rem" }}>
          Les mêmes outils, éprouvés de mission en mission : un état des lieux factuel, une organisation regardée en face, un plan d&apos;action chiffré, puis une DSI qui pilote avec les métiers.
        </p>

        <h2 style={h2}>1. L&apos;état des lieux</h2>
        <p style={intro}>Rencontres avec l&apos;équipe informatique, les métiers et la direction, et un point précis sur la cybersécurité : exposition, sauvegardes, accès, continuité. Le constat tient en une page, lisible par un comité de direction.</p>
        <div style={grille(230)}>
          <Etape n="LE BILAN" titre="Trois niveaux de lecture">
            <span style={{ color: "#7ee2a8" }}>Points positifs</span> : ce qui marche et sur quoi s&apos;appuyer.<br />
            <span style={{ color: "#f5c26b" }}>Points d&apos;attention</span> : pilotage, méthodes, outils à structurer.<br />
            <span style={{ color: "#ff8a80" }}>Points critiques</span> : ressources clés, compétences, dépendances à traiter d&apos;abord.
          </Etape>
          <Etape n="L'ORGANISATION" titre="Forces et faiblesses, rôle par rôle">
            Chaque fonction de la DSI est regardée : compétences, autonomie, posture, documentation, relais en cas d&apos;absence. Objectif : repérer les dépendances à une seule personne. Restitué à la direction, jamais affiché.
          </Etape>
          <Etape n="LA SYNTHÈSE" titre="Forces, faiblesses, opportunités, menaces">
            S&apos;appuyer sur les forces, compenser les faiblesses, saisir les opportunités (données, IA, automatisation), anticiper les menaces (continuité de service, cybersécurité).
          </Etape>
        </div>

        <h3 style={{ fontSize: "1.25rem", fontWeight: 800, margin: "2.2rem 0 0.4rem" }}>Lire l&apos;architecture : ce qui manque compte autant que ce qui existe</h3>
        <p style={intro}>Chaque état des lieux passe par une carte du système d&apos;information, couche par couche, avec le nombre d&apos;applications, la part développée en interne et les flux qui passent directement d&apos;une base à l&apos;autre. Les briques absentes, en rouge, expliquent souvent la lenteur des projets et la fragilité des échanges.</p>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(150px, 190px) 1fr minmax(150px, 200px)", gap: "1rem" }} className="archi">
          <div style={{ background: "#0d2236", borderRadius: "12px", padding: "1rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            <div style={{ color: "#e3b55b", fontWeight: 800, fontSize: "0.78rem", letterSpacing: "0.1em", textAlign: "center", marginBottom: "0.3rem" }}>SÉCURITÉ ET ACCÈS</div>
            {["Accès distant et double authentification", "Annuaire et comptes", "Protection des postes", "Messagerie protégée", "Surveillance (SOC)", "Gestion des habilitations"].map((x) => (
              <div key={x} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "0.6rem", fontSize: "0.82rem", textAlign: "center", color: C.txt }}>{x}</div>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
            {[
              { c: "POSTE DE TRAVAIL ET COLLABORATIF", b: [["Bureautique", "messagerie, partage"], ["Gestion documentaire", "documents, archives"], ["Sites et extranet", "site, portails clients"], ["IA bureautique", "assistants, création"]] },
              { c: "APPLICATIONS MÉTIER · SOCLE ERP COMMUN", b: [["Cœur de métier", "R&D, qualité, production, réglementaire, logistique, commercial"], ["Fonctions support", "achats, finance, RH, maintenance, support"], ["Développements internes", "à recenser et documenter"], ["Systèmes externes", "banques, portails, partenaires"]] },
              { c: "BASES DE DONNÉES", b: [["Bases applicatives", "une par application, souvent"], ["Bases bureautiques", "fichiers et petites bases"], ["BI et reporting", "indicateurs, tableaux de bord"]] },
            ].map((l) => (
              <div key={l.c}>
                <div style={{ color: "#e3b55b", fontWeight: 800, fontSize: "0.72rem", letterSpacing: "0.1em", marginBottom: "0.4rem" }}>{l.c}</div>
                <div style={grille(150)}>
                  {l.b.map(([t, d]) => (
                    <div key={t} style={{ background: C.card, border: `1px solid ${C.bord}`, borderRadius: "10px", padding: "0.75rem", textAlign: "center" }}>
                      <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{t}</div>
                      <div style={{ color: C.gris, fontSize: "0.8rem", marginTop: "0.2rem" }}>{d}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div>
              <div style={{ color: "#e3b55b", fontWeight: 800, fontSize: "0.72rem", letterSpacing: "0.1em", marginBottom: "0.4rem" }}>PILOTAGE, RÉFÉRENTIELS ET DONNÉES</div>
              <div style={grille(150)}>
                {["Référentiel de données maître", "Bus applicatif et passerelle d'API", "Entrepôt de données", "Supervision et ordonnanceur"].map((t) => (
                  <div key={t} style={{ background: "rgba(255,90,90,0.07)", border: "1px solid rgba(255,120,110,0.55)", borderRadius: "10px", padding: "0.75rem", textAlign: "center" }}>
                    <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "#ff9a8f" }}>{t}</div>
                    <div style={{ color: "#ff9a8f", fontSize: "0.8rem", marginTop: "0.2rem", fontStyle: "italic" }}>souvent absent</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ background: "#0d2236", borderRadius: "12px", padding: "1rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            <div style={{ color: "#e3b55b", fontWeight: 800, fontSize: "0.78rem", letterSpacing: "0.1em", textAlign: "center", marginBottom: "0.3rem" }}>INFRASTRUCTURE</div>
            {["Serveurs et hébergement", "Réseau et sites", "Messagerie et collaboration", "Postes et mobilité", "Plateforme de développement", "Outils de la DSI"].map((x) => (
              <div key={x} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "0.6rem", fontSize: "0.82rem", textAlign: "center", color: C.txt }}>{x}</div>
            ))}
          </div>
        </div>
        <p style={{ color: "#fff", fontWeight: 700, lineHeight: 1.6, margin: "1.2rem 0 0", borderLeft: `3px solid ${C.vert}`, paddingLeft: "1rem", maxWidth: "70ch" }}>
          Sans brique d&apos;intégration ni référentiel, les applications s&apos;empilent et les échanges passent directement de base en base : chaque évolution devient un risque.
        </p>
        <style>{`@media (max-width: 640px) { .archi { grid-template-columns: 1fr !important; } }`}</style>

        <h2 style={h2}>2. Le plan d&apos;action</h2>
        <p style={intro}>Chaque besoin devient une action, avec un responsable et un objectif mesurable. Les premiers gains arrivent vite.</p>
        <div style={{ ...carte, overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: C.txt, fontSize: "0.92rem", minWidth: "560px" }}>
            <thead>
              <tr style={{ color: C.vert, textAlign: "left" }}>
                {["Besoin", "Action clé", "Objectif"].map((t) => <th key={t} style={{ padding: "0.5rem 0.7rem", borderBottom: `1px solid ${C.bord}` }}>{t}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                ["Pilotage des projets", "Comités projet, jalons, priorités partagées", "Un pilotage clair et anticipé"],
                ["Architecture et données", "Architecture cible, flux et référentiels", "Un SI plus simple à faire évoluer"],
                ["Continuité de service", "Binômes, relais externe, documentation", "Plus de dépendance à une seule personne"],
                ["Compétences", "Recrutements ciblés, montée en compétences", "Une équipe dimensionnée pour la croissance"],
                ["Support utilisateurs", "Périmètre clarifié, niveau 1 renforcé", "Un service fiable et mesuré"],
              ].map((l) => (
                <tr key={l[0]}>{l.map((c, i) => <td key={i} style={{ padding: "0.55rem 0.7rem", borderBottom: "1px solid rgba(255,255,255,0.06)", color: i === 0 ? "#fff" : C.txt, fontWeight: i === 0 ? 700 : 400 }}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 style={h2}>3. Aujourd&apos;hui, votre DSI est positionnée comment ?</h2>
        <p style={intro}>
          Cinq niveaux de maturité, de l&apos;informatique au numérique. Le diagnostic situe la DSI aujourd&apos;hui, puis fixe une cible à 12 et à 24 mois.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: "0.8rem", alignItems: "end" }}>
          {[
            { t: "Fournisseur de moyens IT", d: "Met à disposition des ressources et des compétences.", m: "« Best effort » · centre de ressources", z: "Informatique", h: 0 },
            { t: "Développeur et intégrateur d'outils", d: "Développe en interne et intègre des solutions.", m: "« Make or buy » · centre de coûts", z: "Informatique", h: 1 },
            { t: "Prestataire de services IT", d: "Catalogue de services, engagements de niveau de service, pilotage contractuel.", m: "Contractuel · centre de services", z: "Système d'information", h: 2 },
            { t: "Partenaire stratégique des métiers", d: "Construit les solutions avec les directions métier.", m: "Partenarial · centre de valeur", z: "Système d'information", h: 3 },
            { t: "Créateur de valeur nouvelle", d: "Refonte des processus, nouveaux usages, données et IA industrialisées.", m: "« Business enabler » · centre d'innovation", z: "Numérique", h: 4 },
          ].map((n, i) => (
            <div key={n.t} style={{ ...carte, marginBottom: `${n.h * 1.1}rem`, borderColor: i === 4 ? C.vert : C.bord }}>
              <div style={{ fontSize: "0.7rem", fontWeight: 700, color: C.vert, letterSpacing: "0.08em", marginBottom: "0.4rem" }}>NIVEAU {i + 1} · {n.z.toUpperCase()}</div>
              <h3 style={{ fontSize: "1.02rem", fontWeight: 800, margin: "0 0 0.5rem" }}>{n.t}</h3>
              <p style={{ color: C.txt, lineHeight: 1.55, fontSize: "0.9rem", margin: "0 0 0.6rem" }}>{n.d}</p>
              <div style={{ color: C.gris, fontSize: "0.8rem", fontStyle: "italic" }}>{n.m}</div>
            </div>
          ))}
        </div>

        <h3 style={{ fontSize: "1.25rem", fontWeight: 800, margin: "2.2rem 0 0.4rem" }}>Fiable d&apos;abord, partenaire ensuite : quatre rôles à tenir</h3>
        <p style={intro}>Une DSI mature tient les quatre. La plupart commencent par garantir ; les trois autres rôles s&apos;installent avec les directions métier.</p>
        <div style={grille(220)}>
          <Etape n="1 · ARBITRER" titre="Partenaire stratégique">Compréhension des enjeux, schéma directeur aligné, programme de transformation, travail transversal avec les métiers.</Etape>
          <Etape n="2 · VALORISER" titre="Co-moteur de l'innovation">Veille, nouveaux usages construits avec les métiers, prototypes sur les données et l&apos;IA, mesure de la valeur.</Etape>
          <Etape n="3 · TRANSFORMER" titre="Agent du changement">Mode projet collaboratif, comités de pilotage, jalons et arbitrages, cycles adaptés au contexte.</Etape>
          <Etape n="4 · GARANTIR" titre="Opérateur de l'excellence opérationnelle">Qualité de service mesurée, conformité, sécurité, continuité, production et support optimisés.</Etape>
        </div>
        <div style={{ ...carte, marginTop: "1rem" }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 800, margin: "0 0 0.6rem" }}>L&apos;ambition : le partenaire des métiers et de la direction</h3>
          <ol style={{ color: C.txt, lineHeight: 1.7, margin: 0, paddingLeft: "1.2rem" }}>
            <li>Aligner le système d&apos;information sur la stratégie de l&apos;entreprise.</li>
            <li>Piloter la transformation numérique et la conduite du changement.</li>
            <li>Mener les projets de façon efficace et agile, pour réduire le délai de mise sur le marché.</li>
            <li>Innover avec les métiers, par la veille et la structuration des données.</li>
            <li>Améliorer le quotidien : qualité de service, conformité, sécurité, support.</li>
          </ol>
        </div>

        <h2 style={h2}>4. Du schéma directeur au changement des pratiques</h2>
        <p style={intro}>Quand chaque projet est arbitré seul, au fil des demandes, le SI se construit par accident. Trois étapes s&apos;enchaînent, à partir de trois regards : business, métiers et informatique. Une seule des trois ne suffit pas.</p>
        <div style={grille(230)}>
          <Etape n="ÉTAPE 1 · LE CADRE" titre="Schéma directeur SI">
            Cible à trois ans : applications, données, infrastructure. Trajectoire séquencée et chiffrée, scénarios d&apos;investissement comparés, validée en comité de direction. En général 3 à 4 mois, avec les directions métier.
          </Etape>
          <Etape n="ÉTAPE 2 · L'EXÉCUTION" titre="Plan de transformation">
            Feuille de route sur 24 mois découpée en vagues, portefeuille arbitré selon la capacité réelle, budget pluriannuel, indicateurs de valeur, de coût et de risque. Piloté en comité de pilotage.
          </Etape>
          <Etape n="ÉTAPE 3 · LES USAGES" titre="Conduite du changement">
            Sponsors métier et réseau d&apos;utilisateurs clés, communication et formation, accompagnement des usages, documentation, mesure de l&apos;adoption et de la valeur.
          </Etape>
        </div>
        <p style={{ color: "#fff", fontWeight: 700, lineHeight: 1.6, margin: "1.2rem 0 0", borderLeft: `3px solid ${C.vert}`, paddingLeft: "1rem", maxWidth: "70ch" }}>
          Un schéma directeur sans plan de transformation reste un document ; un plan de transformation sans conduite du changement reste une intention.
        </p>

        <h3 style={{ fontSize: "1.25rem", fontWeight: 800, margin: "2.2rem 0 0.4rem" }}>Quatre outils pour piloter au quotidien</h3>
        <p style={intro}>Le schéma directeur fixe le cap. Ces outils le font vivre.</p>
        <div style={grille(230)}>
          <Etape n="FEUILLE DE ROUTE" titre="Co-construite avec les métiers">
            Collecte régulière des besoins, fiche projet construite ensemble, priorités validées par le comité de direction, portefeuille piloté en binôme DSI et métier, indicateurs d&apos;avancement, de valeur et de budget.
          </Etape>
          <Etape n="PLAN DE CHARGE" titre="La capacité à faire, rendue visible">
            Projets, maintenance, support et formations face aux jours disponibles. Des dates de déploiement réalistes et des équipes plus sereines.
          </Etape>
          <Etape n="BUDGET" titre="Piloté par la valeur">
            Feuille de route, obsolescence, exigences réglementaires et aléas. Suivi de l&apos;engagé et du reste à engager, et mesure de la valeur créée.
          </Etape>
          <Etape n="SÉCURITÉ ET CONFORMITÉ" titre="Une politique posée, puis tenue">
            Menaces et exigences (RGPD, NIS 2), niveau de maturité, gouvernance et feuille de route, formation des équipes, amélioration continue.
          </Etape>
        </div>

        <div style={{ ...carte, marginTop: "3rem", display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ margin: 0, color: "#fff", fontSize: "1.05rem", fontWeight: 700, maxWidth: "52ch" }}>Un état des lieux de votre DSI, restitué en quatre semaines à votre comité de direction.</p>
          <Link href="/#contact" style={{ background: C.vert, color: "#02121a", padding: "14px 26px", borderRadius: "6px", fontWeight: 800, textDecoration: "none" }}>En parler →</Link>
        </div>
      </div>
      <footer style={{ maxWidth: "1200px", width: "100%", margin: "3rem auto 0", fontSize: "0.85rem", color: C.gris }}>
        © 2026 Octopus Line Conseil · <Link href="/mentions-legales" style={{ color: "inherit" }}>Mentions légales</Link> · <Link href="/formation" style={{ color: "inherit" }}>Formation</Link>
      </footer>
    </main>
  );
}

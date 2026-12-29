import type { Metadata } from "next";
import OfferPage, { type Offer } from "../OfferPage";

export const metadata: Metadata = {
  title: "Schéma directeur SI et feuille de route · Octopus Line Conseil",
  description: "Diagnostic SI et schéma directeur sur la Côte d'Azur : aligner le système d'information sur la stratégie, prioriser les projets et présenter une trajectoire chiffrée à la direction générale.",
};

const fr: Offer = {
  icon: "graph",
  label: "Schéma directeur SI",
  title: "Une trajectoire SI claire,",
  accent: "validée par la direction générale.",
  intro: "Trop de projets, des priorités qui changent, un budget difficile à défendre : le système d'information avance sans cap partagé. Nous posons le diagnostic, nous construisons avec les métiers une cible et une feuille de route chiffrée, et nous la présentons au COMEX pour décision.",
  signals: [
    "Vos projets SI s'empilent sans priorités partagées avec les métiers.",
    "Votre ERP ou vos applications arrivent en fin de vie.",
    "La direction générale vous demande une trajectoire et un budget sur 3 à 5 ans.",
    "Une croissance, une acquisition ou une réorganisation change la donne.",
  ],
  steps: [
    { w: "Semaines 1 à 4", t: "Diagnostic", d: "Entretiens avec la direction et les métiers, cartographie des applications et des données, coûts, risques et maturité IA et cyber." },
    { w: "Semaines 4 à 8", t: "Cible et scénarios", d: "Architecture et organisation cibles, deux ou trois scénarios comparés par la valeur, le coût, le délai et le risque." },
    { w: "Semaines 8 à 12", t: "Feuille de route et décision", d: "Projets priorisés par vagues, budget et ressources, gouvernance, présentation au COMEX. Pilotage de la mise en œuvre si vous le souhaitez." },
  ],
  deliverables: [
    "Un diagnostic du SI partagé avec les métiers",
    "Une cible applicative, data et organisationnelle",
    "Une feuille de route sur 3 à 5 ans, chiffrée et priorisée",
    "Un support de décision pour le COMEX",
  ],
  duration: "Durée type : 2 à 4 mois",
  proof: [
    { ctx: "ETI industrielle internationale", res: "Diagnostic SI et schéma directeur 2026-2030 présentés à la direction générale" },
    { ctx: "Groupe immobilier · 250 à 500 M€ · post-fusion", res: "Trajectoire de 4 ERP vers une plateforme de données unique, -30 % de délais de traitement" },
    { ctx: "Pharma multi-pays · 250 à 500 M€", res: "Schéma directeur, Data et IA, +15 à 20 % de productivité documentés" },
  ],
};

const en: Offer = {
  icon: "graph",
  label: "IT master plan",
  title: "A clear IT trajectory,",
  accent: "approved by the executive board.",
  intro: "Too many projects, shifting priorities, a budget that is hard to defend: IT moves forward without a shared direction. We assess the situation, build a target and a costed roadmap with the business, and present it to the executive committee for decision.",
  signals: [
    "Your IT projects pile up with no priorities shared with the business.",
    "Your ERP or applications are reaching end of life.",
    "The executive board asks for a 3 to 5-year trajectory and budget.",
    "Growth, an acquisition or a reorganisation changes the picture.",
  ],
  steps: [
    { w: "Weeks 1 to 4", t: "Assessment", d: "Interviews with management and the business, application and data mapping, costs, risks, AI and cyber maturity." },
    { w: "Weeks 4 to 8", t: "Target and scenarios", d: "Target architecture and organisation, two or three scenarios compared by value, cost, time and risk." },
    { w: "Weeks 8 to 12", t: "Roadmap and decision", d: "Projects prioritised in waves, budget and resources, governance, executive committee presentation. Implementation steering if you wish." },
  ],
  deliverables: [
    "An IT assessment shared with the business",
    "A target for applications, data and organisation",
    "A costed, prioritised 3 to 5-year roadmap",
    "A decision pack for the executive committee",
  ],
  duration: "Typical duration: 2 to 4 months",
  proof: [
    { ctx: "International industrial mid-cap", res: "IT assessment and 2026-2030 master plan presented to the executive board" },
    { ctx: "Real estate group · €250–500M · post-merger", res: "Trajectory from 4 ERPs to a single data platform, -30% processing delays" },
    { ctx: "Multi-country pharma · €250–500M", res: "Master plan, data and AI, +15 to 20% productivity documented" },
  ],
};

export default function Page() {
  return <OfferPage fr={fr} en={en} />;
}

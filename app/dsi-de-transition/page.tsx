import type { Metadata } from "next";
import OfferPage, { type Offer } from "../OfferPage";

export const metadata: Metadata = {
  title: "DSI de transition à Sophia Antipolis, Nice, Monaco · Octopus Line Conseil",
  description: "DSI de transition sur la Côte d'Azur : reprise en main de la DSI, continuité, réorganisation et succession. Opérationnel dès le premier jour.",
};

const fr: Offer = {
  icon: "relais",
  label: "DSI de transition",
  title: "Votre DSI part ?",
  accent: "La continuité dès le premier jour.",
  intro: "Départ soudain, arrêt maladie, DSI en difficulté ou organisation à reconstruire : nous prenons la direction des systèmes d'information le temps qu'il faut, nous stabilisons, nous réorganisons et nous préparons la suite. Sur place, à Sophia Antipolis, Nice, Monaco ou Aix-Marseille.",
  signals: [
    "Votre DSI vient de partir, ou part dans les prochaines semaines.",
    "Les équipes IT sont démobilisées et les projets s'enlisent.",
    "La direction générale n'a plus de visibilité sur le SI ni sur ses coûts.",
    "Vous devez recruter un DSI, mais pas dans l'urgence ni à l'aveugle.",
  ],
  steps: [
    { w: "Semaine 1", t: "Reprise en main", d: "Immersion sur site, rencontre des équipes et des métiers, cartographie des risques et des urgences." },
    { w: "Semaines 2 à 4", t: "Stabilisation", d: "Remobilisation des équipes, premiers gains visibles, gouvernance et reporting à la direction." },
    { w: "Mois 2 et suivants", t: "Réorganisation et succession", d: "Organisation cible, feuille de route, recrutement du successeur en parallèle de la mission, et passation préparée." },
  ],
  deliverables: [
    "Une DSI stabilisée et des équipes remobilisées",
    "Un état des lieux clair pour la direction générale",
    "Une feuille de route et une organisation cible",
    "Un successeur recruté et une passation préparée",
  ],
  duration: "Durée type : 3 à 9 mois",
  proof: [
    { ctx: "Assurance · 500 M€ à 1 Md€ · départ soudain du DSI", res: "DSI opérationnel à J+1, équipes stabilisées en 30 jours" },
    { ctx: "Énergies renouvelables · 50 à 100 M€ · crise COVID", res: "PRA déployé sous 48 h, continuité garantie" },
    { ctx: "Groupe immobilier · 250 à 500 M€ · post-fusion", res: "Data Hub sur 4 ERP, -30 % de délais de traitement" },
  ],
};

const en: Offer = {
  icon: "relais",
  label: "Interim CIO",
  title: "Your CIO is leaving?",
  accent: "Continuity from day one.",
  intro: "Sudden departure, sick leave, a struggling CIO or an organisation to rebuild: we take over the IT function for as long as needed, stabilise it, reorganise it and prepare what comes next. On site in Sophia Antipolis, Nice, Monaco or Aix-Marseille.",
  signals: [
    "Your CIO has just left, or is leaving in the coming weeks.",
    "IT teams are disengaged and projects are stalling.",
    "Executive management has lost visibility on IT and its costs.",
    "You need to hire a CIO, but not in a rush or blindly.",
  ],
  steps: [
    { w: "Week 1", t: "Takeover", d: "On-site immersion, meetings with IT and business teams, mapping of risks and emergencies." },
    { w: "Weeks 2 to 4", t: "Stabilisation", d: "Re-engaging teams, first visible gains, governance and reporting to management." },
    { w: "Month 2 onwards", t: "Reorganisation and succession", d: "Target organisation, roadmap, hiring the successor in parallel, and a planned handover." },
  ],
  deliverables: [
    "A stable IT function and re-engaged teams",
    "A clear assessment for executive management",
    "A roadmap and target organisation",
    "A successor hired and a planned handover",
  ],
  duration: "Typical duration: 3 to 9 months",
  proof: [
    { ctx: "Insurance · €500M–1B · sudden CIO departure", res: "CIO operational on day 1, teams stabilised in 30 days" },
    { ctx: "Renewable energy · €50–100M · COVID crisis", res: "DRP deployed within 48h, continuity guaranteed" },
    { ctx: "Real estate group · €250–500M · post-merger", res: "4 ERPs harmonised, -30% processing delays" },
  ],
};

export default function Page() {
  return <OfferPage fr={fr} en={en} />;
}

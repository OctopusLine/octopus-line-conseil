import type { Metadata } from "next";
import OfferPage, { type Offer } from "../OfferPage";

export const metadata: Metadata = {
  title: "DSI de transition et à temps partagé à Nice et Sophia Antipolis · Octopus Line Conseil",
  description: "DSI de transition ou à temps partagé à Nice, Sophia Antipolis, Cannes, Monaco et sur toute la Côte d'Azur. Basé à Nice, sur place rapidement. IA, cybersécurité, ERP.",
  alternates: { canonical: "/dsi-nice-sophia-antipolis" },
};

const fr: Offer = {
  icon: "carte",
  label: "Nice · Sophia Antipolis · Monaco · Côte d'Azur · Sur place, quand vous en avez besoin",
  title: "Un DSI à Nice et Sophia Antipolis,",
  accent: "de transition ou à temps partagé.",
  intro: "Basé à Nice, j'interviens auprès des PME, ETI et filiales de groupes de Sophia Antipolis, Nice, Cannes, Antibes, Grasse et Monaco. Management de transition quand la DSI doit être reprise en main, DSI à temps partagé quand vous n'avez pas besoin d'un DSI à plein temps, et accompagnement IA et cybersécurité. Un expert senior en direct, sans intermédiaire.",
  signals: [
    "Votre DSI part, ou le poste est vacant, et l'activité ne peut pas attendre.",
    "Vous êtes une PME ou une ETI de la Côte d'Azur sans DSI à plein temps.",
    "Un projet ERP, CRM ou data doit être lancé ou redressé.",
    "Une cyberattaque, NIS 2 ou l'usage de l'IA par vos équipes vous inquiète.",
  ],
  steps: [
    { w: "Premier échange", t: "30 minutes pour comprendre", d: "Votre situation, vos urgences, ce que vous attendez. En visio ou dans vos locaux, à Nice ou à Sophia Antipolis." },
    { w: "Trois premières semaines", t: "Immersion et rapport d'étonnement", d: "Rencontre des équipes et des métiers, état des lieux, risques et urgences. Un rapport d'étonnement remis à la direction, avec les premières décisions à prendre." },
    { w: "Ensuite", t: "Transition ou temps partagé", d: "Pilotage à plein temps le temps de stabiliser, ou quelques jours par mois dans la durée : comité informatique, prestataires, sécurité, budget et IA." },
  ],
  deliverables: [
    "Une direction informatique tenue, sur place",
    "Un rapport d'étonnement et une feuille de route priorisée",
    "Des risques cyber et des usages de l'IA encadrés",
    "Un relais préparé : successeur recruté ou fonction installée",
  ],
  duration: "Transition : 3 à 9 mois · Temps partagé : 2 à 6 jours par mois",
  proof: [
    { ctx: "Assurance · 500 M€ à 1 Md€ · départ soudain du DSI", res: "DSI opérationnel à J+1, équipes stabilisées en 30 jours" },
    { ctx: "Énergies renouvelables · 50 à 100 M€ · crise COVID", res: "PRA déployé sous 48 h, continuité garantie" },
    { ctx: "Groupe immobilier · 250 à 500 M€ · post-fusion", res: "Data Hub sur 4 ERP, -30 % de délais de traitement" },
  ],
};

const en: Offer = {
  icon: "carte",
  label: "Nice · Sophia Antipolis · Monaco · French Riviera · On site, when you need one",
  title: "A CIO in Nice and Sophia Antipolis,",
  accent: "interim or part-time.",
  intro: "Based in Nice, I work with SMEs, mid-caps and group subsidiaries in Sophia Antipolis, Nice, Cannes, Antibes, Grasse and Monaco. Interim management when the IT function needs taking over, part-time CIO when you do not need a full-time CIO, and AI and cybersecurity support. A senior expert, directly, with no intermediary.",
  signals: [
    "Your CIO is leaving, or the role is vacant, and the business cannot wait.",
    "You are an SME or mid-cap on the Riviera without a full-time CIO.",
    "An ERP, CRM or data project needs launching or turning around.",
    "A cyberattack, NIS 2 or your teams' use of AI is a concern.",
  ],
  steps: [
    { w: "First conversation", t: "30 minutes to understand", d: "Your situation, your urgencies, your expectations. By video or at your offices in Nice or Sophia Antipolis." },
    { w: "First three weeks", t: "Immersion and first-impressions report", d: "Meetings with IT and business teams, assessment, risks and emergencies. A first-impressions report for management, with the first decisions to take." },
    { w: "Then", t: "Interim or part-time", d: "Full-time leadership until things are stable, or a few days a month over the long term: IT committee, suppliers, security, budget and AI." },
  ],
  deliverables: [
    "An IT function that is led, on site",
    "A first-impressions report and a prioritised roadmap",
    "Cyber risks and AI use under control",
    "A prepared handover: successor hired or function in place",
  ],
  duration: "Interim: 3 to 9 months · Part-time: 2 to 6 days a month",
  proof: [
    { ctx: "Insurance · €500M–1B · sudden CIO departure", res: "CIO operational on day 1, teams stabilised in 30 days" },
    { ctx: "Renewable energy · €50–100M · COVID crisis", res: "DRP deployed within 48h, continuity guaranteed" },
    { ctx: "Real estate group · €250–500M · post-merger", res: "4 ERPs harmonised, -30% processing delays" },
  ],
};

export default function Page() {
  return <OfferPage fr={fr} en={en} />;
}

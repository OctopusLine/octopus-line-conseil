import type { Metadata } from "next";
import OfferPage, { type Offer } from "../OfferPage";

export const metadata: Metadata = {
  title: "IA et cybersécurité de transition, NIS2 · Octopus Line Conseil",
  description: "CAIO et RSSI de transition sur la Côte d'Azur : passer l'IA du test à la production, gouvernance IA et AI Act, conformité NIS2, DORA et RGPD.",
};

const fr: Offer = {
  icon: "ia",
  label: "IA & cybersécurité",
  title: "L'IA qui produit des gains,",
  accent: "dans un cadre sécurisé.",
  intro: "Vos équipes utilisent déjà l'IA, souvent sans cadre. Les tests ne passent pas en production, et NIS2 ou l'AI Act arrivent. Nous encadrons les usages, nous mettons 2 ou 3 cas d'usage en production avec des gains mesurés, et nous sécurisons l'ensemble.",
  signals: [
    "Vos équipes utilisent ChatGPT ou Copilot sans règle commune.",
    "Vos projets IA restent au stade du test.",
    "Vous ne savez pas si NIS2, DORA ou l'AI Act vous concernent.",
    "Votre assureur ou un client vous demande des preuves de sécurité.",
  ],
  steps: [
    { w: "1 à 3 mois", t: "Diagnostic", d: "Usages de l'IA et shadow AI, exposition réglementaire, maturité cyber et données, cinq risques prioritaires." },
    { w: "Mois 2 à 4", t: "Mise en production", d: "Choix de 2 ou 3 cas d'usage par la valeur, gouvernance IA, comité IA, adoption par les équipes." },
    { w: "6 à 18 mois", t: "Conformité et preuves", d: "Plan NIS2, DORA, RGPD et AI Act, quick wins à 90 jours, preuves datées pour l'assureur et l'auditeur." },
  ],
  deliverables: [
    "Une cartographie des usages de l'IA et des risques",
    "2 ou 3 cas d'usage en production, gains mesurés",
    "Une gouvernance IA alignée sur l'AI Act",
    "Un plan de conformité cyber priorisé, avec preuves",
  ],
  duration: "Durée type : 3 à 6 mois pour l'IA, 6 à 18 mois pour la conformité",
  proof: [
    { ctx: "Pharma multi-pays · 250 à 500 M€", res: "+15 à 20 % de productivité, documentés en 6 mois" },
    { ctx: "ETI de l'assurance · 100 à 250 M€", res: "Conformité NIS2, ISO 27001, RGPD, DPO désigné en 3 mois" },
    { ctx: "Groupe industriel international", res: "Audit cybersécurité et plan de remédiation priorisé" },
  ],
};

const en: Offer = {
  icon: "ia",
  label: "AI & cybersecurity",
  title: "AI that delivers gains,",
  accent: "within a secure framework.",
  intro: "Your teams already use AI, often without rules. Pilots never reach production, and NIS2 or the AI Act are coming. We frame the usage, move 2 or 3 use cases into production with measured gains, and secure the whole.",
  signals: [
    "Your teams use ChatGPT or Copilot with no common rules.",
    "Your AI projects stay at the pilot stage.",
    "You are unsure whether NIS2, DORA or the AI Act apply to you.",
    "Your insurer or a client asks for security evidence.",
  ],
  steps: [
    { w: "1 to 3 months", t: "Assessment", d: "AI usage and shadow AI, regulatory exposure, cyber and data maturity, five priority risks." },
    { w: "Months 2 to 4", t: "Into production", d: "Pick 2 or 3 use cases by value, AI governance, AI committee, team adoption." },
    { w: "6 to 18 months", t: "Compliance and evidence", d: "NIS2, DORA, GDPR and AI Act plan, 90-day quick wins, dated evidence for insurers and auditors." },
  ],
  deliverables: [
    "A map of AI usage and risks",
    "2 or 3 use cases in production, measured gains",
    "AI governance aligned with the AI Act",
    "A prioritised cyber compliance plan, with evidence",
  ],
  duration: "Typical duration: 3 to 6 months for AI, 6 to 18 months for compliance",
  proof: [
    { ctx: "Multi-country pharma · €250–500M", res: "+15 to 20% productivity, documented in 6 months" },
    { ctx: "Insurance mid-cap · €100–250M", res: "NIS2, ISO 27001, GDPR compliance, DPO appointed in 3 months" },
    { ctx: "International industrial group", res: "Cybersecurity audit and prioritised remediation plan" },
  ],
};

export default function Page() {
  return <OfferPage fr={fr} en={en} />;
}

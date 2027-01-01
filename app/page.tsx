"use client";

import { useEffect, useState } from "react";
import ContactForm from "./ContactForm";
import JoinForm from "./JoinForm";
import Icon from "./Icons";

export default function OctopusLineConseil() {
  const [lang, setLang] = useState<"fr" | "en">("fr");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [marche, setMarche] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const missions = {
    fr: [
      { color: "#ff4d4d", label: "RSSI / CISO", company: "ETI de l'assurance · 100 à 250 M€", result: "Conformité NIS2 et ISO 27001 structurée, DPO désigné en 3 mois", desc: "Mise en conformité NIS2, ISO 27001, RGPD. Audit complet + PSSI." },
      { color: "#b86cff", label: "CDO · Post-fusion & IA", company: "Groupe immobilier · 250 à 500 M€", result: "-30 % de délais de traitement · +20 % de gain de temps par l'IA", desc: "Post-fusion : Data Hub sur 4 ERP, cloud Azure, carve-out SI. Puis IA générative et automatisation des processus sur les fonctions support, opérations et commerce, avec conduite du changement." },
      { color: "#ff9800", label: "Gestion de crise", company: "Énergies renouvelables · 50 à 100 M€", result: "PRA sous 48 h · continuité garantie", desc: "Crise COVID : plan de reprise déployé en 48 heures, continuité de l'activité pendant une levée de fonds." },
      { color: "#00ffd5", label: "DSI · IA & Automatisation", company: "Pharma multi-pays · 250 à 500 M€", result: "+15 à 20 % de productivité, documentés en 6 mois", desc: "Migration SAP. Déploiement ChatGPT & Claude — cas d'usage métier (support, opérations, commercial). Automatisation de 12 processus critiques. Assistants IA sur les fonctions clés." },
      { color: "#ff9800", label: "DSI de transition", company: "Assurance · 500 M€ à 1 Md€", result: "DSI opérationnel J+1 · ITIL", desc: "Départ soudain du DSI. Remplacement en urgence, reprise SI, restructuration de l'organisation DSI, catalogue de services et gouvernance SI. Stabilisation des équipes en 30 jours." },
      { color: "#6fd3bd", label: "Pilotage Projet", company: "Assurance · 100 à 250 M€", result: "Mise en service dans le budget et le calendrier, sans rupture pour les courtiers", desc: "Migration plateforme e-commerce & Extranet courtiers. Pilotage bout en bout, COPIL, reporting direction. Budget & délais respectés." },
    ],
    en: [
      { color: "#ff4d4d", label: "CISO", company: "Insurance mid-cap · €100–250M", result: "NIS2 and ISO 27001 compliance structured, DPO appointed in 3 months", desc: "NIS2, ISO 27001, GDPR compliance. Full audit + security policy." },
      { color: "#b86cff", label: "CDO · Post-merger & AI", company: "Real estate group · €250–500M", result: "-30% processing delays · +20% time saved with AI", desc: "Post-merger: Data Hub across 4 ERPs, Azure cloud, IT carve-out. Then generative AI and process automation for support, operations and sales, with change management." },
      { color: "#ff9800", label: "Crisis Management", company: "Renewable energy · €50–100M", result: "DRP within 48h · continuity guaranteed", desc: "COVID crisis: recovery plan deployed in 48 hours, business continuity during a fundraising." },
      { color: "#00ffd5", label: "CIO · AI & Automation", company: "Multi-country pharma · €250–500M", result: "+15 to 20% productivity documented in 6 months", desc: "SAP migration. ChatGPT & Claude deployment — business use cases (support, ops, commercial). 12 critical processes automated. AI assistants on key functions." },
      { color: "#ff9800", label: "Interim CIO", company: "Insurance · €500M–1B", result: "CIO operational day 1 · ITIL", desc: "Sudden departure of the CIO. Emergency replacement, IT takeover, IT organization restructuring, service catalogue and IT governance. Teams stabilized within 30 days." },
      { color: "#6fd3bd", label: "Project Management", company: "Insurance · €100–250M", result: "Go-live on budget and on schedule, with no disruption for brokers", desc: "E-commerce & broker Extranet platform migration. End-to-end management, steering committee, exec reporting. Budget & deadlines met." },
    ]
  };

  const modes = {
    fr: [
      { icon: "cible", color: "#6fd3bd", title: "Mission directe", desc: "Management de transition (DSI, CTO, CAIO, RSSI), audit et diagnostic SI, IA ou cyber, direction de programme. Un expert senior intervient directement chez vous, interlocuteur du CODIR et de la DG." },
      { icon: "relais", color: "#c9a24a", title: "DSI à temps partagé", desc: "Votre direction informatique tenue dans la durée, de 2 à 6 jours par mois, sans recruter un DSI à plein temps. On démarre par un diagnostic et un plan d'actions priorisé, puis : comité informatique mensuel avec la direction, pilotage des prestataires et renégociation des contrats, sécurité, sauvegardes et plan de reprise, feuille de route et budget, formation des équipes et encadrement des usages de l'IA. Forfait mensuel adapté à votre taille et à vos besoins." },
      { icon: "poignee", color: "#00ffd5", title: "Recrutement de dirigeants IT", desc: "DSI, RSSI, CAIO, en relais de nos missions : recrutement du successeur pendant la mission, recrutement des profils identifiés par un diagnostic, ou pré-embauche d'un expert de notre réseau, en lien avec un cabinet partenaire. Critères validés par votre direction, décision finale chez vous." },
      { icon: "lien", color: "#ff9800", title: "Partenariats", desc: "Co-traitance et apport d'affaires avec des cabinets de management de transition reconnus." },
    ],
    en: [
      { icon: "cible", color: "#6fd3bd", title: "Direct assignment", desc: "Interim management (CIO, CTO, CAIO, CISO), IT, AI or cyber audits and assessments, programme direction. A senior expert works directly with you, as a counterpart of the executive team." },
      { icon: "relais", color: "#c9a24a", title: "Part-time CIO", desc: "Your IT function run over the long term, 2 to 6 days a month, without hiring a full-time CIO. We start with an assessment and a prioritised action plan, then: a monthly IT committee with the executive team, supplier management and contract renegotiation, security, backups and disaster recovery, roadmap and budget, staff training and governance of AI use. Monthly fee tailored to your size and needs." },
      { icon: "poignee", color: "#00ffd5", title: "IT executive search", desc: "CIO, CISO, CAIO, alongside our assignments: hiring the successor during the interim, hiring the profiles identified by an assessment, or a try-before-you-hire with an expert from our network. Criteria approved by your executive team, final decision yours." },
      { icon: "lien", color: "#ff9800", title: "Partnerships", desc: "Co-delivery and business referrals with recognised interim management firms." },
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Comment répondre au shadow AI sans tout interdire ?", "acceptedAnswer": {"@type": "Answer", "text": "Interdire ne fait pas disparaître les usages : cela les rend invisibles. La bonne réponse est un cadre officiel plus simple que le contournement : des outils autorisés, une politique d'usage d'une page, un registre des usages, et une DSI qui répond aux demandes en jours plutôt qu'en semaines."}}, {"@type": "Question", "name": "Pourquoi tant de projets pilotes d'IA ne passent-ils pas en production ?", "acceptedAnswer": {"@type": "Answer", "text": "Un pilote prouve qu'une chose est possible, pas qu'elle est utile, sûre et rentable. Il manque souvent un responsable métier, une mesure de départ, des données prêtes et un budget d'exploitation. Nous cadrons ces quatre points dès le pilote."}}, {"@type": "Question", "name": "Comment mesurer la valeur de l'IA générative ?", "acceptedAnswer": {"@type": "Answer", "text": "Le nombre d'utilisateurs ou de requêtes ne dit rien de la valeur. Il faut mesurer avant et après, sur deux ou trois indicateurs : le temps, la qualité, puis le résultat. Et décider à l'avance à quoi servira le temps gagné, sinon il ne se voit nulle part."}}, {"@type": "Question", "name": "Un cas d'usage d'IA, c'est un projet ou un produit ?", "acceptedAnswer": {"@type": "Answer", "text": "Un produit. Un projet se termine à la mise en production, et c'est justement là que commencent les vraies questions : qualité des réponses, coût par usage, évolutions, changement de modèle, décision d'arrêt. Chaque cas d'usage mérite un responsable, des objectifs et une revue régulière."}}, {"@type": "Question", "name": "Faut-il centraliser les compétences en IA à la DSI ?", "acceptedAnswer": {"@type": "Answer", "text": "Ni tout centraliser, ni tout laisser aux métiers. Des référents dans les équipes repèrent les usages là où ils naissent ; une équipe centrale les sécurise et les industrialise. L'enjeu est d'organiser le passage de l'un à l'autre."}}, {"@type": "Question", "name": "Qui répond des agents d'IA qui ont accès à votre SI ?", "acceptedAnswer": {"@type": "Answer", "text": "Un agent d'IA agit avec des droits : il lit, écrit, envoie, parfois paie. Il se gère donc comme un compte à privilèges : une identité propre, des droits limités au strict nécessaire, une validation humaine pour toute action irréversible et un journal de ses actions. Avec un responsable nommé, côté métier comme côté DSI."}}, {"@type": "Question", "name": "Quand faut-il arrêter un cas d'usage d'IA ?", "acceptedAnswer": {"@type": "Answer", "text": "Avant même de le lancer, il faut écrire ce qui justifierait de l'arrêter : une qualité insuffisante, un coût par usage trop élevé, une adoption trop faible. Deux moments comptent : avant de passer un pilote en production, puis lors des revues régulières une fois en production. Arrêter ce qui ne crée pas de valeur libère du budget pour ce qui en crée."}}]})}} />
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; }
        body { font-family: Inter, sans-serif; background: #0D1824; color: white; overflow-x: hidden; }
        html { scroll-behavior: smooth; }
        section { scroll-margin-top: 80px; }
        :root { --blue:#6fd3bd; --bg:#0D1824; --card:#18283A; --border:rgba(111,211,189,0.15); --muted:rgba(255,255,255,0.6); }

        nav {
          position:fixed; top:0; left:0; right:0; z-index:100;
          display:flex; justify-content:flex-start; gap:24px; align-items:center;
          padding:14px 32px; width:100%; overflow:hidden;
          background:rgba(13,24,36,0.95); backdrop-filter:blur(12px);
          border-bottom:1px solid rgba(255,255,255,0.05);
        }
        .logo { display:flex; align-items:center; gap:10px; font-weight:800; font-size:clamp(0.9rem,1vw,1.05rem); white-space:nowrap; }
        .logo span { color:var(--blue); }
        .nav-links { display:flex; flex-wrap:wrap; gap:clamp(6px,0.7vw,14px); }
        .nav-links a { color:rgba(255,255,255,0.65); text-decoration:none; font-size:clamp(0.54rem,0.68vw,0.72rem); text-transform:uppercase; font-weight:700; transition:color 0.2s; }
        .nav-links a:hover { color:var(--blue); }
        .nav-burger { display:none; }

        .hero {
          width:100%; min-height:100vh; display:grid;
          grid-template-columns:minmax(0,1.3fr) minmax(320px,560px);
          align-items:center; gap:24px; padding:7vw 4vw 5vw;
          max-width:1680px; margin:0 auto; position:relative;
          background: radial-gradient(circle at top right, rgba(111,211,189,0.12), transparent 35%), linear-gradient(#0D1824,#101C2B);
        }
        .grid-bg {
          position:absolute; inset:0; pointer-events:none;
          background-image: linear-gradient(rgba(111,211,189,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(111,211,189,0.04) 1px, transparent 1px);
          background-size:60px 60px;
        }
        .hero h1 { font-size:clamp(2.8rem,7vw,5rem); line-height:0.95; letter-spacing:-0.05em; font-weight:900; margin-bottom:24px; }
        .hero h1 em { color:var(--blue); font-style:normal; }
        .hero p { color:var(--muted); line-height:1.8; max-width:640px; margin-bottom:28px; }
        .buttons { display:flex; gap:16px; margin-top:28px; }
        .btn-primary { background:var(--blue); color:#000; padding:14px 24px; border-radius:4px; font-weight:800; text-decoration:none; border:none; cursor:pointer; }
        .btn-secondary { border:1px solid rgba(255,255,255,0.2); color:white; padding:14px 24px; border-radius:4px; text-decoration:none; }

        .hero-card { background:rgba(24,40,58,0.92); border:1px solid var(--border); border-radius:18px; padding:30px; position:relative; z-index:2; }
        .role-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px; margin-bottom:22px; }
        .role-box { border-radius:16px; padding:24px; min-height:220px; }
        .role-box h4 { font-size:1.1rem; margin-bottom:6px; font-weight:900; }
        .role-box p { font-size:0.8rem; margin:0; }
        .tag-list { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:22px; }
        .tag { border:1px solid rgba(255,255,255,0.12); padding:8px 12px; border-radius:20px; font-size:0.72rem; color:rgba(255,255,255,0.7); }

        section { padding:6vw 4%; width:100%; max-width:1680px; margin:0 auto; display:flex; flex-direction:column; align-items:flex-start; position:relative; }
        .section-title { font-size:clamp(2rem,5vw,3.4rem); line-height:1; font-weight:900; margin-bottom:18px; letter-spacing:-0.05em; }
        .section-label { color:var(--blue); text-transform:uppercase; letter-spacing:0.12em; font-size:0.95rem; font-weight:900; margin-bottom:16px; line-height:1.5; }
        .section-sub { color:rgba(255,255,255,0.6); max-width:760px; line-height:1.8; margin-bottom:42px; }

        .expertise-grid { width:100%; max-width:1280px; display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:1px; background:rgba(111,211,189,0.08); }
        .expertise-card { background:#18283A; padding:34px 24px; }
        .expertise-card h3 { font-size:1.05rem; margin:14px 0; font-weight:900; }
        .expertise-card p { color:rgba(255,255,255,0.58); line-height:1.7; font-size:0.9rem; }

        .critical-grid { width:100%; max-width:1280px; display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:1px; background:rgba(255,255,255,0.06); }
        .critical-card { background:#0E1926; padding:28px; }
        .critical-card h3 { font-weight:900; margin-bottom:12px; }
        .critical-card p { color:rgba(255,255,255,0.6); line-height:1.7; font-size:0.88rem; }

        .cyber-grid { width:100%; max-width:1280px; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:1px; background:rgba(255,255,255,0.06); }
        .cyber-card { background:#18283A; padding:26px; }
        .cyber-card h4 { font-size:1rem; font-weight:900; margin-bottom:10px; }
        .cyber-card p { color:rgba(255,255,255,0.58); line-height:1.7; font-size:0.88rem; }

        /* METHODE */
        .methode-grid { width:100%; max-width:1280px; display:grid; grid-template-columns:1fr 1fr; gap:4rem; align-items:start; }
        .step-item { display:flex; gap:1.5rem; padding:1.5rem 0; border-bottom:1px solid rgba(255,255,255,0.06); }
        .step-dot { width:10px; height:10px; border-radius:50%; background:var(--blue); flex-shrink:0; margin-top:4px; }
        .step-line { width:1px; flex:1; background:rgba(111,211,189,0.15); margin-top:4px; }
        .step-marker { display:flex; flex-direction:column; align-items:center; min-width:18px; }

        /* MISSIONS */
        .missions-grid { width:100%; max-width:1280px; display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:1rem; }
        .mission-card { background:#18283A; border-radius:12px; padding:1.2rem; border:1px solid rgba(255,255,255,0.06); }

        /* MODES */
        .modes-grid { width:100%; max-width:1280px; display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:1rem; margin-bottom:2rem; }
        .mode-card { border-radius:10px; padding:1.5rem; }
        .offres-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:1.2rem; }
        .situations-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:1rem; }
        .resultats-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:1.5rem; }
        .specialiste-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:1.5rem; }
        .bascule-grid { display:grid; grid-template-columns:1fr 180px 1fr; gap:1.2rem; align-items:center; }
        .marches { display:grid; grid-template-columns:repeat(8,minmax(0,1fr)); gap:8px; align-items:start; }
        .marches-z { display:flex; align-items:flex-end; gap:12px; }
        .zone { flex:var(--n); min-width:0; border:2px solid; border-radius:12px; padding:12px 8px 12px; display:flex; flex-direction:column; }
        .zone-subir { border-color:rgba(228,87,61,0.5); background:rgba(228,87,61,0.06); }
        .zone-decider { border-color:rgba(255,200,90,0.75); background:rgba(255,200,90,0.09); padding-top:34px; }
        .zone-piloter { border-color:rgba(111,211,189,0.5); background:rgba(111,211,189,0.06); }
        .zone-t { align-self:center; min-width:150px; text-align:center; font-weight:900; font-size:1.05rem; letter-spacing:0.08em; border:2.5px solid; border-radius:8px; padding:6px 12px; margin-bottom:26px; background:#101C2B; }
        .zone-subir .zone-t { color:hsl(0,80%,62%); border-color:hsl(0,80%,62%); }
        .zone-decider .zone-t { color:hsl(42,100%,68%); border-color:hsl(42,100%,68%); }
        .zone-piloter .zone-t { color:hsl(166,60%,62%); border-color:hsl(166,60%,62%); }
        .zone-row { display:flex; gap:8px; align-items:flex-end; }
        .zone-row .marche { flex:1; min-width:0; margin-bottom:calc(var(--i) * 26px); }
        .zone-c { text-align:center; font-weight:800; color:#fff; font-size:1rem; margin-top:16px; }
        .marche-cta { display:block; margin-top:10px; background:#0E2A47; color:#fff; font-weight:800; font-size:0.72rem; padding:7px 6px; border-radius:6px; text-align:center; }
        .marche { position:relative; text-align:left; font:inherit; color:inherit; cursor:pointer; border-radius:10px; padding:10px; min-height:150px; background:hsla(var(--h),85%,55%,0.10); border:1px solid hsla(var(--h),85%,60%,0.5); }
        .marche-pivot { background:hsl(42,100%,68%); border-color:hsl(42,100%,68%); color:#1a1000; }
        .marche-t { font-weight:900; font-size:0.85rem; text-transform:uppercase; letter-spacing:0.03em; }
        .marche-t { color:hsl(var(--h),85%,70%); }
        .marche-pivot .marche-t { color:#1a1000; }
        .marche-d { font-size:0.72rem; line-height:1.4; margin-top:4px; color:rgba(255,255,255,0.7); }
        .marche-pivot .marche-d { color:#3a2600; font-weight:700; }
        .marche:hover { transform:translateY(-3px); }
        .marche:focus-visible { outline:2px solid #00ffd5; outline-offset:2px; }
        .marche-sel { outline:3px solid #fff; outline-offset:0; box-shadow:0 0 0 6px rgba(255,255,255,0.15); }
        .marche-tag { position:absolute; top:-11px; left:10px; background:#fff; color:#000; font-size:0.6rem; font-weight:900; padding:2px 6px; border-radius:4px; }
        .marche-res { scroll-margin-top:90px; margin-top:1.4rem; display:grid; grid-template-columns:1.5fr 1fr; gap:1.4rem; background:rgba(111,211,189,0.06); border:1px solid rgba(111,211,189,0.35); border-radius:14px; padding:1.4rem 1.5rem; }
        .marche-o { font-size:0.68rem; color:hsl(var(--h),70%,62%); font-weight:700; margin-top:6px; }
        .rdv-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:1rem; }
        .faq-item { border-top:1px solid rgba(255,255,255,0.08); padding:0.2rem 0; }
        .faq-item summary { cursor:pointer; list-style:none; padding:0.9rem 0; font-weight:800; color:#fff; display:flex; justify-content:space-between; gap:1rem; }
        .faq-item summary::after { content:"+"; color:#6fd3bd; font-weight:900; }
        .faq-item[open] summary::after { content:"–"; }
        .faq-item summary::-webkit-details-marker { display:none; }
        .faq-item p { color:rgba(255,255,255,0.65); line-height:1.65; margin:0 0 1rem; max-width:860px; }
        .engagements-grid { display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:1rem; }
        @media(max-width:1100px) and (min-width:769px){ .marches-z { flex-direction:column; align-items:stretch; } .zone-row .marche { margin-bottom:0; } }

        footer { padding:2vw 4vw; border-top:1px solid rgba(255,255,255,0.06); display:flex; justify-content:flex-start; align-items:center; color:rgba(255,255,255,0.4); font-size:0.8rem; gap:2rem; flex-wrap:wrap; }

        .reveal { opacity:0; transform:translateY(30px); transition:all .7s ease; }
        .reveal.visible { opacity:1; transform:translateY(0); }

        @media(max-width:1100px){
          .hero { grid-template-columns:1fr; gap:48px; }
          .expertise-grid, .cyber-grid { grid-template-columns:1fr 1fr; }
          .methode-grid { grid-template-columns:1fr; gap:2rem; }
          .missions-grid { grid-template-columns:1fr 1fr; }
          .modes-grid { grid-template-columns:1fr 1fr; }
          .engagements-grid { grid-template-columns:1fr 1fr; }
          .situations-grid { grid-template-columns:1fr 1fr; }
          .resultats-grid { grid-template-columns:1fr 1fr; }
          .offres-grid { grid-template-columns:1fr; max-width:520px; }
          .strategie-grid { grid-template-columns:1fr !important; }
          .diagnostic-grid { grid-template-columns:1fr !important; }
          .role-grid { grid-template-columns:1fr 1fr; }
        }
        @media(max-width:1180px){
          .nav-dispo { display:none; }
          .nav-phone { display:none !important; }
        }
        @media(max-width:1024px){
          nav { padding:10px 24px; }
          .nav-logo-img { width:44px !important; height:44px !important; }
          .nav-links { display:none; }
          .nav-rdv { display:none !important; }
          .nav-burger { display:block; }
        }
        @media(max-width:768px){
          .two-col-grid { grid-template-columns:1fr !important; }
          .expertises-grid { grid-template-columns:1fr 1fr !important; }
          nav { padding:10px 16px; flex-wrap:nowrap; gap:8px; }
          .nav-logo-img { width:44px !important; height:44px !important; }
          .nav-links { display:none; }
          .nav-phone { display:none !important; }
          .nav-rdv { display:none !important; }
          .nav-burger { display:block; }
          .hero, section { padding-left:4% !important; padding-right:4% !important; }
          .hero { padding-top:96px; min-height:auto; }
          .hero h1 { font-size:2.4rem; }
          .buttons { flex-direction:column; width:100%; }
          .btn-primary, .btn-secondary { width:100%; text-align:center; display:block; }
          .expertise-grid, .critical-grid, .cyber-grid { grid-template-columns:1fr; }
          .role-grid { grid-template-columns:1fr; }
          .role-box { min-height:auto; }
          .missions-grid { grid-template-columns:1fr; }
          .modes-grid { grid-template-columns:1fr; }
          .tp-table { font-size:0.72rem !important; }
          .tp-table th, .tp-table td { padding:0.45rem 0.3rem !important; }
          .engagements-grid { grid-template-columns:1fr; }
          .situations-grid, .specialiste-grid, .offres-grid { grid-template-columns:1fr; }
          .bascule-grid { grid-template-columns:1fr; }
          .marches { grid-template-columns:1fr; min-height:0; }
          .rdv-grid { grid-template-columns:1fr 1fr; }
          .marche { margin-top:0; min-height:0; width:100%; }
          .marche-res { grid-template-columns:1fr; }
          .marches { display:flex; flex-direction:column; gap:8px; }
          .marches-z { flex-direction:column; align-items:stretch; }
          .zone-row { flex-direction:column; align-items:stretch; }
          .zone-row .marche { margin-bottom:0; }
          .bascule-arrow { transform:rotate(90deg); display:inline-block; }
          .methode-grid { grid-template-columns:1fr !important; gap:2rem !important; }
          .strategie-grid { grid-template-columns:1fr !important; }
          .diagnostic-grid { grid-template-columns:1fr !important; }
          .section-title { font-size:1.8rem !important; }
          .hero-card { padding:1rem !important; }
          .ia-cards-grid { grid-template-columns:1fr 1fr !important; }
          .badge-mobile { display:inline !important; }
          .badge-desktop { display:none !important; }
          .badge-mobile { display:none; }
          .badge-desktop { display:inline; }
          .kpi-row { grid-template-columns:1fr 1fr !important; }
          .kpi-row > div:nth-child(2) { border-right:none !important; }
          .kpi-row > div:nth-child(1),
          .kpi-row > div:nth-child(2) { border-bottom:1px solid rgba(111,211,189,0.08) !important; }
        }
        @media(max-width:480px){
          .hero h1 { font-size:2rem; }
          nav { padding:8px 12px; }
          .nav-dispo { display:none; }
          .eyebrow-sep { display:none; }
          .expertises-grid, .ia-cards-grid, .principes-grid { grid-template-columns:1fr !important; }
          .logo { font-size:0.95rem; }
        }
      `}</style>

      {/* NAV */}
      <nav>
        <div className="logo">
          <img className="nav-logo-img" src="/logo-symbole.svg" alt="Octopus Line Conseil" width={64} height={64} style={{flexShrink:0,borderRadius:"22%"}}/>
          <span style={{display:"flex",alignItems:"center",gap:"5px"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> <strong style={{color:"#fff",fontWeight:800}}>Conseil</strong></span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"18px",marginLeft:"auto"}}>
          <div className="nav-links">
            <a href="#transition" onClick={(e)=>{e.preventDefault();document.getElementById('transition')?.scrollIntoView({behavior:'smooth'})}}><strong>{lang==="fr"?"DSI DE TRANSITION":"INTERIM CIO"}</strong></a>
            <a href="#expertises" onClick={(e)=>{e.preventDefault();document.getElementById('expertises')?.scrollIntoView({behavior:'smooth'})}}><strong>{lang==="fr"?"EXPERTISES":"EXPERTISE"}</strong></a>
            <a href="#strategie" onClick={(e)=>{e.preventDefault();document.getElementById('strategie')?.scrollIntoView({behavior:'smooth'})}}><strong>{lang==="fr"?"SCHÉMA DIRECTEUR SI":"IT MASTER PLAN"}</strong></a>
            <a href="#ai" onClick={(e)=>{e.preventDefault();document.getElementById('ai')?.scrollIntoView({behavior:'smooth'})}}><strong>{lang==="fr"?"IA & DATA":"AI & DATA"}</strong></a>
            <a href="#cyber" onClick={(e)=>{e.preventDefault();document.getElementById('cyber')?.scrollIntoView({behavior:'smooth'})}}><strong>{lang==="fr"?"CYBERSÉCURITÉ":"CYBERSECURITY"}</strong></a>
            <a href="#methode" onClick={(e)=>{e.preventDefault();document.getElementById('methode')?.scrollIntoView({behavior:'smooth'})}}><strong>{lang==="fr"?"MÉTHODE":"METHOD"}</strong></a>
            <a href="/formation"><strong>{lang==="fr"?"FORMATION":"TRAINING"}</strong></a>
            <a href="/actualites"><strong>{lang==="fr"?"ACTUALITÉS":"NEWS"}</strong></a>
            <a href="#contact" onClick={(e)=>{e.preventDefault();document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}}><strong>CONTACT</strong></a>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:"14px"}}>
            <div className="nav-dispo" style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.65)",whiteSpace:"nowrap"}}>
              <span style={{color:"#00ff9d"}}>●</span> {lang==="fr"?"Disponible · démarrage sous 1 à 2 semaines":"Available · start within 1 to 2 weeks"}
            </div>
            <a href="https://calendly.com/woilide_nagmar" target="_blank" rel="noopener noreferrer" className="nav-rdv" style={{fontSize:"0.72rem",fontWeight:800,textDecoration:"none",whiteSpace:"nowrap",background:"#c9a24a",color:"#101C2B",padding:"8px 12px",borderRadius:"4px"}}>{lang==="fr"?"RENDEZ-VOUS":"BOOK A CALL"}</a>
            <a href="tel:+33623733484" className="nav-phone" style={{fontSize:"0.72rem",color:"#6fd3bd",fontWeight:700,textDecoration:"none",whiteSpace:"nowrap"}}>+33 (0)6 23 73 34 84</a>
            <div style={{display:"flex",border:"1px solid rgba(255,255,255,0.08)",borderRadius:"4px",overflow:"hidden"}}>
              <button onClick={()=>setLang("fr")} style={{background:lang==="fr"?"#6fd3bd":"transparent",color:lang==="fr"?"#000":"#fff",border:"none",padding:"8px 10px",fontWeight:800,cursor:"pointer"}}>FR</button>
              <button onClick={()=>setLang("en")} style={{background:lang==="en"?"#6fd3bd":"transparent",color:lang==="en"?"#000":"#fff",border:"none",padding:"8px 10px",fontWeight:800,cursor:"pointer"}}>EN</button>
            </div>
            <button className="nav-burger" aria-label={lang==="fr"?"Menu":"Menu"} aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)} style={{background:"transparent",border:"1px solid rgba(255,255,255,0.15)",borderRadius:"4px",width:"40px",height:"36px",cursor:"pointer",color:"#fff",fontSize:"1.2rem",lineHeight:1}}>{menuOpen?"✕":"☰"}</button>
          </div>

        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-menu" style={{position:"fixed",top:"64px",left:0,right:0,zIndex:99,background:"rgba(13,24,36,0.98)",borderBottom:"1px solid rgba(111,211,189,0.2)",padding:"8px 20px 16px",display:"flex",flexDirection:"column"}}>
          {([
            ["situations",lang==="fr"?"Votre situation":"Your situation"],
            ["expertises",lang==="fr"?"Expertises":"Expertise"],
            ["strategie",lang==="fr"?"Schéma directeur SI":"IT master plan"],
            ["ai",lang==="fr"?"IA & data":"AI & data"],
            ["cyber",lang==="fr"?"Cybersécurité":"Cybersecurity"],
            ["methode",lang==="fr"?"Méthode & engagements":"Method & commitments"],
            ["contact","Contact"],
          ] as const).map(([id,label])=>(
            <a key={id} href={"#"+id} onClick={(e)=>{e.preventDefault();goTo(id)}} style={{color:"#fff",textDecoration:"none",fontWeight:700,padding:"12px 0",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>{label}</a>
          ))}
          <a href="/dsi-de-transition" style={{color:"#6fd3bd",textDecoration:"none",fontWeight:700,padding:"12px 0",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>{lang==="fr"?"Offre DSI de transition →":"Interim CIO offer →"}</a>
          <a href="/schema-directeur" style={{color:"#6fd3bd",textDecoration:"none",fontWeight:700,padding:"12px 0",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>{lang==="fr"?"Offre schéma directeur SI →":"IT master plan offer →"}</a>
          <a href="/ia-cybersecurite" style={{color:"#6fd3bd",textDecoration:"none",fontWeight:700,padding:"12px 0",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>{lang==="fr"?"Offre IA & cybersécurité →":"AI & cybersecurity offer →"}</a>
          <a href="/formation" style={{color:"#6fd3bd",textDecoration:"none",fontWeight:700,padding:"12px 0",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>{lang==="fr"?"Formation et séminaires →":"Training & seminars →"}</a>
          <a href="/actualites" style={{color:"#6fd3bd",textDecoration:"none",fontWeight:700,padding:"12px 0",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>{lang==="fr"?"Actualités : la veille du mois →":"News: monthly watch →"}</a>
          <a href="/diagnostic" style={{color:"#6fd3bd",textDecoration:"none",fontWeight:700,padding:"12px 0"}}>{lang==="fr"?"Évaluer mon SI en 5 minutes →":"Assess my IT in 5 minutes →"}</a>
          <a href="tel:+33623733484" style={{marginTop:"10px",textAlign:"center",background:"#6fd3bd",color:"#000",fontWeight:800,padding:"12px",borderRadius:"4px",textDecoration:"none"}}>+33 (0)6 23 73 34 84</a>
          <a href="https://calendly.com/woilide_nagmar" target="_blank" rel="noopener noreferrer" style={{marginTop:"10px",textAlign:"center",background:"#c9a24a",color:"#101C2B",textDecoration:"none",fontWeight:800,padding:"12px",borderRadius:"6px"}}>{lang==="fr"?"Prendre rendez-vous : 30 minutes":"Book a 30-minute call"}</a>
        </div>
      )}

      {showTop && (
        <button aria-label={lang==="fr"?"Revenir en haut":"Back to top"} onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} style={{position:"fixed",right:"16px",bottom:"84px",zIndex:98,width:"44px",height:"44px",borderRadius:"50%",border:"1px solid rgba(111,211,189,0.5)",background:"rgba(13,24,36,0.9)",color:"#6fd3bd",fontSize:"1.2rem",cursor:"pointer",boxShadow:"0 4px 16px rgba(0,0,0,0.4)"}}>↑</button>
      )}

            {/* HERO */}
      <section id="transition" className="hero">
        <svg style={{position:"absolute",right:"4%",top:"50%",transform:"translateY(-50%)",width:"28vw",minWidth:"220px",maxWidth:"420px",opacity:0.08,zIndex:1}} viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="85" r="40" stroke="#6fd3bd" strokeWidth="1.5"/>
          <ellipse cx="100" cy="88" rx="22" ry="26" fill="rgba(111,211,189,0.08)" stroke="#6fd3bd" strokeWidth="1"/>
          <path d="M72 115 Q55 135 48 155" stroke="#6fd3bd" strokeWidth="1.2" fill="none"/>
          <path d="M80 120 Q68 145 65 168" stroke="#6fd3bd" strokeWidth="1.2" fill="none"/>
          <path d="M90 122 Q85 150 86 172" stroke="#6fd3bd" strokeWidth="1.2" fill="none"/>
          <path d="M100 123 Q100 152 102 174" stroke="#6fd3bd" strokeWidth="1.2" fill="none"/>
          <path d="M110 121 Q118 148 120 170" stroke="#6fd3bd" strokeWidth="1.2" fill="none"/>
          <circle cx="91" cy="82" r="4" fill="#6fd3bd"/>
          <circle cx="109" cy="82" r="4" fill="#6fd3bd"/>
        </svg>
        <div className="grid-bg"></div>
        <div style={{position:"relative",zIndex:2,maxWidth:"1280px",width:"100%",margin:"0 auto",textAlign:"left"}}>
          <div className="section-label" style={{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"0.4rem"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,borderRadius:"22%"}}/>
            <span style={{whiteSpace:"nowrap"}}>
              {lang==="fr"?"Management de transition":"Interim Management"}
            </span>
            <span className="eyebrow-sep" style={{opacity:0.6}}>·</span>
            <span style={{whiteSpace:"nowrap"}}>
              {lang==="fr"?"DSI · CAIO · RSSI / CISO · CTO":"CIO · CAIO · CISO · CTO"}
            </span>
          </div>
          <h1>{lang==="fr"?"DSI de transition, expert IA et cybersécurité.":"Interim CIO, AI and cybersecurity expert."}<br/><em>{lang==="fr"?"Sur place, opérationnel dès le premier jour de mission.":"On site, operational from day one of the mission."}</em></h1>
          <p>{lang==="fr"?"Votre business partner SI, avec une vision 360° : management de transition, direction de programme, transformation SI et cybersécurité pour les ETI et les groupes de Sophia Antipolis, Nice, Monaco et Aix-Marseille. 20 ans de direction SI en CODIR, des budgets de 3,5 à 27 M€ et des gains de productivité par l'IA mesurés en production.":"Your IT business partner, with a 360° view: interim management, programme direction, IT transformation and cybersecurity for mid-sized companies and groups in Sophia Antipolis, Nice, Monaco and Aix-Marseille. 20 years leading IT at executive-committee level, budgets from €3.5M to €27M, and AI productivity gains measured in production."}</p>
          <div className="buttons">
            <button className="btn-primary" onClick={()=>document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}>{lang==="fr"?"Parler de votre situation (30 min) →":"Discuss your situation (30 min) →"}</button>
            <a href="/diagnostic" className="btn-secondary" style={{border:"1px solid rgba(111,211,189,0.6)",color:"#6fd3bd",padding:"14px 24px",borderRadius:"4px",textDecoration:"none",fontWeight:700}}>{lang==="fr"?"Évaluer mon SI en 5 minutes":"Assess my IT in 5 minutes"}</a>
          </div>
        </div>

        {/* HERO CARD */}
        <div className="hero-card reveal">
          <div style={{display:"flex",alignItems:"center",gap:"14px",marginBottom:"24px",paddingBottom:"18px",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:900,color:"#fff"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> <strong>Conseil</strong></div>
              <div style={{fontSize:"0.65rem",fontWeight:700,color:"#6fd3bd",textTransform:"uppercase",letterSpacing:"0.1em"}}>{lang==="fr"?"Cabinet à taille humaine · réseau d'experts seniors":"Boutique firm · senior expert network"}</div>
            </div>
          </div>
          <div className="role-grid">
            <div className="role-box" style={{border:"1px solid rgba(111,211,189,0.25)",background:"linear-gradient(180deg,#18283A,#152434)"}}>
              <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"12px"}}><Icon name="dsi" size={26}/><div><div style={{fontSize:"1.4rem",fontWeight:900,color:"#6fd3bd"}}>{lang==="fr"?"DSI / CIO":"CIO"}</div></div></div>
              <div style={{height:"2px",background:"rgba(111,211,189,0.5)",marginBottom:"12px"}}></div>
              <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.45)",lineHeight:1.5,marginBottom:"6px"}}>{lang==="fr"?"Transformation SI & gouvernance · Alignement métier & performance":"IT Transformation & Governance · Business & Performance Alignment"}</div>
              <div style={{fontSize:"0.65rem",color:"rgba(255,255,255,0.3)",lineHeight:1.55}}>{lang==="fr"?"Alignement stratégie IT, gouvernance DSI, pilotage de la performance et gestion du portefeuille IT.":"IT strategy alignment, IT governance, performance management and IT portfolio."}</div>
            </div>
            <div className="role-box" style={{border:"1px solid rgba(190,100,255,0.3)",background:"linear-gradient(180deg,#18283A,#152434)"}}>
              <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"12px"}}><Icon name="ia" size={26}/><div><div style={{fontSize:"1.4rem",fontWeight:900,color:"#c084fc"}}>CAIO</div><div style={{fontSize:"0.65rem",fontWeight:700,color:"#a78bfa",textTransform:"uppercase"}}>{lang==="fr"?"INTELLIGENCE ARTIFICIELLE":"ARTIFICIAL INTELLIGENCE"}</div></div></div>
              <div style={{height:"2px",background:"rgba(190,100,255,0.5)",marginBottom:"12px"}}></div>
              <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.45)",lineHeight:1.5,marginBottom:"6px"}}>{lang==="fr"?"IA générative & agentique · Gouvernance IA & AI Act · Data intégrée":"Generative & agentic AI · AI governance & AI Act · Data built in"}</div>
              <div style={{fontSize:"0.65rem",color:"rgba(255,255,255,0.3)",lineHeight:1.55}}>{lang==="fr"?"Stratégie IA et socle data, comité IA, maîtrise du shadow AI, passage du POC à l'industrialisation. +15 à 20 % de productivité documentés.":"AI strategy and data foundations, AI committee, shadow AI control, from POC to production. +15 to 20% documented productivity."}</div>
            </div>
            <div className="role-box" style={{border:"1px solid rgba(255,80,80,0.3)",background:"linear-gradient(180deg,#18283A,#152434)"}}>
              <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"12px"}}><Icon name="rssi" size={26}/><div><div style={{fontSize:"1.4rem",fontWeight:900,color:"#ff6060"}}>{lang==="fr"?"RSSI / CISO":"CISO"}</div></div></div>
              <div style={{height:"2px",background:"rgba(255,80,80,0.5)",marginBottom:"12px"}}></div>
              <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.45)",lineHeight:1.5,marginBottom:"6px"}}>{lang==="fr"?"Cybersécurité, résilience & gestion des risques":"Cybersecurity, Resilience & Risk Management"}</div>
              <div style={{fontSize:"0.65rem",color:"rgba(255,255,255,0.3)",lineHeight:1.55}}>{lang==="fr"?"Stratégie cybersécurité, NIS2, ISO 27001, gestion des risques et réponse aux incidents.":"Cybersecurity strategy, NIS2, ISO 27001, risk management and incident response."}</div>
            </div>
            <div className="role-box" style={{border:"1px solid rgba(0,240,192,0.3)",background:"linear-gradient(180deg,#18283A,#152434)"}}>
              <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"12px"}}><Icon name="cloud" size={26}/><div><div style={{fontSize:"1.4rem",fontWeight:900,color:"#00f0c0"}}>CTO</div><div style={{fontSize:"0.65rem",fontWeight:700,color:"#00f0c0",textTransform:"uppercase"}}>{lang==="fr"?"ARCHITECTURE & CLOUD":"ARCHITECTURE & CLOUD"}</div></div></div>
              <div style={{height:"2px",background:"rgba(0,240,192,0.5)",marginBottom:"12px"}}></div>
              <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.45)",lineHeight:1.5,marginBottom:"6px"}}>{lang==="fr"?"Architecture, cloud · Infogérance":"Architecture, cloud · Managed services"}</div>
              <div style={{fontSize:"0.65rem",color:"rgba(255,255,255,0.3)",lineHeight:1.55}}>{lang==="fr"?"Architecture et urbanisation du SI, cloud hybride (Azure) et Kubernetes, orchestration des API et des agents IA, pilotage de l'infogérance et réversibilité des contrats.":"Enterprise architecture, hybrid cloud (Azure) and Kubernetes, orchestration of APIs and AI agents, managed-services governance and contract reversibility."}</div>
            </div>
          </div>
          <div className="tag-list">
            <div className="tag" style={{borderColor:"rgba(111,211,189,0.4)",color:"#6fd3bd",background:"rgba(111,211,189,0.06)"}}>{lang==="fr"?"Management de transition":"Interim Management"}</div>
            <div className="tag" style={{borderColor:"rgba(184,108,255,0.4)",color:"#b86cff",background:"rgba(184,108,255,0.06)"}}>{lang==="fr"?"Schéma directeur":"IT Master Plan"}</div>
            <div className="tag" style={{borderColor:"rgba(40,156,255,0.4)",color:"#289cff",background:"rgba(40,156,255,0.06)"}}>{lang==="fr"?"Cloud & Architecture":"Cloud & Architecture"}</div>
            <div className="tag" style={{borderColor:"rgba(255,152,0,0.4)",color:"#ff9800",background:"rgba(255,152,0,0.06)"}}>{lang==="fr"?"Direction de programme":"Programme Direction"}</div>
            <div className="tag" style={{borderColor:"rgba(0,255,213,0.55)",color:"#00ffd5",background:"rgba(0,255,213,0.16)",fontWeight:800}}>{lang==="fr"?"IA & Gouvernance IA":"AI & AI Governance"}</div>
            <div className="tag" style={{borderColor:"rgba(53,255,156,0.4)",color:"#35ff9c",background:"rgba(53,255,156,0.06)"}}>{lang==="fr"?"Green IT":"Green IT"}</div>
            <div className="tag" style={{borderColor:"rgba(255,77,77,0.55)",color:"#ff4d4d",background:"rgba(255,77,77,0.16)",fontWeight:800}}>{lang==="fr"?"Cybersécurité":"Cybersecurity"}</div>
            <div className="tag" style={{borderColor:"rgba(184,108,255,0.4)",color:"#b86cff",background:"rgba(184,108,255,0.06)"}}>{lang==="fr"?"Fusion & M&A":"M&A"}</div>
            <div className="tag" style={{borderColor:"rgba(255,107,107,0.4)",color:"#ff6b6b",background:"rgba(255,107,107,0.06)"}}>{lang==="fr"?"Gestion de crise":"Crisis Management"}</div>
          </div>
          <div style={{background:"rgba(111,211,189,0.04)",border:"1px solid rgba(111,211,189,0.1)",borderRadius:12,padding:"18px"}}>
            <p style={{fontSize:"0.78rem",color:"rgba(255,255,255,0.5)",lineHeight:1.7,marginBottom:"8px"}}>{lang==="fr"?"Missions directes ou via cabinets partenaires. Management de transition, transformation SI, gouvernance IT, cybersécurité, IA & Innovation.":"Direct assignments or partner firms. Interim management, IT transformation, IT governance, cybersecurity, AI & Innovation."}</p>
            <div style={{fontSize:"0.72rem",fontWeight:800,color:"#6fd3bd"}}>{lang==="fr"?"Sophia Antipolis · Nice · Monaco · Aix-Marseille · Paris · Suisse · International":"Sophia Antipolis · Nice · Monaco · Aix-Marseille · Paris · Switzerland · International"}</div>
          </div>
        </div>
      </section>

      {/* RÉSULTATS EN CHIFFRES */}
      <section id="resultats" aria-label={lang==="fr"?"Résultats obtenus":"Results delivered"} style={{background:"#0D1824",borderTop:"1px solid rgba(111,211,189,0.08)",padding:"2.2rem 1.5rem",minHeight:"auto"}}>
        <div className="resultats-grid" style={{maxWidth:"1280px",width:"100%",margin:"0 auto"}}>
          {(lang==="fr"?[
            ["20 ans","de direction SI en CODIR et COMEX","ETI et groupes de 50 M€ à 1,5 Md€"],
            ["+15 à 20 %","de productivité grâce à l'IA","Pharma multi-pays, documentés en 6 mois"],
            ["-30 %","de délais de traitement","Groupe immobilier, données de 4 ERP réunies"],
            ["48 h","pour déployer un plan de reprise","Énergies renouvelables, en pleine crise"]
          ]:[
            ["20 years","leading IT at executive-committee level","Mid-caps and groups from €50M to €1.5B"],
            ["+15 to 20%","productivity from AI","Multi-country pharma, documented in 6 months"],
            ["-30%","processing delays","Real estate group, data from 4 ERPs combined"],
            ["48h","to deploy a recovery plan","Renewable energy, in the middle of a crisis"]
          ]).map(([n,t,c])=>(
            <div key={n} style={{borderLeft:"3px solid #6fd3bd",paddingLeft:"1rem"}}>
              <div style={{fontSize:"clamp(1.45rem,3.4vw,2.6rem)",fontWeight:900,color:"#6fd3bd",lineHeight:1.05,whiteSpace:"nowrap"}}>{n}</div>
              <div style={{fontSize:"0.92rem",fontWeight:700,color:"#fff",marginTop:"0.3rem"}}>{t}</div>
              <div style={{fontSize:"0.75rem",color:"rgba(255,255,255,0.5)",marginTop:"0.2rem",lineHeight:1.5}}>{c}</div>
            </div>
          ))}
        </div>
      </section>

                  {/* COMMENT NOUS INTERVENONS */}
      {/* VOTRE SITUATION */}
      <section id="situations" style={{background:"#101C2B",borderTop:"1px solid rgba(255,255,255,0.04)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto"}}>
          <div className="section-label">{lang==="fr"?"VOTRE SITUATION":"YOUR SITUATION"}</div>
          <h2 className="section-title">{lang==="fr"?"Vous êtes dans l'une de ces situations ?":"Does one of these sound familiar?"}</h2>
          <div className="situations-grid">
            {(lang==="fr"?[
              {i:"relais",h:"/dsi-de-transition",t:"Votre DSI part ou ne peut plus tenir le poste",e:"Projets gelés, équipes qui décrochent, dépendance aux prestataires.",d:"Remplacement immédiat, sans interruption de l'activité : continuité des opérations, réorganisation et préparation de la succession.",u:"Durée type : 3 à 9 mois",l:"Résultat : DSI stabilisée, successeur en poste"},
              {i:"jalons",h:"#contact",t:"Un programme ou un ERP dérape, un retournement à mener",e:"Chaque mois de retard coûte, le budget n'est plus maîtrisé.",d:"Diagnostic flash, recadrage avec l'intégrateur, nouveau plan réaliste et pilotage jusqu'à la mise en service.",u:"Durée type : 1 à 3 mois de diagnostic, puis pilotage",l:"Résultat : plan recadré, coûts et délais tenus"},
              {i:"ia",h:"/ia-cybersecurite",t:"Vos équipes utilisent déjà l'IA, sans cadre ni gains mesurés",e:"Des dépenses sans retour, des données sensibles exposées.",d:"Recensement des usages, gouvernance IA, choix de 2 ou 3 cas d'usage par la valeur, passage en production et adoption par les équipes.",u:"Durée type : 3 à 6 mois",l:"Résultat : usages encadrés, gains mesurés"},
              {i:"bouclier",h:"/ia-cybersecurite",t:"Une cyberattaque ou une mise en conformité NIS2",e:"Arrêt de l'activité, responsabilité de la direction engagée.",d:"Gestion de crise et remédiation immédiates, puis plan de conformité NIS2, DORA, RGPD et AI Act, avec preuves.",u:"Durée type : crise immédiate, conformité 6 à 18 mois",l:"Résultat : activité rétablie, preuves pour l'assureur"},
              {i:"lien",h:"#contact",t:"Fusion-acquisition, LBO ou carve-out",e:"Séparer ou intégrer le SI sans casser l'activité, dans le calendrier de l'opération et du fonds.",d:"Diagnostic d'intégration, carve-out, convergence des ERP et des données, accords de services transitoires.",u:"Durée type : 6 à 18 mois",l:"Résultat : SI intégré ou séparé, dans les délais de l'opération"},
              {i:"graph",h:"#contact",t:"Vos coûts IT augmentent sans visibilité",e:"Un budget qui dérive, une valeur difficile à démontrer.",d:"Diagnostic des coûts, rationalisation des contrats et des applications, infogérance, Green IT.",u:"Durée type : 1 à 3 mois de diagnostic",l:"Résultat : économies chiffrées, coûts pilotés"}
            ]:[
              {i:"relais",h:"/dsi-de-transition",t:"Your CIO is leaving or can no longer hold the role",e:"Frozen projects, disengaged teams, dependence on suppliers.",d:"Immediate replacement, with no interruption to the business: continuity of operations, reorganisation and succession planning.",u:"Typical duration: 3 to 9 months",l:"Outcome: stable IT function, successor in place"},
              {i:"jalons",h:"#contact",t:"A programme or ERP is going off track, a turnaround to lead",e:"Every month of delay costs money, the budget is out of control.",d:"Flash assessment, reset with the integrator, a realistic new plan and steering through go-live.",u:"Typical duration: 1 to 3-month assessment, then steering",l:"Outcome: reset plan, cost and schedule on track"},
              {i:"ia",h:"/ia-cybersecurite",t:"Your teams already use AI, with no framework or measured gains",e:"Spending with no return, sensitive data exposed.",d:"Usage mapping, AI governance, 2 or 3 use cases chosen by value, moved to production and adopted by teams.",u:"Typical duration: 3 to 6 months",l:"Outcome: governed usage, measured gains"},
              {i:"bouclier",h:"/ia-cybersecurite",t:"A cyberattack or NIS2 compliance",e:"Business stopped, management liability engaged.",d:"Immediate crisis management and remediation, then a NIS2, DORA, GDPR and AI Act compliance plan, with evidence.",u:"Typical duration: crisis now, compliance 6 to 18 months",l:"Outcome: business restored, evidence for insurers"},
              {i:"lien",h:"#contact",t:"Merger & acquisition, LBO or carve-out",e:"Separate or integrate IT without breaking the business, on the deal and investor timeline.",d:"Integration assessment, carve-out, ERP and data convergence, transitional service agreements.",u:"Typical duration: 6 to 18 months",l:"Outcome: IT merged or separated within the deal timeline"},
              {i:"graph",h:"#contact",t:"Your IT costs are rising without visibility",e:"A drifting budget, value hard to demonstrate.",d:"Cost assessment, rationalisation of contracts and applications, managed services, Green IT.",u:"Typical duration: 1 to 3-month assessment",l:"Outcome: quantified savings, costs under control"}
            ]).map((c)=>(
              <a key={c.i} href={c.h} onClick={(e)=>{if(c.h==="#contact"){e.preventDefault();document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}}} style={{textDecoration:"none",color:"inherit",background:"#18283A",border:"1px solid rgba(111,211,189,0.15)",borderRadius:"14px",padding:"1.4rem",display:"flex",flexDirection:"column",gap:"0.6rem"}}>
                <Icon name={c.i} size={24}/>
                <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",lineHeight:1.3}}>{c.t}</div>
                <div style={{fontSize:"0.78rem",color:"#ffb86b",lineHeight:1.5}}><strong>{lang==="fr"?"Enjeu : ":"At stake: "}</strong>{c.e}</div>
                <div style={{fontSize:"0.82rem",color:"rgba(255,255,255,0.6)",lineHeight:1.6,flex:1}}>{c.d}</div>
                <div style={{fontSize:"0.75rem",color:"#6fd3bd",fontWeight:700}}>{c.u}</div>
                <div style={{fontSize:"0.75rem",color:"rgba(255,255,255,0.5)"}}>{c.l}</div>
                <div style={{fontSize:"0.8rem",color:"#6fd3bd",fontWeight:800,marginTop:"0.3rem"}}>{c.h==="#contact"?(lang==="fr"?"Parler de votre situation →":"Discuss your situation →"):(lang==="fr"?"Voir l'offre →":"See the offer →")}</div>
              </a>
            ))}
          </div>
          <div style={{marginTop:"2.5rem",background:"rgba(111,211,189,0.05)",border:"1px solid rgba(111,211,189,0.15)",borderRadius:"14px",padding:"1.6rem"}}>
            <div style={{fontSize:"1.15rem",fontWeight:900,color:"#fff",marginBottom:"1rem"}}>{lang==="fr"?"Pourquoi un spécialiste plutôt qu'un cabinet généraliste ?":"Why a specialist rather than a generalist firm?"}</div>
            <div className="specialiste-grid">
              {(lang==="fr"?[
                ["DSI de métier","20 ans de direction SI en CODIR : pas un profil trouvé dans un vivier, un dirigeant qui a déjà tenu le poste."],
                ["IA et cyber en production","Des gains d'IA mesurés et des mises en conformité menées, pas seulement des recommandations."],
                ["Présent sur place","Basé sur la Côte d'Azur : Sophia Antipolis, Nice, Monaco, Aix-Marseille. Démarrage sous 1 à 2 semaines."]
              ]:[
                ["A CIO by trade","20 years leading IT at executive-committee level: not a profile from a pool, an executive who has held the role."],
                ["AI and cyber in production","Measured AI gains and completed compliance programmes, not just recommendations."],
                ["On site","Based on the French Riviera: Sophia Antipolis, Nice, Monaco, Aix-Marseille. Start within 1 to 2 weeks."]
              ]).map(([h,p])=>(
                <div key={h}>
                  <div style={{fontSize:"0.9rem",fontWeight:800,color:"#6fd3bd",marginBottom:"0.35rem"}}>{h}</div>
                  <div style={{fontSize:"0.82rem",color:"rgba(255,255,255,0.6)",lineHeight:1.6}}>{p}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="modes" style={{background:"#13212F",borderTop:"1px solid rgba(255,255,255,0.04)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto 3rem"}}>
          <div className="section-label" style={{display:"flex",alignItems:"center"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,marginRight:"0.9rem",borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",letterSpacing:"normal",textTransform:"none",marginBottom:"2px"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> Conseil</div>
              <div>{lang==="fr"?"COMMENT NOUS INTERVENONS":"HOW WE WORK"}</div>
            </div>
          </div>
          <h2 className="section-title">{lang==="fr"?"Quatre façons d'intervenir,":"Four ways to engage,"}<br/><span style={{color:"#6fd3bd"}}>{lang==="fr"?"une seule exigence : l'impact.":"one single requirement: impact."}</span></h2>
        </div>
        <div className="modes-grid reveal" style={{maxWidth:"1280px",margin:"0 auto 3rem"}}>
          {modes[lang].map((m,i)=>(
            <div key={i} className="mode-card" style={{background:"rgba(24,40,58,0.8)",border:`1px solid ${m.color}33`,borderLeft:`3px solid ${m.color}`}}>
              <div style={{marginBottom:"1rem"}}><Icon name={m.icon} size={26}/></div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",marginBottom:"0.5rem"}}>{m.title}</div>
              <div style={{fontSize:"0.82rem",color:"rgba(255,255,255,0.55)",lineHeight:1.7}}>{m.desc}</div>
            </div>
          ))}
        </div>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",minWidth:0,boxSizing:"border-box",margin:"0 auto 3rem",background:"rgba(24,40,58,0.6)",border:"1px solid rgba(201,162,74,0.25)",borderRadius:"10px",padding:"1.5rem"}}>
          <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",marginBottom:"0.3rem"}}>{lang==="fr"?"Transition ou temps partagé : lequel pour vous ?":"Interim or part-time: which one for you?"}</div>
          <div style={{fontSize:"0.82rem",color:"rgba(255,255,255,0.55)",marginBottom:"1rem"}}>{lang==="fr"?"Le diagnostic flash aide à choisir. Les deux formules s'enchaînent : une transition peut se poursuivre à temps partagé.":"The flash assessment helps you choose. The two formats follow on: an interim assignment can continue part-time."}</div>
          <div style={{overflowX:"auto",maxWidth:"100%"}}>
            <table className="tp-table" style={{width:"100%",borderCollapse:"collapse",fontSize:"0.82rem"}}>
              <thead>
                <tr>
                  <th style={{textAlign:"left",padding:"0.6rem",color:"rgba(255,255,255,0.45)",fontWeight:600,borderBottom:"1px solid rgba(255,255,255,0.08)"}}></th>
                  <th style={{textAlign:"left",padding:"0.6rem",color:"#6fd3bd",fontWeight:800,borderBottom:"1px solid rgba(255,255,255,0.08)"}}>{lang==="fr"?"Management de transition":"Interim management"}</th>
                  <th style={{textAlign:"left",padding:"0.6rem",color:"#c9a24a",fontWeight:800,borderBottom:"1px solid rgba(255,255,255,0.08)"}}>{lang==="fr"?"DSI à temps partagé":"Part-time CIO"}</th>
                </tr>
              </thead>
              <tbody>
                {(lang==="fr"?[
                  ["Besoin","Remplacer, redresser, conduire un projet","Piloter l'informatique en continu"],
                  ["Démarrage","Immersion et constat dès les premiers jours","Diagnostic, puis plan d'actions priorisé"],
                  ["Rythme","3 à 5 jours par semaine","2 à 6 jours par mois"],
                  ["Durée","3 à 9 mois","12 mois et plus"],
                  ["Résultat","Le projet est mené, le relais est passé","La fonction est tenue : sécurité, budget, prestataires, IA"],
                  ["Pour le dirigeant","Un cadre opérationnel qui tient la barre","Un interlocuteur unique, sans recrutement ni gestion RH"],
                  ["Budget","Tarif journalier, sur la durée de la mission","Forfait mensuel adapté à votre taille et à vos besoins, défini ensemble au premier échange"],
                ]:[
                  ["Need","Replace, turn around, lead a project","Run IT on an ongoing basis"],
                  ["Start","Immersion and findings in the first days","Assessment, then a prioritised action plan"],
                  ["Pace","3 to 5 days a week","2 to 6 days a month"],
                  ["Duration","3 to 9 months","12 months or more"],
                  ["Outcome","The project is delivered, the handover done","The function is covered: security, budget, suppliers, AI"],
                  ["For the CEO","A hands-on executive at the helm","A single point of contact, no hiring or HR admin"],
                  ["Budget","Daily rate, for the length of the assignment","Monthly fee tailored to your size and needs, agreed together at the first meeting"],
                ]).map(([k,a,b])=>(
                  <tr key={k}>
                    <td style={{padding:"0.6rem",color:"#fff",fontWeight:700,borderBottom:"1px solid rgba(255,255,255,0.05)"}}>{k}</td>
                    <td style={{padding:"0.6rem",color:"rgba(255,255,255,0.65)",borderBottom:"1px solid rgba(255,255,255,0.05)"}}>{a}</td>
                    <td style={{padding:"0.6rem",color:"rgba(255,255,255,0.65)",borderBottom:"1px solid rgba(255,255,255,0.05)"}}>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{marginTop:"1.2rem",display:"flex",alignItems:"center",gap:"1rem",flexWrap:"wrap"}}>
            <a href="https://calendly.com/woilide_nagmar" target="_blank" rel="noopener noreferrer" style={{display:"inline-block",padding:"12px 20px",borderRadius:"6px",fontWeight:800,fontSize:"0.88rem",textDecoration:"none",background:"#c9a24a",color:"#101C2B",border:"1px solid #c9a24a"}}>{lang==="fr"?"En parler 30 minutes":"Talk it over for 30 minutes"}</a>
            <div style={{fontSize:"0.8rem",color:"rgba(255,255,255,0.5)"}}>{lang==="fr"?"Un premier échange, en visio.":"A first conversation, by video call."}</div>
          </div>
        </div>

              {/* EXPERTISES */}
      <section id="expertises" style={{alignItems:"center",background:"#101C2B",borderTop:"1px solid rgba(255,255,255,0.04)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto"}}>
          <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1rem"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> <strong style={{color:"#fff"}}>Conseil</strong></div>
              <div style={{fontSize:"0.7rem",fontWeight:700,color:"#6fd3bd",textTransform:"uppercase",letterSpacing:"0.1em"}}>{lang==="fr"?"Cabinet à taille humaine · réseau d'experts seniors":"Boutique firm · senior expert network"}</div>
            </div>
          </div>
          <h2 className="section-title">{lang==="fr"?"Une pieuvre, huit tentacules.":"One octopus, eight tentacles."}<br/><span style={{color:"#6fd3bd"}}>{lang==="fr"?"Un interlocuteur unique.":"A single strategic partner."}</span></h2>
          <p style={{fontSize:"1rem",lineHeight:1.8,color:"rgba(255,255,255,0.7)",maxWidth:"1100px",marginBottom:"3rem"}}>
            {lang==="fr"?"DSI de transition, schéma directeur, IA, cybersécurité, cloud, programmes, crise et Green IT — une approche pragmatique centrée business.":"Interim CIO, IT master plan, AI, cybersecurity, cloud, programmes, crisis and Green IT — a pragmatic business-driven approach."}
          </p>
        </div>
        <div style={{maxWidth:"1280px",margin:"0 auto",width:"100%",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"24px"}} className="expertises-grid reveal">
          {(lang==="fr"?[
            {n:"01",t:"DSI de transition",c:"#6fd3bd",i:"relais",d:"Transition de direction, restructuration, gouvernance DSI, pilotage de la performance et alignement business."},
            {n:"02",t:"Schéma directeur & Transformation SI",c:"#b86cff",i:"carte",d:"Cartographie du SI, diagnostic, schéma directeur, feuille de route, stratégie ERP et modernisation du SI."},
            {n:"03",t:"IA & CAIO de transition",c:"#00ffd5",i:"ia",d:"Stratégie IA, IA générative et agentique, gouvernance IA et AI Act, dialogue social et consultation du CSE, passage du POC à l'industrialisation."},
            {n:"04",t:"Cybersécurité & RSSI de transition",c:"#ff4d4d",i:"bouclier",d:"Conformité et diagnostic cyber, NIS2, DORA, RGPD, ISO 27001, PCA/PRA et preuves pour l'assureur et l'auditeur."},
            {n:"05",t:"Architecture & CTO de transition",c:"#289cff",i:"cloud",d:"Architecture et urbanisation du SI, cloud hybride et Kubernetes, orchestration des API et des agents IA, pilotage de l'infogérance et réversibilité des contrats."},
            {n:"06",t:"Direction de programme",c:"#ff9800",i:"jalons",d:"Programmes complexes, appels d'offres et intégrateurs, maîtrise des coûts, des délais et de la qualité."},
            {n:"07",t:"Gestion de crise",c:"#ff6b6b",i:"phare",d:"Crise IT ou managériale, départ soudain du DSI, remédiation et stabilisation rapide."},
            {n:"08",t:"Green IT & Optimisation des coûts",c:"#35ff9c",i:"feuille",d:"Virtualisation, rationalisation du parc et des applications, réemploi du matériel, démarche RSE."}
          ]:[
            {n:"01",t:"Interim CIO",c:"#6fd3bd",i:"relais",d:"Interim leadership, restructuring, IT governance, performance management and business alignment."},
            {n:"02",t:"IT Master Plan & Transformation",c:"#b86cff",i:"carte",d:"IT landscape mapping, assessment, IT master plan, roadmap, ERP strategy and IT modernisation."},
            {n:"03",t:"AI & Interim CAIO",c:"#00ffd5",i:"ia",d:"AI strategy, generative and agentic AI, AI governance and AI Act, employee representative consultation, from POC to production."},
            {n:"04",t:"Cybersecurity & Interim CISO",c:"#ff4d4d",i:"bouclier",d:"Compliance and cyber assessment, NIS2, DORA, GDPR, ISO 27001, BCP/DRP and evidence for insurers and auditors."},
            {n:"05",t:"Architecture & Interim CTO",c:"#289cff",i:"cloud",d:"Enterprise architecture, hybrid cloud and Kubernetes, orchestration of APIs and AI agents, managed-services governance and contract reversibility."},
            {n:"06",t:"Programme Direction",c:"#ff9800",i:"jalons",d:"Complex programmes, tenders and integrators, cost, schedule and quality control."},
            {n:"07",t:"Crisis Management",c:"#ff6b6b",i:"phare",d:"IT or leadership crisis, sudden CIO departure, remediation and rapid stabilisation."},
            {n:"08",t:"Green IT & Cost Optimisation",c:"#35ff9c",i:"feuille",d:"Virtualisation, rationalisation of hardware and applications, hardware reuse, CSR programme."}
          ]).map(card=>(
            <div key={card.n} style={{background:"linear-gradient(180deg,#18283A,#14222F)",border:`1px solid ${card.c}55`,borderRadius:"16px",padding:"clamp(16px,3vw,32px)",minHeight:"auto",display:"flex",flexDirection:"column",boxShadow:`0 0 20px ${card.c}18`,wordBreak:"break-word",overflow:"hidden"}}>
              <div style={{display:"flex",justifyContent:"flex-start",alignItems:"center",marginBottom:"14px",gap:"12px"}}>
                <Icon name={card.i} size={30}/>
                <div style={{fontSize:"1.5rem",fontWeight:900,color:card.c}}>{card.n}</div>
              </div>
              <h3 style={{fontSize:"clamp(0.95rem,2vw,1.2rem)",fontWeight:900,color:"white",marginBottom:"12px",lineHeight:1.2}}>{card.t}</h3>
              <div style={{height:"2px",width:"100%",background:card.c,marginBottom:"14px"}}></div>
              <p style={{color:"rgba(255,255,255,0.75)",lineHeight:1.7,fontSize:"0.88rem"}}>{card.d}</p>
            </div>
          ))}
        </div>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"2.5rem auto 0"}}>
          <div className="section-label" style={{marginBottom:"1rem"}}>{lang==="fr"?"DOMAINES D'INTERVENTION":"AREAS OF EXPERTISE"}</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:"0.6rem"}}>
            {(lang==="fr"?["Stratégie des systèmes d'information","Gouvernance des SI","Architecture et urbanisation du SI","Direction de programme","Transformation digitale","ERP et CRM : SAP S/4HANA, Microsoft Dynamics 365, Salesforce","E-commerce et portails : Magento, PIM, DAM, PLM","Data Platform et MDM","IA générative et agentique : assistants IA internes, agents IA, RAG, automatisation des processus","Cybersécurité et conformité : ISO 27001, NIS2, RGPD, AI Act, PRA/PCA","Digital Workplace, infrastructures, cloud hybride et télécoms : Microsoft 365, Azure, datacenters, infogérance","Green IT et optimisation des coûts : virtualisation et consolidation, réemploi du matériel (postes, téléphones), économie circulaire, optimisation des espaces, démarches RSE (EcoVadis)"]
            :["IT Strategy","IT Governance","Enterprise Architecture","Programme Management","Digital Transformation","ERP and CRM: SAP S/4HANA, Microsoft Dynamics 365, Salesforce","E-commerce and portals: Magento, PIM, DAM, PLM","Data Platform and MDM","Generative and agentic AI: in-house AI assistants, AI agents, RAG, process automation","Cybersecurity and compliance: ISO 27001, NIS 2, GDPR, AI Act, DRP/BCP","Digital Workplace, infrastructure, hybrid cloud and telecoms: Microsoft 365, Azure, data centres, managed services","Green IT and cost optimisation: virtualisation and consolidation, hardware reuse (laptops, phones), circular economy, office space optimisation, CSR programmes (EcoVadis)"]).map((d,i)=>(
              <span key={i} style={{fontSize:"0.8rem",color:"rgba(255,255,255,0.8)",border:"1px solid rgba(111,211,189,0.25)",background:"rgba(111,211,189,0.05)",borderRadius:"999px",padding:"0.45rem 0.9rem",lineHeight:1.4}}>{d}</span>
            ))}
          </div>
        </div>
      </section>

            {/* STRATÉGIE SI & GOUVERNANCE */}
      <section id="strategie" style={{background:"#13212F",borderTop:"1px solid rgba(111,211,189,0.06)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto 3rem"}}>
          <div className="section-label" style={{display:"flex",alignItems:"center"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,marginRight:"0.9rem",borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",letterSpacing:"normal",textTransform:"none",marginBottom:"2px"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> Conseil</div>
              <div>{lang==="fr"?"STRATÉGIE SI & GOUVERNANCE":"IT STRATEGY & GOVERNANCE"}</div>
            </div>
          </div>
          <h2 className="section-title">
            {lang==="fr"?"Diagnostic SI &":"IT Assessment &"}<br/>
            <span style={{color:"#6fd3bd"}}>{lang==="fr"?"Schéma directeur.":"IT Master Plan."}</span>
          </h2>
          <p className="section-sub">
            {lang==="fr"
              ?"Structurer vos projets en lien avec la stratégie d'entreprise — alignement IT/métiers, plan pluriannuel, feuilles de route et optimisation des processus."
              :"Structure your projects in line with business strategy — IT/business alignment, multi-year plan, roadmaps and process optimization."}
          </p>
        </div>

        <div className="two-col-grid reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2rem"}}>

          {/* Schéma Directeur SI */}
          <div style={{background:"rgba(24,40,58,0.8)",border:"1px solid rgba(111,211,189,0.2)",borderRadius:"16px",padding:"2rem",borderTop:"3px solid #6fd3bd"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem"}}>
              <Icon name="carte" size={26}/>
              <div>
                <div style={{fontSize:"1.1rem",fontWeight:900,color:"#fff"}}>{lang==="fr"?"Schéma directeur SI":"IT Master Plan"}</div>
                <div style={{fontSize:"0.65rem",fontWeight:700,color:"#6fd3bd",textTransform:"uppercase",letterSpacing:"0.08em"}}>{lang==="fr"?"Aligner votre SI sur votre stratégie business":"Align your IT with your business strategy"}</div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
              {(lang==="fr"?[
                {t:"Définition du schéma directeur informatique",d:"Assister la Direction pour définir le plan pluriannuel destiné à aligner le développement du Système d'Information sur la stratégie de l'entreprise."},
                {t:"Feuille de route SI",d:"Traduire le schéma directeur en une trajectoire à 3 ans et une feuille de route détaillée à 12 mois, en assurant la cohérence entre les projets."},
                {t:"Pilotage du schéma directeur",d:"Garantir auprès de la Direction générale la cohérence de son exécution : arbitrage, priorisation et gouvernance des projets."},
                {t:"IA, cybersécurité & conformité intégrées",d:"Les usages de l'IA, les exigences NIS2 et AI Act et la continuité d'activité entrent dans le schéma directeur : une seule trajectoire, pas trois plans séparés."},
              ]:[
                {t:"IT Master Plan Definition",d:"Assist management in defining the multi-year plan to align IT system development with the company's strategy."},
                {t:"IT roadmap",d:"Turn the master plan into a 3-year trajectory and a detailed 12-month roadmap, ensuring consistency across projects."},
                {t:"Master plan governance",d:"Ensure consistent execution for executive management: arbitration, prioritisation and project governance."},
                {t:"AI, cybersecurity & compliance built in",d:"AI usage, NIS2 and AI Act requirements and business continuity are part of the master plan: one trajectory, not three separate plans."},
              ]).map((item,i)=>(
                <div key={i} style={{display:"flex",gap:"0.8rem",alignItems:"flex-start",padding:"1rem",background:"rgba(111,211,189,0.04)",border:"1px solid rgba(111,211,189,0.1)",borderRadius:"8px"}}>
                  <span style={{color:"#6fd3bd",fontWeight:900,flexShrink:0,fontSize:"0.8rem"}}>→</span>
                  <div>
                    <div style={{fontSize:"0.82rem",fontWeight:700,color:"#fff",marginBottom:"0.25rem"}}>{item.t}</div>
                    <div style={{fontSize:"0.73rem",color:"rgba(255,255,255,0.45)",lineHeight:1.65}}>{item.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Optimisation & Diagnostic SI */}
          <div style={{background:"rgba(24,40,58,0.8)",border:"1px solid rgba(168,85,247,0.2)",borderRadius:"16px",padding:"2rem",borderTop:"3px solid #a855f7"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem"}}>
              <Icon name="loupe" size={26}/>
              <div>
                <div style={{fontSize:"1.1rem",fontWeight:900,color:"#fff"}}>{lang==="fr"?"Optimisation des processus & Diagnostic SI":"Process Optimization & IT Assessment"}</div>
                <div style={{fontSize:"0.65rem",fontWeight:700,color:"#a855f7",textTransform:"uppercase",letterSpacing:"0.08em"}}>{lang==="fr"?"Identifier les gains & structurer votre organisation":"Identify gains & structure your organization"}</div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
              {(lang==="fr"?[
                {t:"Diagnostic SI complet",d:"Évaluation complète du SI : maturité, risques, dette technique, conformité et recommandations d'amélioration priorisées."},
                {t:"Organisation cible & processus",d:"Définir l'organisation cible et les processus de gestion à partir des orientations DG & métiers, en se focalisant sur les enjeux majeurs."},
                {t:"Trajectoire & plan d'actions",d:"Préconiser une trajectoire validée par la DG et les métiers pour aboutir à l'amélioration recherchée, avec un plan d'actions concret."},
                {t:"Coûts & dépendances fournisseurs",d:"Coût complet sur 5 ans, contrats et abonnements SaaS, y compris le shadow IT, réversibilité : savoir ce que coûte vraiment le SI, et pouvoir changer de fournisseur."},
              ]:[
                {t:"Full IT assessment",d:"Comprehensive IT assessment: maturity, risks, technical debt, compliance and prioritised improvement recommendations."},
                {t:"Target organisation & processes",d:"Define the target organisation and management processes based on executive and business direction, focusing on major challenges."},
                {t:"Trajectory & action plan",d:"Recommend a trajectory validated by management and business teams to achieve the desired improvement, with a concrete action plan."},
                {t:"Costs & supplier dependencies",d:"5-year total cost, SaaS contracts and subscriptions, including shadow IT, reversibility: know what IT really costs, and be able to switch suppliers."},
              ]).map((item,i)=>(
                <div key={i} style={{display:"flex",gap:"0.8rem",alignItems:"flex-start",padding:"1rem",background:"rgba(168,85,247,0.04)",border:"1px solid rgba(168,85,247,0.1)",borderRadius:"8px"}}>
                  <span style={{color:"#a855f7",fontWeight:900,flexShrink:0,fontSize:"0.8rem"}}>→</span>
                  <div>
                    <div style={{fontSize:"0.82rem",fontWeight:700,color:"#fff",marginBottom:"0.25rem"}}>{item.t}</div>
                    <div style={{fontSize:"0.73rem",color:"rgba(255,255,255,0.45)",lineHeight:1.65}}>{item.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* KPIs */}
        <div className="reveal kpi-row" style={{maxWidth:"1280px",width:"100%",margin:"2rem auto 0",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:0,background:"rgba(111,211,189,0.04)",border:"1px solid rgba(111,211,189,0.1)",borderRadius:"12px",overflow:"hidden"}}>
          {(lang==="fr"?[
            {v:"1-3 mois",l:"Diagnostic & audit"},
            {v:"3 ans",l:"Trajectoire SI"},
            {v:"CODIR/DG",l:"Niveau pilotage"},
          ]:[
            {v:"1-3 months",l:"Assessment & audit"},
            {v:"3 yrs",l:"IT trajectory"},
            {v:"Board",l:"Gov. level"},
          ]).map((s,i,arr)=>(
            <div key={i} style={{flex:1,padding:"1.5rem",textAlign:"center",borderRight:i<arr.length-1?"1px solid rgba(111,211,189,0.1)":"none"}}>
              <div style={{fontSize:"1.8rem",fontWeight:900,color:"#6fd3bd",lineHeight:1}}>{s.v}</div>
              <div style={{fontSize:"0.65rem",color:"rgba(255,255,255,0.3)",textTransform:"uppercase",letterSpacing:"0.06em",marginTop:"0.3rem"}}>{s.l}</div>
            </div>
          ))}
        </div>
        <div style={{maxWidth:"1280px",width:"100%",margin:"2rem auto 0"}}>
          <a href="/schema-directeur" style={{display:"inline-block",padding:"12px 20px",borderRadius:"6px",fontWeight:800,fontSize:"0.88rem",textDecoration:"none",color:"#6fd3bd",border:"1px solid rgba(111,211,189,0.6)"}}>{lang==="fr"?"Voir l'offre schéma directeur →":"See the IT master plan offer →"}</a>
        </div>
      </section>

            {/* IA & INNOVATION */}
      <section id="ai" style={{background:"#101C2B",borderTop:"1px solid rgba(111,211,189,0.06)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto 3rem"}}>
          <div className="section-label" style={{display:"flex",alignItems:"center",color:"#00ffd5"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,marginRight:"0.9rem",borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",letterSpacing:"normal",textTransform:"none",marginBottom:"2px"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> Conseil</div>
              <div>{lang==="fr"?"IA & DATA":"AI & DATA"}</div>
            </div>
          </div>
          <h2 className="section-title">
            {lang==="fr"?"L'IA générative devient":"Generative AI becomes"}<br/>
            <span style={{color:"#00ffd5"}}>{lang==="fr"?"un levier stratégique":"a strategic driver"}</span><br/>
            {lang==="fr"?"de transformation.":"for transformation."}
          </h2>
          <p className="section-sub" style={{maxWidth:"900px"}}>
            {lang==="fr"
              ?"Accompagnement des directions générales et métiers sur les cas d'usage IA, copilots, gouvernance IA, IA générative & LLM, innovation métier et adoption entreprise."
              :"Supporting executive teams on AI use cases, copilots, AI governance, generative AI & LLM, business innovation and enterprise adoption."}
          </p>
          <div style={{display:"flex",flexWrap:"wrap",gap:"10px",marginBottom:"2rem"}}>
            {(lang==="fr"
              ?["Cas d'usage IA","IA générative & LLM","Copilots IA","Gouvernance IA","Innovation métier","Adoption entreprise","Data intégrée","Automatisation & agents IA"]
              :["AI Use Cases","Generative AI & LLM","AI Copilots","AI Governance","Business Innovation","Enterprise Adoption","Built-in data","Automation & AI agents"]
            ).map((item,i)=>(
              <div key={i} style={{border:"1px solid rgba(0,255,213,0.2)",background:"rgba(0,255,213,0.05)",padding:"8px 14px",borderRadius:"999px",color:"#00ffd5",fontSize:"0.82rem",fontWeight:700}}>{item}</div>
            ))}
          </div>

          {/* Outils IA avec logos */}
          <div style={{marginBottom:"2rem"}}>
            <div style={{fontSize:"0.7rem",fontWeight:700,color:"rgba(255,255,255,0.35)",textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:"0.8rem"}}>{lang==="fr"?"Outils & Plateformes IA":"AI Tools & Platforms"}</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:"0.6rem"}}>
              {[
                {name:"ChatGPT",logo:"https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",color:"rgba(16,163,127,0.15)",border:"rgba(16,163,127,0.3)",text:"#10a37f"},
                {name:"Claude",logo:"https://www.anthropic.com/favicon.ico",color:"rgba(204,120,92,0.15)",border:"rgba(204,120,92,0.3)",text:"#cc785c"},
                {name:"Copilot",logo:"https://www.microsoft.com/favicon.ico",color:"rgba(0,120,212,0.15)",border:"rgba(0,120,212,0.3)",text:"#0078d4"},
                {name:"Gemini",logo:"https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg",color:"rgba(66,133,244,0.15)",border:"rgba(66,133,244,0.3)",text:"#4285f4"},
                {name:"n8n",logo:"https://n8n.io/favicon.ico",color:"rgba(234,76,137,0.15)",border:"rgba(234,76,137,0.3)",text:"#ea4c89"},
                {name:"Make.com",logo:"https://www.make.com/favicon.ico",color:"rgba(102,88,255,0.15)",border:"rgba(102,88,255,0.3)",text:"#6658ff"},
                {name:"Zapier",logo:"https://zapier.com/favicon.ico",color:"rgba(255,79,0,0.15)",border:"rgba(255,79,0,0.3)",text:"#ff4f00"},
                {name:"NotebookLM",logo:"https://notebooklm.google/favicon.ico",color:"rgba(66,133,244,0.15)",border:"rgba(66,133,244,0.3)",text:"#4285f4"},
              ].map((tool,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:"7px",padding:"7px 14px",borderRadius:"999px",background:tool.color,border:`1px solid ${tool.border}`}}>
                  <img src={tool.logo} alt={tool.name} style={{width:"16px",height:"16px",borderRadius:"3px",objectFit:"contain"}} onError={(e)=>{(e.target as HTMLImageElement).style.display="none"}}/>
                  <span style={{fontSize:"0.78rem",fontWeight:700,color:tool.text}}>{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="ia-cards-grid reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"1px",background:"rgba(0,255,213,0.06)"}}>
          {(lang==="fr"?[
            {t:"Data First",i:"graph",d:"Gouvernance & qualité de la donnée avant tout. Architecture data, Data Platform, BI & Analytics au service de la performance."},
            {t:"IA & LLM",i:"ia",d:"Déploiement IA générative, LLM, copilots métier. Cas d'usage concrets, mesurés, +15 à 20 % de productivité documentés."},
            {t:"Automatisation",i:"relais",d:"Agents IA, n8n, Make, workflows intelligents. Automatisation des processus métier répétitifs pour libérer la valeur humaine."},
            {t:"Gouvernance IA",i:"balance",d:"Cadre éthique, gestion des risques IA, conformité réglementaire et adoption responsable dans l'entreprise."}
          ]:[
            {t:"Data First",i:"graph",d:"Data governance & quality above all. Data architecture, Data Platform, BI & Analytics for business performance."},
            {t:"AI & LLM",i:"ia",d:"Generative AI deployment, LLM, business copilots. Concrete, measured use cases — +15 to 20% productivity documented."},
            {t:"Automation",i:"relais",d:"AI agents, n8n, Make, intelligent workflows. Automating repetitive business processes to unlock human value."},
            {t:"AI Governance",i:"balance",d:"Ethical framework, AI risk management, regulatory compliance and responsible enterprise adoption."}
          ]).map((c,i)=>(
            <div key={i} style={{background:"#18283A",padding:"2rem 1.5rem"}}>
              <div style={{marginBottom:"0.8rem"}}><Icon name={c.i} size={24} color="#00ffd5"/></div>
              <h3 style={{fontSize:"1rem",fontWeight:900,color:"#00ffd5",marginBottom:"0.6rem"}}>{c.t}</h3>
              <p style={{fontSize:"0.82rem",color:"rgba(255,255,255,0.55)",lineHeight:1.7}}>{c.d}</p>
            </div>
          ))}
        </div>

        {/* Marches IA */}
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto 3rem"}}>
          <h3 style={{fontSize:"clamp(1.5rem,3.2vw,2.2rem)",fontWeight:900,letterSpacing:"-0.03em",margin:"0 0 0.5rem",color:"#fff"}}>{lang==="fr"?"Face à l'IA, ":"Facing AI, "}<span style={{color:"#00ffd5"}}>{lang==="fr"?"sur quelle marche êtes-vous ?":"which step are you on?"}</span></h3>
          <p style={{color:"rgba(255,255,255,0.6)",lineHeight:1.7,margin:"0 0 1.6rem",maxWidth:"860px"}}>{lang==="fr"?"L'outil seul plafonne autour de 5 % de productivité ; en repensant le travail, les entreprises les plus avancées atteignent jusqu'à 25 % (Bain & Company, 2026). Une seule question : cliquez sur la marche qui ressemble le plus à votre entreprise aujourd'hui.":"Tools alone plateau at around 5% productivity; by redesigning work, the most advanced companies reach up to 25% (Bain & Company, 2026). One question: click the step that looks most like your company today."}</p>
          {(()=>{const M=lang==="fr"?[
              ["Ignorer","« Personne n'utilise l'IA ici, ce n'est pas un risque pour nous. »","","Vos équipes utilisent très probablement déjà l'IA sans que vous le sachiez, et vos données en sortent peut-être sans aucune règle.","Voir","Recenser les usages réels, shadow AI compris. En quelques semaines, vous savez où vous en êtes."],
              ["Freiner","Bloquer ChatGPT, ou remettre l'AI Act à plus tard.","","Un réflexe fréquent et compréhensible. Mais l'IA passe alors sur les téléphones personnels, et les premières obligations de l'AI Act s'appliquent depuis février 2025.","Voir","Faire un état des lieux : usages, données, obligations qui vous concernent déjà."],
              ["Dériver","Des outils IA déployés partout, mais rien n'est piloté : la valeur reste invisible.","","L'IA est bien déployée, mais chacun avance de son côté : des outils et des abonnements qui s'accumulent, des risques que personne ne mesure et des gains que personne ne voit.","Voir","Recenser outils et usages, mesurer ce qu'ils rapportent et ce qu'ils exposent."],
              ["La bascule","L'IA est là, on la pilote.","","Vous avez décidé de piloter l'IA. Le plus difficile reste de passer de l'intention aux actes.","Voir","Partir des usages réels pour bâtir une feuille de route réaliste."],
              ["Voir","Recenser tous les usages, shadow AI compris.","Diagnostic IA","Vous connaissez vos usages. Sans règles, chacun continue pourtant à sa façon.","Encadrer","Un comité IA, une politique d'usage, vos cas d'usage classés selon l'AI Act."],
              ["Encadrer","Un comité IA qui tranche, des règles conformes à l'AI Act.","Gouvernance, AI Act","Vos règles existent. Il faut maintenant les appliquer aux données, aux outils et aux agents.","Protéger","Sécuriser les données sensibles, les agents IA et les accès."],
              ["Protéger","Données sensibles, agents IA, accès.","Cybersécurité","Votre cadre est solide et sécurisé. La valeur, elle, reste à démontrer.","Produire","Mettre en production 2 ou 3 cas d'usage, mesurer les gains et faire adopter les outils."],
              ["Produire","Cas d'usage en production, gains mesurés, équipes qui adoptent.","Production & changement","Vous êtes parmi les entreprises les plus avancées. L'enjeu est de garder le rythme et la maîtrise.","Tenir dans la durée","Un regard extérieur régulier : gains mesurés, conformité, nouveaux usages."]
            ]:[
              ["Ignore","“Nobody uses AI here, it's not a risk for us.”","","Your teams are very likely already using AI without your knowing, and your data may be leaving with no rules.","Assess","Map real usage, shadow AI included. Within a few weeks, you know where you stand."],
              ["Hold back","Block ChatGPT, or put the AI Act off until later.","","A common and understandable reflex. But AI then moves to personal phones, and the first AI Act obligations have applied since February 2025.","Assess","A quick assessment: usage, data, and the obligations that already apply to you."],
              ["Drift","AI tools deployed everywhere, but nothing is steered: the value stays invisible.","","AI is deployed, but everyone goes their own way: tools and subscriptions pile up, risks nobody measures and gains nobody sees.","Assess","Map tools and usage, measure what they deliver and what they expose."],
              ["The shift","AI is here, we steer it.","","You have decided to steer AI. The hardest part is turning intent into action.","Assess","Start from real usage to build a realistic roadmap."],
              ["Assess","Map every use, shadow AI included.","AI assessment","You know your usage. Without rules, everyone still does it their own way.","Govern","An AI committee, a usage policy, your use cases classified under the AI Act."],
              ["Govern","An AI committee that decides, rules compliant with the AI Act.","Governance, AI Act","Your rules exist. Now they must apply to data, tools and agents.","Protect","Secure sensitive data, AI agents and access."],
              ["Protect","Sensitive data, AI agents, access.","Cybersecurity","Your framework is solid and secure. The value still has to be proven.","Deliver","Put 2 or 3 use cases into production, measure gains and drive adoption."],
              ["Deliver","Use cases in production, measured gains, teams adopting.","Go-live & change","You are among the most advanced companies. The challenge is to keep the pace and stay in control.","Stay ahead","Regular outside perspective: measured gains, compliance, new uses."]
            ];
          const H=[0,16,30,42,42,150,160,166];
          const r=marche===null?null:M[marche];
          return (<>
          <div className="marches-z" role="radiogroup" aria-label={lang==="fr"?"Votre marche face à l'IA":"Your AI step"}>
            {[
              {k:"subir",t:lang==="fr"?"SUBIR":"REACT",c:lang==="fr"?"L'IA s'installe sans vous":"AI moves in without you",ix:[0,1,2]},
              {k:"decider",t:lang==="fr"?"DÉCIDER":"DECIDE",c:lang==="fr"?"Vous reprenez la main":"You take back control",ix:[3,4]},
              {k:"piloter",t:lang==="fr"?"PILOTER":"LEAD",c:lang==="fr"?"Des gains mesurés, des risques maîtrisés":"Measured gains, risks under control",ix:[5,6,7]},
            ].map((z)=>(
              <div key={z.k} className={"zone zone-"+z.k} style={{["--n" as string]:z.ix.length} as React.CSSProperties}>
                <div className="zone-t">{z.t}</div>
                <div className="zone-row">
                  {z.ix.map((i)=>{const [t,d,o]=M[i];return(
                    <button type="button" role="radio" aria-checked={marche===i} key={t} onClick={()=>{setMarche(i);if(window.innerWidth<769)setTimeout(()=>document.querySelector(".marche-res")?.scrollIntoView({behavior:"smooth",block:"start"}),50);}} className={"marche"+(i===3?" marche-pivot":"")+(marche===i?" marche-sel":"")} style={{["--i" as string]:i,["--h" as string]:H[i]} as React.CSSProperties}>
                      {marche===i && <span className="marche-tag">{lang==="fr"?"VOUS ÊTES ICI":"YOU ARE HERE"}</span>}
                      <div className="marche-t">{t}</div>
                      <div className="marche-d">{d}</div>
                      {o && <div className="marche-o">{o}</div>}
                      {i===3 && <span className="marche-cta">{lang==="fr"?"Passer la bascule →":"Make the shift →"}</span>}
                    </button>
                  );})}
                </div>
                <div className="zone-c">{z.c}</div>
              </div>
            ))}
          </div>
          {r && (
            <div className="marche-res" aria-live="polite">
              <div>
                <div style={{fontSize:"1.3rem",fontWeight:900,marginBottom:"0.6rem",color:"#fff"}}>{lang==="fr"?"Vous êtes sur la marche ":"You are on the step "}<span style={{color:`hsl(${H[marche!]},85%,68%)`}}>{lang==="fr"?"« "+r[0]+" »":"“"+r[0]+"”"}</span></div>
                <p style={{color:"rgba(255,255,255,0.72)",lineHeight:1.65,margin:0}}>{r[3]}</p>
                <div style={{color:"#6fd3bd",fontWeight:800,fontSize:"0.8rem",letterSpacing:"0.1em",margin:"1rem 0 0.4rem",textTransform:"uppercase"}}>{lang==="fr"?"Votre prochaine marche : ":"Your next step: "}{r[4]}</div>
                <p style={{color:"rgba(255,255,255,0.72)",lineHeight:1.65,margin:0}}>{r[5]}</p>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:"10px",justifyContent:"center"}}>
                {marche===3 && <a href="https://calendly.com/woilide_nagmar" target="_blank" rel="noopener noreferrer" style={{background:"#c9a24a",color:"#101C2B",fontWeight:800,padding:"14px",borderRadius:"6px",textAlign:"center",textDecoration:"none",fontSize:"1rem"}}>{lang==="fr"?"Passer la bascule : 30 minutes pour en parler →":"Make the shift: a 30-minute call →"}</a>}
                <button type="button" onClick={()=>goTo("contact")} style={{background:"#6fd3bd",color:"#000",fontWeight:800,padding:"14px",borderRadius:"6px",border:"none",cursor:"pointer",fontSize:"1rem"}}>{lang==="fr"?"Demander un diagnostic IA →":"Request an AI assessment →"}</button>
                <a href="/diagnostic" style={{border:"1px solid #6fd3bd",color:"#6fd3bd",fontWeight:800,padding:"13px",borderRadius:"6px",textAlign:"center",textDecoration:"none"}}>{lang==="fr"?"Faire le diagnostic complet (5 min)":"Take the full assessment (5 min)"}</a>
                <div style={{color:"rgba(255,255,255,0.4)",fontSize:"0.75rem"}}>{lang==="fr"?"Aucune donnée enregistrée : votre réponse reste sur votre écran.":"Nothing is stored: your answer stays on your screen."}</div>
              </div>
            </div>
          )}
          </>);})()}
          <div className="marches-chaine" style={{display:"flex",flexWrap:"wrap",gap:"10px",marginTop:"1.4rem"}}>
            {(lang==="fr"?[["Semaines 1 à 4","voir vos usages"],["Jusqu'à 90 jours","encadrer et protéger"],["Ensuite","produire et mesurer les gains"],["À chaque étape","des preuves pour NIS2, l'AI Act et l'assureur"]]:[["Weeks 1 to 4","see your usage"],["Within 90 days","govern and protect"],["Then","deliver and measure the gains"],["At every step","evidence for NIS2, the AI Act and your insurer"]]).map(([w,t])=>(
              <div key={w} style={{border:"1px solid rgba(111,211,189,0.5)",borderRadius:"999px",padding:"8px 16px",fontSize:"0.85rem",color:"rgba(255,255,255,0.8)"}}><strong style={{color:"#6fd3bd"}}>{w}</strong> · {t}</div>
            ))}
          </div>
          <div style={{display:"flex",justifyContent:"flex-end",marginTop:"0.8rem"}}>
            <div style={{color:"rgba(255,255,255,0.3)",fontSize:"0.72rem"}}>{lang==="fr"?"Inspiré du « Responsibility Process » de Christopher Avery.":"Inspired by Christopher Avery's Responsibility Process."}</div>
          </div>
        </div>

        {/* Diagnostic IA + Stratégie IA */}
        <div className="two-col-grid reveal" style={{maxWidth:"1280px",width:"100%",margin:"2rem auto 0",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2rem"}}>

          {/* Diagnostic IA */}
          <div style={{background:"rgba(24,40,58,0.8)",border:"1px solid rgba(111,211,189,0.2)",borderRadius:"16px",padding:"2rem",borderTop:"3px solid #6fd3bd"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem"}}>
              <Icon name="loupe" size={26}/>
              <div>
                <div style={{fontSize:"1.1rem",fontWeight:900,color:"#fff"}}>{lang==="fr"?"Diagnostic IA":"AI Diagnostic"}</div>
                <div style={{fontSize:"0.65rem",fontWeight:700,color:"#6fd3bd",textTransform:"uppercase",letterSpacing:"0.08em"}}>{lang==="fr"?"Où sont vos gains IA ?":"Where are your AI gains?"}</div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:"0.8rem"}}>
              {(lang==="fr"?[
                {t:"Évaluation de la maturité IA",d:"Audit des capacités data, SI et humaines. Positionnement sur l'échelle de maturité IA (0 → 5)."},
                {t:"Identification des quick wins",d:"Cartographie des processus à fort potentiel IA. ROI rapide vs projets structurants."},
                {t:"Qualité & disponibilité des données",d:"Cartographie data, niveau de qualité, gouvernance et prérequis techniques pour l'IA."},
                {t:"Dépendances & exposition cyber",d:"Quels outils, agents et automatisations, sur quels modèles et dans quel pays. Clés d'API, droits des agents, shadow AI : ce qui s'arrête si un fournisseur coupe l'accès, et ce qui peut fuir."},
              ]:[
                {t:"AI maturity assessment",d:"Audit of data, IT and human capabilities. Positioning on the AI maturity scale (0 → 5)."},
                {t:"Quick win identification",d:"Mapping processes with high AI potential. Fast ROI vs structural projects."},
                {t:"Data quality & availability",d:"Data mapping, quality level, governance and technical prerequisites for AI."},
                {t:"Dependencies & cyber exposure",d:"Which tools, agents and automations, on which models and in which country. API keys, agent rights, shadow AI: what stops if a provider cuts access, and what can leak."},
              ]).map((item,i)=>(
                <div key={i} style={{display:"flex",gap:"0.8rem",alignItems:"flex-start",padding:"1rem",background:"rgba(111,211,189,0.04)",border:"1px solid rgba(111,211,189,0.1)",borderRadius:"8px"}}>
                  <span style={{color:"#6fd3bd",fontWeight:900,flexShrink:0}}>→</span>
                  <div>
                    <div style={{fontSize:"0.82rem",fontWeight:700,color:"#fff",marginBottom:"0.2rem"}}>{item.t}</div>
                    <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.45)",lineHeight:1.65}}>{item.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stratégie IA */}
          <div style={{background:"rgba(24,40,58,0.8)",border:"1px solid rgba(0,255,213,0.2)",borderRadius:"16px",padding:"2rem",borderTop:"3px solid #00ffd5"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem"}}>
              <Icon name="carte" size={26}/>
              <div>
                <div style={{fontSize:"1.1rem",fontWeight:900,color:"#fff"}}>{lang==="fr"?"Stratégie IA":"AI Strategy"}</div>
                <div style={{fontSize:"0.65rem",fontWeight:700,color:"#00ffd5",textTransform:"uppercase",letterSpacing:"0.08em"}}>{lang==="fr"?"Feuille de route à 12 mois, trajectoire à 3 ans":"12-month roadmap, 3-year trajectory"}</div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:"0.8rem"}}>
              {(lang==="fr"?[
                {t:"Vision IA & ROI mesuré",d:"Définir la vision IA alignée sur la stratégie business. Objectifs de gains documentés et mesurables."},
                {t:"Feuille de route IA",d:"Plan de déploiement priorisé, jalons, ressources, budget et KPIs de suivi."},
                {t:"Gouvernance IA & adoption",d:"Cadre éthique, gestion des risques IA, conformité réglementaire et conduite du changement."},
                {t:"Continuité & compétences IA",d:"Modèle de secours pour chaque usage critique, comptes au nom de l'entreprise, binôme sur chaque automatisation : le savoir ne repose plus sur une seule personne. Preuves pour NIS2, l'AI Act et l'assureur."},
              ]:[
                {t:"AI vision & measured ROI",d:"Define AI vision aligned with business strategy. Documented and measurable gain objectives."},
                {t:"AI roadmap",d:"Prioritized deployment plan, milestones, resources, budget and tracking KPIs."},
                {t:"AI governance & adoption",d:"Ethical framework, AI risk management, regulatory compliance and change management."},
                {t:"AI continuity & skills",d:"A fallback model for every critical use, company-owned accounts, a backup person for every automation: knowledge no longer rests on one person. Evidence for NIS2, the AI Act and your insurer."},
              ]).map((item,i)=>(
                <div key={i} style={{display:"flex",gap:"0.8rem",alignItems:"flex-start",padding:"1rem",background:"rgba(0,255,213,0.04)",border:"1px solid rgba(0,255,213,0.1)",borderRadius:"8px"}}>
                  <span style={{color:"#00ffd5",fontWeight:900,flexShrink:0}}>→</span>
                  <div>
                    <div style={{fontSize:"0.82rem",fontWeight:700,color:"#fff",marginBottom:"0.2rem"}}>{item.t}</div>
                    <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.45)",lineHeight:1.65}}>{item.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* KPIs IA */}
        <div className="reveal kpi-row" style={{maxWidth:"1280px",width:"100%",margin:"1.5rem auto 0",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:0,background:"rgba(0,255,213,0.04)",border:"1px solid rgba(0,255,213,0.1)",borderRadius:"12px",overflow:"hidden"}}>
          {(lang==="fr"?[
            {v:"1-3 mois",l:"Diagnostic & audit"},
            {v:"12 mois",l:"Feuille de route"},
            {v:"CODIR/DG",l:"Niveau pilotage"},
            {v:"+15-20 %",l:"Productivité documentée"},
          ]:[
            {v:"1-3 months",l:"Assessment & audit"},
            {v:"12 months",l:"AI roadmap"},
            {v:"Board",l:"Gov. level"},
            {v:"+15-20%",l:"Documented productivity"},
          ]).map((s,i,arr)=>(
            <div key={i} style={{padding:"1rem",textAlign:"center",borderRight:i<arr.length-1?"1px solid rgba(0,255,213,0.1)":"none"}}>
              <div style={{fontSize:"clamp(1rem,2.5vw,1.6rem)",fontWeight:900,color:"#00ffd5",lineHeight:1}}>{s.v}</div>
              <div style={{fontSize:"clamp(0.5rem,1.2vw,0.62rem)",color:"rgba(255,255,255,0.3)",textTransform:"uppercase",letterSpacing:"0.04em",marginTop:"0.3rem"}}>{s.l}</div>
            </div>
          ))}
        </div>


        {/* FAQ IA */}
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"2.4rem auto 0"}}>
          <h3 style={{fontSize:"1.3rem",fontWeight:900,color:"#fff",margin:"0 0 1rem"}}>{lang==="fr"?"L'IA en entreprise : questions fréquentes":"AI in business: frequently asked questions"}</h3>
          {(lang==="fr"?[
              ["Comment répondre au shadow AI sans tout interdire ?","Interdire ne fait pas disparaître les usages : cela les rend invisibles. La bonne réponse est un cadre officiel plus simple que le contournement : des outils autorisés, une politique d'usage d'une page, un registre des usages, et une DSI qui répond aux demandes en jours plutôt qu'en semaines."],
              ["Pourquoi tant de projets pilotes d'IA ne passent-ils pas en production ?","Un pilote prouve qu'une chose est possible, pas qu'elle est utile, sûre et rentable. Il manque souvent un responsable métier, une mesure de départ, des données prêtes et un budget d'exploitation. Nous cadrons ces quatre points dès le pilote."],
              ["Comment mesurer la valeur de l'IA générative ?","Le nombre d'utilisateurs ou de requêtes ne dit rien de la valeur. Il faut mesurer avant et après, sur deux ou trois indicateurs : le temps, la qualité, puis le résultat. Et décider à l'avance à quoi servira le temps gagné, sinon il ne se voit nulle part."],
              ["Un cas d'usage d'IA, c'est un projet ou un produit ?","Un produit. Un projet se termine à la mise en production, et c'est justement là que commencent les vraies questions : qualité des réponses, coût par usage, évolutions, changement de modèle, décision d'arrêt. Chaque cas d'usage mérite un responsable, des objectifs et une revue régulière."],
              ["Faut-il centraliser les compétences en IA à la DSI ?","Ni tout centraliser, ni tout laisser aux métiers. Des référents dans les équipes repèrent les usages là où ils naissent ; une équipe centrale les sécurise et les industrialise. L'enjeu est d'organiser le passage de l'un à l'autre."],
              ["Qui répond des agents d'IA qui ont accès à votre SI ?","Un agent d'IA agit avec des droits : il lit, écrit, envoie, parfois paie. Il se gère donc comme un compte à privilèges : une identité propre, des droits limités au strict nécessaire, une validation humaine pour toute action irréversible et un journal de ses actions. Avec un responsable nommé, côté métier comme côté DSI."],
              ["Quand faut-il arrêter un cas d'usage d'IA ?","Avant même de le lancer, il faut écrire ce qui justifierait de l'arrêter : une qualité insuffisante, un coût par usage trop élevé, une adoption trop faible. Deux moments comptent : avant de passer un pilote en production, puis lors des revues régulières une fois en production. Arrêter ce qui ne crée pas de valeur libère du budget pour ce qui en crée."]
            ]:[
              ["How do you respond to shadow AI without banning everything?","Bans do not make usage disappear: they make it invisible. The right answer is an official framework that is simpler than working around it: approved tools, a one-page usage policy, a register of uses, and an IT department that answers requests in days rather than weeks."],
              ["Why do so many AI pilots never reach production?","A pilot proves that something is possible, not that it is useful, safe and profitable. What is often missing is a business owner, a baseline measurement, ready data and a run budget. We frame these four points from the pilot onward."],
              ["How do you measure the value of generative AI?","The number of users or prompts says nothing about value. Measure before and after, on two or three indicators: time, quality, then business results. And decide in advance what the time saved will be used for, otherwise it shows up nowhere."],
              ["Is an AI use case a project or a product?","A product. A project ends at go-live, and that is exactly when the real questions begin: answer quality, cost per use, changes, model switches, the decision to stop. Every use case deserves an owner, objectives and a regular review."],
              ["Should AI skills be centralised in the IT department?","Neither fully centralised nor left entirely to the business. Champions in the teams spot uses where they emerge; a central team secures and industrialises them. The challenge is to organise the path from one to the other."],
              ["Who is accountable for the AI agents that access your systems?","An AI agent acts with permissions: it reads, writes, sends, sometimes pays. It must be managed like a privileged account: its own identity, rights limited to what is strictly needed, human approval for any irreversible action and a log of its actions. With a named owner, on both the business and the IT side."],
              ["When should an AI use case be stopped?","Before launching it, write down what would justify stopping it: insufficient quality, a cost per use that is too high, adoption that is too low. Two moments matter: before moving a pilot into production, then at regular reviews once in production. Stopping what creates no value frees budget for what does."]
            ]).map(([q,a])=>(
            <details key={q} className="faq-item">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

            {/* CYBERSÉCURITÉ */}
      <section id="cyber" style={{background:"#0A131D",borderTop:"1px solid rgba(255,80,80,0.08)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto 3rem"}}>
          <div className="section-label" style={{display:"flex",alignItems:"center",color:"#ff6b6b"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,marginRight:"0.9rem",borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",letterSpacing:"normal",textTransform:"none",marginBottom:"2px"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> Conseil</div>
              <div>{lang==="fr"?"CYBERSÉCURITÉ & GOUVERNANCE":"CYBERSECURITY & GOVERNANCE"}</div>
            </div>
          </div>
          <h2 className="section-title">{lang==="fr"?"Cybersécurité & conformité":"Cybersecurity & compliance"}<br/><span style={{color:"#ff6b6b"}}>{lang==="fr"?"ne sont plus des options.":"are no longer optional."}</span></h2>
          <p className="section-sub">{lang==="fr"?"NIS2, DORA, RGPD, ISO 27001, AI Act : chaque transformation SI, et chaque usage de l'IA, doit intégrer la résilience, la gouvernance et la preuve dès le premier jour.":"NIS2, DORA, GDPR, ISO 27001, AI Act: every IT transformation, and every use of AI, must build in resilience, governance and evidence from day one."}</p>
        </div>
        <div className="cyber-grid reveal" style={{maxWidth:"1280px",margin:"0 auto"}}>
          {(lang==="fr"?[
            {t:"Audit & PSSI",d:"Audit de sécurité, politique de sécurité SI, cartographie des risques et plan de remédiation priorisé : accès, sauvegardes, PRA."},
            {t:"Conformité NIS2, DORA & RGPD",d:"Exposition réglementaire, mesures de l'ANSSI suivies une à une, registre des traitements, analyses d'impact, accompagnement du DPO."},
            {t:"Sécurité de l'IA & des agents",d:"Cartographie des usages de l'IA et du shadow AI, droits des agents, données sensibles dans les prompts, cadrage AI Act et ISO/IEC 42001."},
            {t:"Résilience PCA/PRA",d:"Plan de Continuité et Reprise d'Activité. Tests, documentation, exercices de crise."},
            {t:"Gestion de crise cyber",d:"Intervention sur incident, coordination des équipes, notifications NIS2 sous 24 h et 72 h, retour à la normale."},
            {t:"Preuves pour l'assureur & l'auditeur",d:"Contrôles documentés et preuves datées, prêts pour un questionnaire d'assureur, un audit ou un client. Nous accompagnons la mise en conformité, nous ne certifions pas."}
          ]:[
            {t:"Audit & Security Policy",d:"Security audit, information security policy, risk mapping and prioritised remediation plan: access, backups, disaster recovery."},
            {t:"NIS2, DORA & GDPR Compliance",d:"Regulatory exposure, ANSSI measures tracked one by one, processing register, impact assessments, DPO support."},
            {t:"AI & Agent Security",d:"Mapping of AI usage and shadow AI, agent permissions, sensitive data in prompts, AI Act and ISO/IEC 42001 framing."},
            {t:"BCP/DRP Resilience",d:"Business Continuity and Disaster Recovery Plan. Tests, documentation, crisis exercises."},
            {t:"Cyber Crisis Management",d:"Incident response, team coordination, NIS2 notifications within 24h and 72h, return to normal operations."},
            {t:"Evidence for insurers & auditors",d:"Documented controls and dated evidence, ready for an insurer questionnaire, an audit or a client. We support compliance; we do not certify."}
          ]).map((c,i)=>(
            <div key={i} className="cyber-card">
              <div style={{marginBottom:"12px"}}><Icon name="bouclier" size={22} color="#ff7070"/></div>
              <h4>{c.t}</h4>
              <p>{c.d}</p>
            </div>
          ))}
        </div>
              <div className="two-col-grid reveal" style={{maxWidth:"1280px",width:"100%",margin:"2rem auto 0",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2rem"}}>
          <div style={{background:"rgba(24,40,58,0.8)",border:"1px solid #ff6b6b33",borderRadius:"16px",padding:"2rem",borderTop:"3px solid #ff6b6b"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem"}}>
              <Icon name="loupe" size={26}/>
              <div>
                <div style={{fontSize:"1.1rem",fontWeight:900,color:"#fff"}}>{lang==="fr"?"Diagnostic cyber & conformité":"Cyber & compliance assessment"}</div>
                <div style={{fontSize:"0.65rem",fontWeight:700,color:"#ff6b6b",textTransform:"uppercase",letterSpacing:"0.08em"}}>{lang==="fr"?"Où en êtes-vous face à NIS2, DORA et l'AI Act":"Where you stand on NIS2 and beyond"}</div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:"0.8rem"}}>
              {(lang==="fr"?[{t:"Exposition réglementaire",d:"Êtes-vous concerné par NIS2 (entité essentielle ou importante), DORA, le RGPD et l'AI Act ? Obligations et calendrier."},{t:"Niveau de maturité cyber",d:"Écart avec les mesures de l'ANSSI et l'ISO 27001 : gouvernance, accès, sauvegardes, PRA, fournisseurs. Positionnement de 0 à 5."},{t:"Risques majeurs et IA",d:"Les cinq risques prioritaires pour l'activité, dont les usages de l'IA et le shadow AI."},{t:"Fournisseurs et shadow IT",d:"Éditeurs SaaS, infogérants, prestataires, mais aussi les outils et les IA adoptés sans la DSI : qui accède à vos données, ce que prévoient les contrats, et ce qui s'arrête si l'un d'eux est attaqué."}]:[{t:"Regulatory exposure",d:"Are you in scope of NIS2 (essential or important entity), DORA, GDPR and the AI Act? Obligations and timeline."},{t:"Cyber maturity level",d:"Gap with ANSSI measures and ISO 27001: governance, access, backups, disaster recovery, suppliers. Scored from 0 to 5."},{t:"Major risks and AI",d:"The five priority risks for the business, including AI usage and shadow AI."},{t:"Suppliers and shadow IT",d:"SaaS vendors, managed service providers, contractors, and the tools and AI adopted without IT: who accesses your data, what the contracts say, and what stops if one of them is attacked."}]).map((item,i)=>(
                <div key={i} style={{display:"flex",gap:"0.8rem",alignItems:"flex-start",padding:"1rem",background:"#ff6b6b0a",border:"1px solid #ff6b6b1a",borderRadius:"8px"}}>
                  <span style={{color:"#ff6b6b",fontWeight:900,flexShrink:0}}>→</span>
                  <div>
                    <div style={{fontSize:"0.82rem",fontWeight:700,color:"#fff",marginBottom:"0.2rem"}}>{item.t}</div>
                    <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.45)",lineHeight:1.65}}>{item.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{background:"rgba(24,40,58,0.8)",border:"1px solid #ff9f6b33",borderRadius:"16px",padding:"2rem",borderTop:"3px solid #ff9f6b"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem"}}>
              <Icon name="bouclier" size={26} color="#ff7070"/>
              <div>
                <div style={{fontSize:"1.1rem",fontWeight:900,color:"#fff"}}>{lang==="fr"?"Plan de mise en conformité":"Compliance roadmap"}</div>
                <div style={{fontSize:"0.65rem",fontWeight:700,color:"#ff9f6b",textTransform:"uppercase",letterSpacing:"0.08em"}}>{lang==="fr"?"Comment combler l\'écart en 6 à 18 mois":"How to close the gap in 6 to 18 months"}</div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:"0.8rem"}}>
              {(lang==="fr"?[{t:"Plan de remédiation priorisé",d:"Quick wins à 90 jours et chantiers structurants, chiffrés et séquencés."},{t:"Gouvernance et preuves",d:"Rôles, comité, politique de sécurité et preuves datées, prêtes pour l'assureur, l'auditeur ou un client."},{t:"Résilience et gestion de crise",d:"PCA/PRA testés, procédure de notification NIS2 sous 24 h et 72 h, exercice de crise."},{t:"Sensibilisation et facteur humain",d:"Faux changement de RIB, hameçonnage, faux support : former les équipes et la direction, avec des exercices en situation réelle."}]:[{t:"Prioritised remediation plan",d:"90-day quick wins and structural workstreams, costed and sequenced."},{t:"Governance and evidence",d:"Roles, committee, security policy and dated evidence, ready for insurers, auditors or clients."},{t:"Resilience and crisis management",d:"Tested BCP/DRP, NIS2 notification procedure within 24h and 72h, crisis exercise."},{t:"Awareness and the human factor",d:"Fake bank-detail changes, phishing, fake support calls: train teams and management with real-life exercises."}]).map((item,i)=>(
                <div key={i} style={{display:"flex",gap:"0.8rem",alignItems:"flex-start",padding:"1rem",background:"#ff9f6b0a",border:"1px solid #ff9f6b1a",borderRadius:"8px"}}>
                  <span style={{color:"#ff9f6b",fontWeight:900,flexShrink:0}}>→</span>
                  <div>
                    <div style={{fontSize:"0.82rem",fontWeight:700,color:"#fff",marginBottom:"0.2rem"}}>{item.t}</div>
                    <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.45)",lineHeight:1.65}}>{item.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="reveal kpi-row" style={{maxWidth:"1280px",width:"100%",margin:"1.5rem auto 0",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:0,background:"rgba(255,107,107,0.04)",border:"1px solid rgba(255,107,107,0.12)",borderRadius:"12px",overflow:"hidden"}}>
          {(lang==="fr"?[{v:"1-3 mois",l:"Diagnostic & audit"},{v:"NIS2 · DORA",l:"RGPD · AI Act"},{v:"6-18 mois",l:"Plan de conformité"},{v:"CODIR/DG",l:"Restitution"}]:[{v:"1-3 months",l:"Assessment & audit"},{v:"NIS2 · DORA",l:"GDPR · AI Act"},{v:"6-18m",l:"Compliance roadmap"},{v:"Board",l:"Debrief"}]).map((s,i,arr)=>(
            <div key={i} style={{padding:"1rem",textAlign:"center",borderRight:i<arr.length-1?"1px solid rgba(255,107,107,0.12)":"none"}}>
              <div style={{fontSize:"clamp(1rem,2.5vw,1.6rem)",fontWeight:900,color:"#ff6b6b",lineHeight:1}}>{s.v}</div>
              <div style={{fontSize:"clamp(0.5rem,1.2vw,0.62rem)",color:"rgba(255,255,255,0.3)",textTransform:"uppercase",letterSpacing:"0.04em",marginTop:"0.3rem"}}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

            {/* RÉSEAU & PARTENAIRES */}
      <section id="network" style={{background:"#101C2B",borderTop:"1px solid rgba(255,255,255,0.04)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto 2rem"}}>
          <div className="section-label" style={{display:"flex",alignItems:"center"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,marginRight:"0.9rem",borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",letterSpacing:"normal",textTransform:"none",marginBottom:"2px"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> Conseil</div>
              <div>{lang==="fr"?"CABINETS PARTENAIRES & RÉSEAU DE DIRIGEANTS":"PARTNER FIRMS & IT LEADERSHIP NETWORK"}</div>
            </div>
          </div>
          <h2 className="section-title">{lang==="fr"?"Missions directes,":"Direct assignments,"}<br/><span style={{color:"#6fd3bd"}}>{lang==="fr"?"cabinets partenaires &":"partner firms &"}</span><br/>{lang==="fr"?"réseau de dirigeants IT.":"IT leadership network."}</h2>
          <p className="section-sub">{lang==="fr"?"Octopus Line Conseil s'appuie sur un réseau de DSI de transition, directeurs de programme, RSSI, CAIO et experts cloud, et sur des cabinets partenaires, pour intervenir rapidement dans les contextes stratégiques, critiques ou de transformation. Membre des réseaux de DSI CIP-PACA, Club Top 20 et ADIM Monaco, intervenant au CIP-PACA sur l'IA et la transformation digitale. Alumni ESSEC et EPITA.":"Octopus Line Conseil draws on a network of interim CIOs, programme directors, CISOs, CAIOs and cloud experts, alongside partner firms, to act quickly in strategic, critical or transformation contexts. Member of the CIP-PACA, Club Top 20 and ADIM Monaco IT director networks, speaker at CIP-PACA on AI and digital transformation. ESSEC and EPITA alumni."}</p>
        </div>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto",background:"rgba(111,211,189,0.05)",border:"1px solid rgba(111,211,189,0.18)",borderRadius:"20px",padding:"32px"}}>
          <h3 style={{fontSize:"1.4rem",fontWeight:900,marginBottom:"20px"}}>{lang==="fr"?"Nous rejoindre":"Join our network"}</h3>
          <JoinForm lang={lang==="fr"?"fr":"en"} />
        </div>
      </section>

            {/* MÉTHODE */}
      <section id="methode" style={{background:"#13212F",borderTop:"1px solid rgba(255,255,255,0.04)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto 3rem"}}>
          <div className="section-label" style={{display:"flex",alignItems:"center"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,marginRight:"0.9rem",borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",letterSpacing:"normal",textTransform:"none",marginBottom:"2px"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> Conseil</div>
              <div>{lang==="fr"?"MÉTHODE & POSTURE":"METHOD & APPROACH"}</div>
            </div>
          </div>
          <h2 className="section-title">{lang==="fr"?"Notre méthode, votre impact.":"Our method, your impact."}</h2>
          <p className="section-sub">{lang==="fr"?"Une méthode éprouvée, dans des ETI et des groupes de 50 M€ à 1,5 Md€ de chiffre d'affaires. Résultats tangibles dès les premières semaines.":"A proven method, across mid-caps and groups from €50M to €1.5B in revenue. Tangible results from the first weeks."}</p>
        </div>
        <div className="methode-grid reveal" style={{maxWidth:"1280px",margin:"0 auto"}}>
          <div>
            {(lang==="fr"?[
              {w:"Semaine 1",t:"Immersion & Diagnostic flash",b:"100 % sur site. Rencontres IT & métiers, cartographie des dépendances critiques, signaux faibles."},
              {w:"Semaines 2–3",t:"Stabilisation & Quick Wins",b:"Nous rassurons et remobilisons les équipes. Gains rapides visibles dès J+10. Priorisation urgence/importance."},
              {w:"Semaine 4",t:"Roadmap & Reporting COMEX/DG",b:"Plan d'action priorisé Valeur × Effort. Roadmap 6–24 mois livrée au COMEX/DG. Préparation de la succession dès J+1."}
            ]:[
              {w:"Week 1",t:"Immersion & Flash assessment",b:"100% on-site. IT & business meetings, critical dependency mapping, early signals."},
              {w:"Weeks 2–3",t:"Stabilization & Quick Wins",b:"Reassure teams. Rapid gains visible from day 10. Urgency/importance prioritization."},
              {w:"Week 4",t:"Roadmap & Board Reporting",b:"Value × Effort action plan. 6–24 month roadmap delivered to the Board."}
            ]).map((s,i,arr)=>(
              <div key={i} className="step-item">
                <div className="step-marker"><div className="step-dot"></div>{i<arr.length-1&&<div className="step-line"></div>}</div>
                <div>
                  <div style={{fontSize:"0.65rem",fontWeight:700,color:"#6fd3bd",textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:"0.3rem"}}>{s.w}</div>
                  <div style={{fontSize:"0.95rem",fontWeight:700,color:"#fff",marginBottom:"0.3rem"}}>{s.t}</div>
                  <div style={{fontSize:"0.8rem",color:"rgba(255,255,255,0.5)",lineHeight:1.7}}>{s.b}</div>
                </div>
              </div>
            ))}
            <a href="/methode" style={{display:"inline-block",marginTop:"1.2rem",color:"#6fd3bd",fontWeight:700,fontSize:"0.9rem",textDecoration:"none"}}>{lang==="fr"?"La méthode détaillée : diagnostic, maturité de la DSI, pilotage →":"Detailed method (in French) →"}</a>
            <div style={{background:"rgba(111,211,189,0.05)",border:"1px solid rgba(111,211,189,0.15)",padding:"1.5rem",borderRadius:"8px",marginTop:"2rem"}}>
              <blockquote style={{fontSize:"0.95rem",fontStyle:"italic",color:"rgba(255,255,255,0.65)",lineHeight:1.8,marginBottom:"0.8rem"}}>
                {lang==="fr"?"« ":"“"}{lang==="fr"?"La DSI ne doit pas être un centre de coûts — c'est un levier de croissance. Notre réseau transforme votre SI en avantage concurrentiel mesurable.":"IT should not be a cost center — it's a growth lever. Our network transforms your IT into measurable competitive advantage."}{lang==="fr"?" »":"”"}
              </blockquote>
              <div style={{fontSize:"0.72rem",color:"#6fd3bd",fontWeight:600}}>— Octopus Line Conseil · {lang==="fr"?"Cabinet de conseil & management de transition IT":"IT Consulting & Interim Management"}</div>
            </div>
          </div>
          <div className="principes-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
            {(lang==="fr"?[
              ["Pragmatiques","Toujours centrés sur l'enjeu business. Pas de technologie pour la technologie."],
              ["Démarrage rapide","Premier rendez-vous sous 48 h, démarrage sous 1 à 2 semaines. Périmètre, objectifs et durée fixés dès la lettre de mission."],
              ["Business Partners","Techniques avec les équipes, stratégiques avec la DG et le COMEX."],
              ["Sans langue de bois","Nous disons ce que nous voyons, avec diplomatie mais en toute franchise."],
              ["Niveau CODIR/COMEX/DG","Interlocuteurs directs du CODIR, du COMEX et de la Direction générale."],
              ["Territoire","Sophia Antipolis · Nice · Monaco · Aix-Marseille · Paris · Suisse · International"]
            ]:[
              ["Pragmatic","Always focused on business impact. No technology for technology's sake."],
              ["Fast start","First meeting within 48h, start within 1 to 2 weeks. Scope, objectives and duration set in the engagement letter."],
              ["Business Partners","Technical with teams, strategic with the Board and COMEX."],
              ["Transparent","We say what we see, with diplomacy but full honesty."],
              ["Board Level","Direct counterparts of the executive committee and the CEO."],
              ["Territory","Sophia Antipolis · Nice · Monaco · Aix-Marseille · Paris · Switzerland · International"]
            ]).map(([h,p],i)=>(
              <div key={i} style={{padding:"1rem",background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:"8px"}}>
                <div style={{fontSize:"0.82rem",fontWeight:700,color:"#fff",marginBottom:"0.3rem"}}>{h}</div>
                <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.45)",lineHeight:1.6}}>{p}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"3.5rem auto 0"}}>
          <div className="section-label" style={{marginBottom:"0.8rem"}}>{lang==="fr"?"CONDUITE DU CHANGEMENT":"CHANGE MANAGEMENT"}</div>
          <h3 style={{fontSize:"clamp(1.6rem,3.5vw,2.4rem)",fontWeight:900,letterSpacing:"-0.03em",margin:"0 0 0.6rem",color:"#fff"}}>{lang==="fr"?"Redonner du sens ":"Restore meaning "}<span style={{color:"#6fd3bd"}}>{lang==="fr"?"avant de déployer.":"before deploying."}</span></h3>
          <p style={{color:"rgba(255,255,255,0.6)",lineHeight:1.7,maxWidth:"820px",margin:"0 0 1.6rem"}}>{lang==="fr"?"Dans une DSI sous tension, le premier chantier n'est pas un outil. C'est clarifier qui décide quoi, avec un RACI partagé, et remettre les équipes en posture de business partner.":"In an IT function under pressure, the first workstream is not a tool. It is clarifying who decides what, with a shared RACI, and putting teams back in a business-partner posture."}</p>
          <div className="bascule-grid">
            <div style={{background:"rgba(255,107,107,0.06)",border:"1px solid rgba(255,107,107,0.28)",borderRadius:"14px",padding:"1.3rem 1.4rem"}}>
              <div style={{fontSize:"0.72rem",fontWeight:800,letterSpacing:"0.12em",color:"#ff8a8a",marginBottom:"0.8rem"}}>{lang==="fr"?"LES ÉTAPES QUE TRAVERSE TOUTE ÉQUIPE FACE AU CHANGEMENT":"THE STAGES EVERY TEAM GOES THROUGH IN CHANGE"}</div>
              {(lang==="fr"?[["Ignorer","Personne ne voit venir le problème."],["Nier","« Ce n'est pas si grave. »"],["Accuser","L'intégrateur, les métiers, l'ancien DSI."],["Se justifier","Les raisons plutôt que les solutions."]]:[["Ignoring","Nobody sees the problem coming."],["Denying","“It's not that bad.”"],["Blaming","The integrator, the business, the former CIO."],["Justifying","Reasons rather than solutions."]]).map(([a,b])=>(
                <div key={a} style={{display:"flex",gap:"12px",padding:"0.5rem 0",borderTop:"1px solid rgba(255,255,255,0.06)"}}><strong style={{color:"#ffb3b3",minWidth:"110px"}}>{a}</strong><span style={{color:"rgba(255,255,255,0.6)",fontSize:"0.88rem"}}>{b}</span></div>
              ))}
            </div>
            <div style={{textAlign:"center",padding:"0.5rem"}}>
              <div className="bascule-arrow" style={{fontSize:"2.4rem",color:"#ffb86b",lineHeight:1}}>→</div>
              <div style={{fontWeight:900,color:"#ffb86b",fontSize:"1.1rem",marginTop:"0.3rem"}}>{lang==="fr"?"Le déclic":"The turning point"}</div>
              <div style={{color:"rgba(255,255,255,0.6)",fontSize:"0.82rem",marginTop:"0.3rem"}}>{lang==="fr"?"Chacun prend sa part de ce qui arrive.":"Everyone owns their share of what happens."}</div>
            </div>
            <div style={{background:"rgba(111,211,189,0.08)",border:"1px solid rgba(111,211,189,0.4)",borderRadius:"14px",padding:"1.3rem 1.4rem"}}>
              <div style={{fontSize:"0.72rem",fontWeight:800,letterSpacing:"0.12em",color:"#6fd3bd",marginBottom:"0.8rem"}}>{lang==="fr"?"CE QUE NOUS INSTALLONS":"WHAT WE BUILD"}</div>
              {(lang==="fr"?[["Assumer","Nommer le problème et s'engager."],["Corriger","Stabiliser vite, avec des gains visibles."],["Apprendre","Comprendre et améliorer durablement."],["Proposer","Des équipes qui portent leurs propres solutions."]]:[["Owning","Naming the problem and committing."],["Fixing","Stabilising fast, with visible gains."],["Learning","Understanding and improving for good."],["Proposing","Teams that drive their own solutions."]]).map(([a,b])=>(
                <div key={a} style={{display:"flex",gap:"12px",padding:"0.5rem 0",borderTop:"1px solid rgba(255,255,255,0.06)"}}><strong style={{color:"#9ff0dc",minWidth:"110px"}}>{a}</strong><span style={{color:"rgba(255,255,255,0.6)",fontSize:"0.88rem"}}>{b}</span></div>
              ))}
            </div>
          </div>
          <div style={{color:"rgba(255,255,255,0.3)",fontSize:"0.72rem",marginTop:"0.8rem"}}>{lang==="fr"?"Inspiré du « Responsibility Process » de Christopher Avery.":"Inspired by Christopher Avery's Responsibility Process."}</div>
        </div>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"3.5rem auto 0"}}>
          <div className="section-label" style={{marginBottom:"1.2rem"}}>{lang==="fr"?"NOS ENGAGEMENTS":"OUR COMMITMENTS"}</div>
          <div className="engagements-grid">
            {(lang==="fr"?[
              {i:"cadenas",t:"Confidentialité",d:"Accord de confidentialité signé dès le premier échange détaillé. Aucune référence citée sans l'accord du client."},
              {i:"balance",t:"Regard objectif et externe",d:"Indépendants des éditeurs : aucune commission sur les solutions recommandées."},
              {i:"dsi",t:"Un associé dédié",d:"Un interlocuteur unique, du cadrage à la passation. Rappel sous 24 h ouvrées."},
              {i:"relais",t:"Passation préparée",d:"Dès le premier jour, pour que vos équipes restent autonomes après la mission."},
              {i:"equipe",t:"Conduite du changement",d:"Transformer, c'est d'abord remobiliser les équipes : adhésion, formation, adoption de l'IA."}
            ]:[
              {i:"cadenas",t:"Confidentiality",d:"NDA signed from the first detailed discussion. No reference cited without the client's consent."},
              {i:"balance",t:"Objective outside view",d:"Independent from software vendors: no commission on recommended solutions."},
              {i:"dsi",t:"A dedicated partner",d:"A single point of contact, from scoping to handover. Call back within 24 business hours."},
              {i:"relais",t:"Planned handover",d:"From day one, so your teams stay autonomous after the assignment."},
              {i:"equipe",t:"Change management",d:"Transformation starts with re-engaging teams: buy-in, training, AI adoption."}
            ]).map((e)=>(
              <div key={e.i} style={{background:"#18283A",border:"1px solid rgba(111,211,189,0.15)",borderRadius:"12px",padding:"1.3rem"}}>
                <Icon name={e.i} size={24}/>
                <div style={{fontSize:"0.95rem",fontWeight:800,color:"#fff",margin:"0.9rem 0 0.4rem"}}>{e.t}</div>
                <div style={{fontSize:"0.8rem",color:"rgba(255,255,255,0.55)",lineHeight:1.6}}>{e.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


                        {/* MISSIONS DE CONSEIL */}
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto 3rem"}}>
          <div className="section-label" style={{marginBottom:"1.5rem"}}>{lang==="fr"?"MISSIONS DE CONSEIL ET DE MANAGEMENT DE TRANSITION":"CONSULTING & INTERIM MANAGEMENT ASSIGNMENTS"}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:"1rem"}}>
            {(lang==="fr"?[
              {c:"#6fd3bd",l:"Direction de programme",t:"Groupe international de cosmétique",b:["Appel d'offres TMA/TME sur 5 ans, multi-lots : co-pilotage de la réponse, de la due diligence à la soutenance","Cadrage du schéma directeur SI et de la roadmap ERP Groupe"]},
              {c:"#00ffd5",l:"Diagnostic & schéma directeur",t:"Groupe industriel international",b:["Diagnostic stratégique et audit de maturité du SI pour la Direction générale, sur 7 axes (applicatif, architecture, infrastructure, sécurité, organisation, gouvernance, data et IA)","Schéma directeur SI 2026-2030 présenté à la DG : gouvernance IT, organisation DSI, stratégie ERP, IA","Audit cybersécurité et plan de remédiation priorisé : accès, sauvegardes, PRA","Plan de mise en œuvre et roadmap projets : quick wins priorisés, scénarios ERP"]},
            ]:[
              {c:"#6fd3bd",l:"Programme direction",t:"International cosmetics group",b:["5-year AMS/infrastructure outsourcing tender, multi-lot: co-led the bid, from due diligence to final presentation","Scoping of the IT master plan and Group ERP roadmap"]},
              {c:"#00ffd5",l:"Assessment & IT master plan",t:"International industrial group",b:["Strategic IT assessment and maturity audit for executive management, across 7 dimensions (applications, architecture, infrastructure, security, organisation, governance, data & AI)","2026-2030 IT master plan presented to the CEO: IT governance, IT organisation, ERP strategy, AI","Cybersecurity audit and prioritised remediation plan: access, backups, disaster recovery","Implementation plan and project roadmap: prioritised quick wins, ERP scenarios"]},
            ]).map((m,i)=>(
              <div key={i} className="mission-card">
                <div style={{fontSize:"0.62rem",fontWeight:700,color:m.c,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"0.4rem"}}>{m.l}</div>
                <div style={{fontSize:"0.95rem",fontWeight:700,color:"#fff",marginBottom:"0.3rem"}}>{m.t}</div>
                <div style={{height:"1px",background:`${m.c}44`,margin:"0.5rem 0"}}></div>
                <ul style={{listStyle:"none",padding:0,margin:0}}>
                  {m.b.map((x,j)=>(<li key={j} style={{fontSize:"0.78rem",color:"rgba(255,255,255,0.6)",lineHeight:1.6,marginBottom:"0.35rem"}}>› {x}</li>))}
                </ul>
              </div>
            ))}
          </div>
        </div>

                        {/* EXEMPLES DE MISSIONS */}
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto"}}>
          <div className="section-label" style={{marginBottom:"1.5rem"}}>{lang==="fr"?"RÉFÉRENCES DE L'ASSOCIÉ":"FOUNDER'S TRACK RECORD"}</div>
          <div className="missions-grid">
            {missions[lang].map((m,i)=>(
              <div key={i} className="mission-card">
                <div style={{fontSize:"0.62rem",fontWeight:700,color:m.color,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"0.4rem"}}>{m.label}</div>
                <div style={{fontSize:"0.85rem",fontWeight:700,color:"#fff",marginBottom:"0.3rem"}}>{m.company}</div>
                <div style={{height:"1px",background:`${m.color}44`,margin:"0.5rem 0"}}></div>
                <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.4)",lineHeight:1.6,marginBottom:"0.4rem"}}>{m.desc}</div>
                <div style={{fontSize:"0.72rem",fontWeight:700,color:"#00f0c0"}}>{m.result}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMENCER */}
      <section id="commencer" style={{background:"#101C2B",borderTop:"1px solid rgba(255,255,255,0.04)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto"}}>
          <div className="section-label">{lang==="fr"?"PREMIER PAS":"FIRST STEP"}</div>
          <h2 className="section-title">{lang==="fr"?"Par où commencer ?":"Where to start?"}</h2>
          <div className="offres-grid">
            {(lang==="fr"?[
              {k:"a",n:"Auto-diagnostic",p:"Gratuit",b:["Le quiz de maturité SI en 5 minutes","Votre score sur 4 axes et vos 3 priorités","Un premier échange de 30 min offert","Sans engagement"],c:"Évaluer mon SI en 5 minutes",h:"/diagnostic",f:false},
              {k:"b",n:"Diagnostic ou audit",p:"Sur devis",b:["Diagnostic flash en 30 jours, audit complet en 2 à 3 mois","Entretiens et ateliers avec l'IT et chaque direction métier","Cartographie du SI : applications, flux, dépendances et contrats","Sur site : SI, IA, cyber, organisation","Risques et priorités chiffrés, feuille de route restituée en comité de direction"],c:"Parler de votre situation",h:"#contact",f:true},
              {k:"c",n:"Mission de transition",p:"Sur devis",b:["DSI, CAIO, RSSI de transition ou direction de programme","Démarrage sous 1 à 2 semaines","Un associé à vos côtés jusqu'à la passation","Recrutement du successeur en option"],c:"Parler de votre situation",h:"#contact",f:false}
            ]:[
              {k:"a",n:"Self-assessment",p:"Free",b:["The 5-minute IT maturity quiz","Your score on 4 axes and your 3 priorities","A first 30-min call, free","No commitment"],c:"Assess my IT in 5 minutes",h:"/diagnostic",f:false},
              {k:"b",n:"Assessment or audit",p:"On quotation",b:["Flash assessment in 30 days, full audit in 2 to 3 months","Interviews and workshops with IT and every business unit","IT landscape mapping: applications, flows, dependencies and contracts","On site: IT, AI, cyber, organisation","Costed risks and priorities, roadmap presented to the executive committee"],c:"Discuss your situation",h:"#contact",f:true},
              {k:"c",n:"Interim assignment",p:"On quotation",b:["Interim CIO, CAIO, CISO or programme director","Start within 1 to 2 weeks","A partner at your side until handover","Successor recruitment as an option"],c:"Discuss your situation",h:"#contact",f:false}
            ]).map((o)=>(
              <div key={o.k} style={{background:o.f?"rgba(111,211,189,0.07)":"#18283A",border:o.f?"1px solid #6fd3bd":"1px solid rgba(111,211,189,0.15)",borderRadius:"14px",padding:"1.6rem",display:"flex",flexDirection:"column",boxShadow:o.f?"0 10px 40px rgba(111,211,189,0.12)":"none"}}>
                <div style={{fontSize:"0.85rem",fontWeight:800,color:"rgba(255,255,255,0.8)"}}>{o.n}</div>
                <div style={{fontSize:"1.6rem",fontWeight:900,color:o.f?"#6fd3bd":"#fff",margin:"0.4rem 0 1rem",letterSpacing:"-0.02em"}}>{o.p}</div>
                <ul style={{listStyle:"none",padding:0,margin:"0 0 1.4rem",flex:1}}>
                  {o.b.map((x)=><li key={x} style={{fontSize:"0.85rem",color:"rgba(255,255,255,0.65)",lineHeight:1.6,marginBottom:"0.45rem",paddingLeft:"1.1rem",position:"relative"}}><span style={{position:"absolute",left:0,color:"#6fd3bd"}}>✓</span>{x}</li>)}
                </ul>
                <a href={o.h} onClick={(e)=>{if(o.h==="#contact"){e.preventDefault();document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}}} style={{textAlign:"center",padding:"12px",borderRadius:"6px",fontWeight:800,fontSize:"0.88rem",textDecoration:"none",background:o.f?"#6fd3bd":"transparent",color:o.f?"#000":"#6fd3bd",border:"1px solid #6fd3bd"}}>{o.c}</a>
              </div>
            ))}
          </div>
          <div className="reveal" style={{marginTop:"2.2rem"}}>
            <h3 style={{fontSize:"1.3rem",fontWeight:900,color:"#fff",margin:"0 0 0.4rem"}}>{lang==="fr"?"Notre premier rendez-vous : ":"Our first meeting: "}<span style={{color:"#6fd3bd"}}>{lang==="fr"?"30 minutes utiles":"30 useful minutes"}</span></h3>
            <p style={{color:"rgba(255,255,255,0.6)",margin:"0 0 1.1rem",lineHeight:1.6}}>{lang==="fr"?"Vous cherchez à régler une situation, pas à recruter. Nous partons de votre problème, avec vos mots.":"You want to solve a situation, not to hire. We start from your problem, in your words."}</p>
            <div className="rdv-grid">
              {(lang==="fr"?[["1","Votre situation","Nous reformulons vos enjeux et vos objectifs, pour vérifier que nous avons bien compris."],["2","Ce que nous avons déjà vécu","Les expériences qui ressemblent à votre contexte : taille, secteur, actionnariat, urgence."],["3","Notre valeur ajoutée","Premières pistes concrètes, risques à surveiller, plan des 30 premiers jours."],["4","Vos questions, puis la suite","Proposition écrite sous 48 h, puis lettre de mission : périmètre, objectifs, durée."]]:[["1","Your situation","We restate your challenges and objectives to check we have understood."],["2","What we have already done","The experiences that match your context: size, sector, ownership, urgency."],["3","Our added value","First concrete options, risks to watch, a 30-day plan."],["4","Your questions, then next steps","Written proposal within 48h, then an engagement letter: scope, objectives, duration."]]).map(([n,t,d])=>(
                <div key={n} style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(111,211,189,0.25)",borderRadius:"12px",padding:"1rem 1.1rem"}}>
                  <div style={{width:"34px",height:"34px",borderRadius:"50%",background:"#00ffd5",color:"#0D1824",fontWeight:900,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:"0.6rem"}}>{n}</div>
                  <div style={{fontWeight:800,color:"#fff",marginBottom:"0.35rem"}}>{t}</div>
                  <div style={{color:"rgba(255,255,255,0.6)",fontSize:"0.88rem",lineHeight:1.55}}>{d}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal" style={{marginTop:"2.6rem"}}>
            <h3 style={{fontSize:"1.3rem",fontWeight:900,color:"#fff",margin:"0 0 1rem"}}>{lang==="fr"?"Questions fréquentes":"Frequently asked questions"}</h3>
            {(lang==="fr"?[
              ["Pourquoi un manager de transition plutôt qu'un recrutement ?","Un recrutement de DSI prend souvent trois à six mois. Nous démarrons sous une à deux semaines, avec une expérience déjà éprouvée, des objectifs et une durée fixés dès le départ, sans engagement long."],
              ["Qu'est-ce qui vous distingue d'un cabinet généraliste ?","Nous sommes spécialisés DSI, IA et cybersécurité. L'associé qui vous rencontre est celui qui intervient, ou qui pilote l'expert de notre réseau mobilisé pour vous."],
              ["Que se passe-t-il pendant les 30 premiers jours ?","Immersion sur site, entretiens avec l'IT et les métiers, premières actions visibles, puis une feuille de route restituée en comité de direction."],
              ["Comment la mission est-elle contractualisée ?","Au jour ou au forfait. Après notre premier échange, vous recevez une proposition écrite sous 48 h, puis une lettre de mission qui fixe le périmètre, les objectifs et la durée."],
              ["Comment la mission se termine-t-elle ?","La passation se prépare dès le premier jour. Nous pouvons accompagner le recrutement de votre successeur, pour ne laisser aucune dépendance."],
              ["Et la confidentialité ?","Totale. Nous signons un accord de confidentialité dès le premier échange si vous le souhaitez, et nos références restent anonymes."]
            ]:[
              ["Why an interim manager rather than a hire?","Hiring a CIO often takes three to six months. We start within one to two weeks, with proven experience, objectives and duration set from day one, and no long-term commitment."],
              ["What sets you apart from a generalist firm?","We specialise in IT, AI and cybersecurity. The partner you meet is the one who delivers, or who steers the expert from our network assigned to you."],
              ["What happens in the first 30 days?","On-site immersion, interviews with IT and business units, first visible actions, then a roadmap presented to the executive committee."],
              ["How is the engagement contracted?","Daily rate or fixed price. After our first call, you receive a written proposal within 48h, then an engagement letter setting scope, objectives and duration."],
              ["How does the engagement end?","Handover is prepared from day one. We can support the hiring of your successor, so no dependency is left behind."],
              ["What about confidentiality?","Complete. We sign a non-disclosure agreement from the first conversation if you wish, and our references stay anonymous."]
            ]).map(([q,a])=>(
              <details key={q} className="faq-item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

                  {/* CONTACT */}
      <section id="contact" style={{background:"#0D1824",borderTop:"1px solid rgba(255,255,255,0.04)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto 2rem"}}>
          <div className="section-label" style={{display:"flex",alignItems:"center"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,marginRight:"0.9rem",borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",letterSpacing:"normal",textTransform:"none",marginBottom:"2px"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> Conseil</div>
              <div>CONTACT</div>
            </div>
          </div>
          <h2 className="section-title">{lang==="fr"?"Un besoin critique,":"A critical need,"}<br/><span style={{color:"#6fd3bd"}}>{lang==="fr"?"un projet stratégique ?":"a strategic project?"}</span></h2>
          <p className="section-sub">{lang==="fr"?"Direction générale, DSI, cabinets partenaires ou contexte critique : échangeons rapidement sur votre situation, vos enjeux de transformation ou vos besoins en management de transition.":"Executive management, CIO office, partner firms or critical environments: let's discuss your transformation, governance or interim leadership needs."}</p>
        </div>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto",background:"rgba(111,211,189,0.04)",border:"1px solid rgba(111,211,189,0.15)",borderRadius:"18px",padding:"32px"}}>
          <h3 style={{fontSize:"1.4rem",fontWeight:900,marginBottom:"20px"}}>{lang==="fr"?"Échangez avec un expert":"Talk with an expert"}</h3>
          <div style={{display:"flex",alignItems:"center",gap:"1rem",flexWrap:"wrap",marginBottom:"22px",paddingBottom:"22px",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
            <a href="https://calendly.com/woilide_nagmar" target="_blank" rel="noopener noreferrer" style={{display:"inline-block",padding:"12px 20px",borderRadius:"6px",fontWeight:800,fontSize:"0.88rem",textDecoration:"none",background:"#c9a24a",color:"#101C2B",border:"1px solid #c9a24a"}}>{lang==="fr"?"Prendre rendez-vous : 30 minutes en visio":"Book a 30-minute video call"}</a>
            <div style={{fontSize:"0.82rem",color:"rgba(255,255,255,0.55)"}}>{lang==="fr"?"Choisissez directement un créneau dans mon agenda, ou écrivez-moi ci-dessous.":"Pick a slot in my calendar directly, or write to me below."}</div>
          </div>
          <ContactForm lang={lang==="fr"?"fr":"en"} />
          <div style={{display:"flex",alignItems:"center",gap:"1rem",flexWrap:"wrap",marginTop:"18px"}}>
            <a href="tel:+33623733484" style={{fontSize:"0.88rem",fontWeight:700,color:"#6fd3bd",textDecoration:"none"}}>+33 (0)6 23 73 34 84</a>
            <div style={{fontSize:"0.82rem",color:"rgba(255,255,255,0.4)"}}>{lang==="fr"?"Sophia Antipolis · Nice · Monaco · Aix-Marseille · Paris · Suisse · International":"Sophia Antipolis · Nice · Monaco · Aix-Marseille · Paris · Switzerland · International"}</div>
          </div>
        </div>
      </section>

      <footer style={{maxWidth:"1680px",width:"100%",margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
          <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,borderRadius:"22%"}}/>
          <strong>Octopus <span style={{color:"#6fd3bd"}}>Line</span> <strong style={{color:"#fff"}}>Conseil</strong></strong>
        </div>
        <div>© 2026 Octopus Line Conseil · {lang==="fr"?"Tous droits réservés":"All rights reserved"} · <a href="/mentions-legales" style={{color:"inherit"}}>{lang==="fr"?"Mentions légales":"Legal notice"}</a> · <a href="/formation" style={{color:"inherit"}}>Formation</a> · <a href="/actualites" style={{color:"inherit"}}>{lang==="fr"?"Actualités":"News"}</a> · <a href="/methode" style={{color:"inherit"}}>{lang==="fr"?"Méthode":"Method"}</a> · <a href="/dsi-nice-sophia-antipolis" style={{color:"inherit"}}>{lang==="fr"?"DSI à Nice et Sophia Antipolis":"CIO in Nice & Sophia Antipolis"}</a></div>
        <div style={{color:"rgba(255,255,255,0.3)"}}>{lang==="fr"?"DSI · CAIO · RSSI / CISO · CTO · ":"CIO · CAIO · CISO · CTO · "}{lang==="fr"?"Sophia Antipolis · Nice · Monaco · Aix-Marseille · Paris · Suisse · International":"Sophia Antipolis · Nice · Monaco · Aix-Marseille · Paris · Switzerland · International"}</div>
      </footer>
    </>
  );
}

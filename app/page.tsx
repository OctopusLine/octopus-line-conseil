"use client";

import { useEffect, useState } from "react";

export default function OctopusLineConseil() {
  const [lang, setLang] = useState<"fr" | "en">("fr");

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
      { color: "#ff4d4d", label: "RSSI / CISO", company: "ETI Assurance · 150M€", result: "DPO désigné en 3 mois", desc: "Mise en conformité NIS2, ISO 27001, RGPD. Audit complet + PSSI." },
      { color: "#b86cff", label: "CDO · Post-Fusion M&A", company: "Immobilier · 300M€", result: "-30% délais de traitement", desc: "Harmonisation Data Hub 4 ERP, Cloud Azure, carve-out SI." },
      { color: "#ff9800", label: "Gestion de Crise", company: "Énergie · 65M€", result: "100M€ levés · Continuité garantie", desc: "Crise COVID, PRA déployé sous 48h, levée de capital réussie." },
      { color: "#00ffd5", label: "🤖 DSI · IA & Automatisation", company: "Pharma multi-pays · 400M€ · 600 collaborateurs", result: "+15 à 20% productivité documentés en 6 mois", desc: "Migration SAP. Déploiement ChatGPT & Claude — cas d'usage métier (support, opérations, commercial). Automatisation 12 processus critiques via Make.com & n8n · API. LLM & copilots IA sur fonctions clés." },
      { color: "#00ffd5", label: "🤖 IA & Automatisation", company: "Promotion immobilière · 300M€", result: "+25% gain de temps documentés", desc: "Déploiement ChatGPT & Copilot sur fonctions support, opérations et commercial. Automatisation processus répétitifs via Make.com, Zapier & n8n · API. Conduite du changement incluse." },
      { color: "#ff9800", label: "DSI de Transition", company: "Assurance · 789M€", result: "DSI opérationnel J+1 · ITIL", desc: "Départ soudain du DSI. Remplacement en urgence, reprise SI, restructuration de l'organisation DSI, catalogue de services et gouvernance SI. Stabilisation équipes en 30 jours." },
      { color: "#6fd3bd", label: "🎯 Pilotage Projet", company: "Assurance · 174M€", result: "Livraison dans les délais", desc: "Migration plateforme e-commerce & Extranet courtiers. Pilotage bout en bout, COPIL, reporting direction. Budget & délais respectés." },
    ],
    en: [
      { color: "#ff4d4d", label: "CISO", company: "Insurance ETI · €150M", result: "DPO appointed in 3 months", desc: "NIS2, ISO 27001, GDPR compliance. Full audit + security policy." },
      { color: "#b86cff", label: "CDO · Post M&A", company: "Real Estate · €300M", result: "-30% processing delays", desc: "Data Hub harmonization across 4 ERPs, Azure Cloud, SI carve-out." },
      { color: "#ff9800", label: "Crisis Management", company: "Energy · €65M", result: "€100M raised · Continuity guaranteed", desc: "COVID crisis, DRP deployed within 48h, successful capital raise." },
      { color: "#00ffd5", label: "🤖 CIO · AI & Automation", company: "Pharma multi-country · €400M · 600 users", result: "+15 to 20% productivity documented in 6 months", desc: "SAP migration. ChatGPT & Claude deployment — business use cases (support, ops, commercial). 12 critical processes automated via Make.com & n8n · API. LLM & AI copilots on key functions." },
      { color: "#00ffd5", label: "🤖 AI & Automation", company: "Real Estate · €300M", result: "+25% time savings documented", desc: "ChatGPT & Copilot deployment on support, operations and commercial teams. Repetitive process automation via Make.com, Zapier & n8n · API. Change management included." },
      { color: "#ff9800", label: "Interim CIO", company: "Insurance · €789M", result: "CIO operational day 1 · ITIL", desc: "Sudden departure of the CIO. Emergency replacement, IT takeover, IT organization restructuring, service catalogue and IT governance. Teams stabilized within 30 days." },
      { color: "#6fd3bd", label: "🎯 Project Management", company: "Insurance · €174M", result: "On-time delivery", desc: "E-commerce & broker Extranet platform migration. End-to-end management, steering committee, exec reporting. Budget & deadlines met." },
    ]
  };

  const modes = {
    fr: [
      { icon: "🎯", color: "#6fd3bd", title: "Mission directe", desc: "Un expert senior de notre réseau intervient directement chez vous — DSI, CTO, CAIO ou RSSI/CISO de transition. Opérationnel sous 48h, niveau CODIR/COMEX/DG." },
      { icon: "🤝", color: "#00ffd5", title: "Placement & Recrutement IT", desc: "Mise en relation entre entreprises et profils IT senior — DSI, CTO, CAIO, RSSI/CISO, architectes, chefs de projet. Réseau qualifié, approche directe et ciblée." },
      { icon: "🔗", color: "#ff9800", title: "Partenariat & Apporteur d'affaires", desc: "Collaboration avec cabinets partenaires (Pharos, IMT, Valtus, Reactive Executive...) — co-traitance, chargé de mission, apport d'affaires." },
    ],
    en: [
      { icon: "🎯", color: "#6fd3bd", title: "Direct assignment", desc: "A senior expert from our network intervenes directly — interim CIO, CTO, CAIO or CISO. Operational within 48h, Board level." },
      { icon: "🤝", color: "#00ffd5", title: "IT Placement & Recruitment", desc: "Connecting companies with senior IT profiles — CIO, CTO, CAIO, CISO, architects, project managers. Qualified network, direct approach." },
      { icon: "🔗", color: "#ff9800", title: "Partnership & Business Introduction", desc: "Collaboration with partner firms (Pharos, IMT, Valtus, Reactive Executive...) — co-delivery, sub-contracting, business referrals." },
    ]
  };

  return (
    <>
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; }
        body { font-family: Inter, sans-serif; background: #020817; color: white; overflow-x: hidden; }
        html { scroll-behavior: smooth; }
        :root { --blue:#6fd3bd; --bg:#020817; --card:#071120; --border:rgba(111,211,189,0.15); --muted:rgba(255,255,255,0.6); }

        nav {
          position:fixed; top:0; left:0; right:0; z-index:100;
          display:flex; justify-content:flex-start; gap:24px; align-items:center;
          padding:14px 32px; width:100%; overflow:hidden;
          background:rgba(2,8,23,0.95); backdrop-filter:blur(12px);
          border-bottom:1px solid rgba(255,255,255,0.05);
        }
        .logo { display:flex; align-items:center; gap:10px; font-weight:800; font-size:clamp(0.9rem,1vw,1.05rem); white-space:nowrap; }
        .logo span { color:var(--blue); }
        .nav-links { display:flex; flex-wrap:wrap; gap:clamp(6px,0.7vw,14px); }
        .nav-links a { color:rgba(255,255,255,0.65); text-decoration:none; font-size:clamp(0.54rem,0.68vw,0.72rem); text-transform:uppercase; font-weight:700; transition:color 0.2s; }
        .nav-links a:hover { color:var(--blue); }

        .hero {
          width:100%; min-height:100vh; display:grid;
          grid-template-columns:minmax(0,1.3fr) minmax(320px,560px);
          align-items:center; gap:24px; padding:7vw 4vw 5vw;
          max-width:1680px; margin:0 auto; position:relative;
          background: radial-gradient(circle at top right, rgba(111,211,189,0.12), transparent 35%), linear-gradient(#020817,#020b18);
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

        .hero-card { background:rgba(8,18,38,0.92); border:1px solid var(--border); border-radius:18px; padding:30px; position:relative; z-index:2; }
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
        .expertise-card { background:#071120; padding:34px 24px; }
        .expertise-card h3 { font-size:1.05rem; margin:14px 0; font-weight:900; }
        .expertise-card p { color:rgba(255,255,255,0.58); line-height:1.7; font-size:0.9rem; }

        .critical-grid { width:100%; max-width:1280px; display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:1px; background:rgba(255,255,255,0.06); }
        .critical-card { background:#050d18; padding:28px; }
        .critical-card h3 { font-weight:900; margin-bottom:12px; }
        .critical-card p { color:rgba(255,255,255,0.6); line-height:1.7; font-size:0.88rem; }

        .cyber-grid { width:100%; max-width:1280px; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:1px; background:rgba(255,255,255,0.06); }
        .cyber-card { background:#071120; padding:26px; }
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
        .mission-card { background:#071120; border-radius:12px; padding:1.2rem; border:1px solid rgba(255,255,255,0.06); }

        /* MODES */
        .modes-grid { width:100%; max-width:1280px; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:1rem; margin-bottom:2rem; }
        .mode-card { border-radius:10px; padding:1.5rem; }

        footer { padding:2vw 4vw; border-top:1px solid rgba(255,255,255,0.06); display:flex; justify-content:flex-start; align-items:center; color:rgba(255,255,255,0.4); font-size:0.8rem; gap:2rem; flex-wrap:wrap; }

        .reveal { opacity:0; transform:translateY(30px); transition:all .7s ease; }
        .reveal.visible { opacity:1; transform:translateY(0); }

        @media(max-width:1100px){
          .hero { grid-template-columns:1fr; gap:48px; }
          .expertise-grid, .cyber-grid { grid-template-columns:1fr 1fr; }
          .methode-grid { grid-template-columns:1fr; gap:2rem; }
          .missions-grid { grid-template-columns:1fr 1fr; }
          .modes-grid { grid-template-columns:1fr; }
          .strategie-grid { grid-template-columns:1fr !important; }
          .diagnostic-grid { grid-template-columns:1fr !important; }
          .role-grid { grid-template-columns:1fr 1fr; }
        }
        @media(max-width:768px){
          .two-col-grid { grid-template-columns:1fr !important; }
          .expertises-grid { grid-template-columns:1fr 1fr !important; }
          nav { padding:12px 16px; flex-wrap:wrap; gap:8px; }
          .nav-links { display:none; }
          .nav-phone { display:none !important; }
          .hero, section { padding-left:4% !important; padding-right:4% !important; }
          .hero { padding-top:80px; }
          .hero h1 { font-size:2.4rem; }
          .buttons { flex-direction:column; width:100%; }
          .btn-primary, .btn-secondary { width:100%; text-align:center; display:block; }
          .expertise-grid, .critical-grid, .cyber-grid { grid-template-columns:1fr; }
          .role-grid { grid-template-columns:1fr; }
          .role-box { min-height:auto; }
          .missions-grid { grid-template-columns:1fr; }
          .modes-grid { grid-template-columns:1fr; }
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
          nav { padding:10px 12px; }
        }
      `}</style>

      {/* NAV */}
      <nav>
        <div className="logo">
          <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={64} height={64} style={{flexShrink:0,borderRadius:"22%"}}/>
          <span style={{display:"flex",alignItems:"center",gap:"5px"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> <strong style={{color:"#fff",fontWeight:800}}>Conseil</strong></span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"18px",marginLeft:"auto"}}>
          <div className="nav-links">
            <a href="#transition" onClick={(e)=>{e.preventDefault();document.getElementById('transition')?.scrollIntoView({behavior:'smooth'})}}><strong>{lang==="fr"?"DSI DE TRANSITION":"INTERIM CIO"}</strong></a>
            <a href="#expertises" onClick={(e)=>{e.preventDefault();document.getElementById('expertises')?.scrollIntoView({behavior:'smooth'})}}><strong>{lang==="fr"?"EXPERTISES":"EXPERTISE"}</strong></a>
            <a href="#strategie" onClick={(e)=>{e.preventDefault();document.getElementById('strategie')?.scrollIntoView({behavior:'smooth'})}}><strong>{lang==="fr"?"SCHÉMA DIRECTEUR SI":"IT MASTER PLAN"}</strong></a>
            <a href="#ai" onClick={(e)=>{e.preventDefault();document.getElementById('ai')?.scrollIntoView({behavior:'smooth'})}}><strong>{lang==="fr"?"IA & INNOVATION":"AI & INNOVATION"}</strong></a>
            <a href="#cyber" onClick={(e)=>{e.preventDefault();document.getElementById('cyber')?.scrollIntoView({behavior:'smooth'})}}><strong>{lang==="fr"?"CYBERSÉCURITÉ":"CYBERSECURITY"}</strong></a>
            <a href="#methode" onClick={(e)=>{e.preventDefault();document.getElementById('methode')?.scrollIntoView({behavior:'smooth'})}}><strong>{lang==="fr"?"MÉTHODE":"METHOD"}</strong></a>
            <a href="#contact" onClick={(e)=>{e.preventDefault();document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}}><strong>CONTACT</strong></a>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:"14px"}}>
            <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.65)"}}>
              <span style={{color:"#00ff9d"}}>●</span> {lang==="fr"?"Disponible sous 48h":"Available within 48h"}
            </div>
            <a href="tel:+33623733484" className="nav-phone" style={{fontSize:"0.72rem",color:"#6fd3bd",fontWeight:700,textDecoration:"none",whiteSpace:"nowrap"}}>📞 +33 (0)6 23 73 34 84</a>
            <div style={{display:"flex",border:"1px solid rgba(255,255,255,0.08)",borderRadius:"4px",overflow:"hidden"}}>
              <button onClick={()=>setLang("fr")} style={{background:lang==="fr"?"#6fd3bd":"transparent",color:lang==="fr"?"#000":"#fff",border:"none",padding:"8px 10px",fontWeight:800,cursor:"pointer"}}>FR</button>
              <button onClick={()=>setLang("en")} style={{background:lang==="en"?"#6fd3bd":"transparent",color:lang==="en"?"#000":"#fff",border:"none",padding:"8px 10px",fontWeight:800,cursor:"pointer"}}>EN</button>
            </div>
          </div>

        </div>
      </nav>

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
              {lang==="fr"?"Manager de Transition":"Interim Management"}
            </span>
            <span style={{opacity:0.6}}>·</span>
            <span style={{whiteSpace:"nowrap"}}>
              {lang==="fr"?"DSI · CTO · CAIO · RSSI / CISO":"CIO · CTO · CAIO · CISO"}
            </span>
          </div>
          <h1>{lang==="fr"?"Transformation SI, gestion de crise & management de transition.":"IT transformation, crisis management & interim leadership."}<br/><em>{lang==="fr"?"Opérationnel dès le premier jour.":"Operational from day one."}</em></h1>
          <p>{lang==="fr"?"Pilotage DSI de transition, transformation IT, gestion de crise, carve-out & intégration SI. Alignement technologique et objectifs métiers dans les contextes sensibles.":"Interim CIO leadership, IT transformation, crisis management, carve-out & system integration. Technology aligned with business objectives in sensitive environments."}</p>
          <div className="buttons">
            <button className="btn-primary" onClick={()=>document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}>{lang==="fr"?"Échangez avec un expert →":"Talk with an expert →"}</button>
            <button className="btn-secondary" style={{border:"1px solid rgba(255,255,255,0.2)",color:"white",padding:"14px 24px",borderRadius:"4px",cursor:"pointer",background:"transparent"}} onClick={()=>document.getElementById('expertises')?.scrollIntoView({behavior:'smooth'})}>{lang==="fr"?"Découvrir les expertises":"Discover expertise"}</button>
            <a href="/diagnostic" className="btn-secondary" style={{border:"1px solid rgba(111,211,189,0.6)",color:"#6fd3bd",padding:"14px 24px",borderRadius:"4px",textDecoration:"none",fontWeight:700}}>{lang==="fr"?"Évaluer la maturité de mon SI (5 min)":"Assess my IT maturity (5 min)"}</a>
          </div>
        </div>

        {/* HERO CARD */}
        <div className="hero-card reveal">
          <div style={{display:"flex",alignItems:"center",gap:"14px",marginBottom:"24px",paddingBottom:"18px",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:900,color:"#fff"}}>Octopus<span style={{color:"#6fd3bd"}}>Line</span> <strong>Conseil</strong></div>
              <div style={{fontSize:"0.65rem",fontWeight:700,color:"#6fd3bd",textTransform:"uppercase",letterSpacing:"0.1em"}}>{lang==="fr"?"Cabinet · Réseau d'Experts Opérationnels":"Cabinet · Executive IT Network"}</div>
            </div>
          </div>
          <div className="role-grid">
            <div className="role-box" style={{border:"1px solid rgba(111,211,189,0.25)",background:"linear-gradient(180deg,#071120,#06101d)"}}>
              <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"12px"}}><span style={{fontSize:"1.8rem"}}>👤</span><div><div style={{fontSize:"1.4rem",fontWeight:900,color:"#6fd3bd"}}>{lang==="fr"?"DSI / CIO":"CIO"}</div></div></div>
              <div style={{height:"2px",background:"rgba(111,211,189,0.5)",marginBottom:"12px"}}></div>
              <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.45)",lineHeight:1.5,marginBottom:"6px"}}>{lang==="fr"?"Transformation IT & Gouvernance · Alignement Business & Performance":"IT Transformation & Governance · Business & Performance Alignment"}</div>
              <div style={{fontSize:"0.65rem",color:"rgba(255,255,255,0.3)",lineHeight:1.55}}>{lang==="fr"?"Alignement stratégie IT, gouvernance DSI, pilotage de la performance et gestion du portefeuille IT.":"IT strategy alignment, IT governance, performance management and IT portfolio."}</div>
            </div>
            <div className="role-box" style={{border:"1px solid rgba(255,80,80,0.3)",background:"linear-gradient(180deg,#071120,#06101d)"}}>
              <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"12px"}}><span style={{fontSize:"1.8rem"}}>🛡️</span><div><div style={{fontSize:"1.4rem",fontWeight:900,color:"#ff6060"}}>{lang==="fr"?"RSSI / CISO":"CISO"}</div></div></div>
              <div style={{height:"2px",background:"rgba(255,80,80,0.5)",marginBottom:"12px"}}></div>
              <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.45)",lineHeight:1.5,marginBottom:"6px"}}>{lang==="fr"?"Cybersécurité, Résilience & Risk Management":"Cybersecurity, Resilience & Risk Management"}</div>
              <div style={{fontSize:"0.65rem",color:"rgba(255,255,255,0.3)",lineHeight:1.55}}>{lang==="fr"?"Stratégie cybersécurité, NIS2, ISO 27001, gestion des risques et réponse aux incidents.":"Cybersecurity strategy, NIS2, ISO 27001, risk management and incident response."}</div>
            </div>
            <div className="role-box" style={{border:"1px solid rgba(190,100,255,0.3)",background:"linear-gradient(180deg,#071120,#06101d)"}}>
              <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"12px"}}><span style={{fontSize:"1.8rem"}}>🤖</span><div><div style={{fontSize:"1.4rem",fontWeight:900,color:"#c084fc"}}>CAIO</div><div style={{fontSize:"0.65rem",fontWeight:700,color:"#a78bfa",textTransform:"uppercase"}}>{lang==="fr"?"INTELLIGENCE ARTIFICIELLE":"ARTIFICIAL INTELLIGENCE"}</div></div></div>
              <div style={{height:"2px",background:"rgba(190,100,255,0.5)",marginBottom:"12px"}}></div>
              <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.45)",lineHeight:1.5,marginBottom:"6px"}}>{lang==="fr"?"IA générative & agentique · Gouvernance IA & AI Act · Data intégrée":"Generative & agentic AI · AI governance & AI Act · Data built in"}</div>
              <div style={{fontSize:"0.65rem",color:"rgba(255,255,255,0.3)",lineHeight:1.55}}>{lang==="fr"?"Stratégie IA et socle data, comité IA, maîtrise du shadow AI, passage du POC à l'industrialisation. +15 à 20 % de productivité documentés.":"AI strategy and data foundations, AI committee, shadow AI control, from POC to production. +15 to 20% documented productivity."}</div>
            </div>
            <div className="role-box" style={{border:"1px solid rgba(0,240,192,0.3)",background:"linear-gradient(180deg,#071120,#06101d)"}}>
              <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"12px"}}><span style={{fontSize:"1.8rem"}}>☁️</span><div><div style={{fontSize:"1.4rem",fontWeight:900,color:"#00f0c0"}}>CTO</div><div style={{fontSize:"0.65rem",fontWeight:700,color:"#00f0c0",textTransform:"uppercase"}}>{lang==="fr"?"CLOUD & ARCHITECTURE":"CLOUD & ARCHITECTURE"}</div></div></div>
              <div style={{height:"2px",background:"rgba(0,240,192,0.5)",marginBottom:"12px"}}></div>
              <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.45)",lineHeight:1.5,marginBottom:"6px"}}>{lang==="fr"?"Architecture, urbanisation & orchestration · Cloud, API & agents IA":"Architecture, enterprise design & orchestration · Cloud, APIs & AI agents"}</div>
              <div style={{fontSize:"0.65rem",color:"rgba(255,255,255,0.3)",lineHeight:1.55}}>{lang==="fr"?"Architecture et urbanisation du SI, cloud hybride (Azure), intégration et orchestration des API et des agents, excellence opérationnelle.":"Enterprise architecture, hybrid cloud (Azure), integration and orchestration of APIs and agents, operational excellence."}</div>
            </div>
          </div>
          <div className="tag-list">
            <div className="tag" style={{borderColor:"rgba(111,211,189,0.3)",color:"#6fd3bd",background:"rgba(111,211,189,0.06)"}}>🔄 {lang==="fr"?"Management de Transition":"Interim Management"}</div>
            <div className="tag" style={{borderColor:"rgba(0,240,192,0.3)",color:"#00f0c0",background:"rgba(0,240,192,0.05)"}}>🚀 {lang==="fr"?"Transformation IT":"IT Transformation"}</div>
            <div className="tag" style={{borderColor:"rgba(0,240,192,0.3)",color:"#00f0c0",background:"rgba(0,240,192,0.05)"}}>🏛️ {lang==="fr"?"Organisation DSI":"IT Organization"}</div>
            <div className="tag" style={{borderColor:"rgba(111,211,189,0.3)",color:"#6fd3bd",background:"rgba(111,211,189,0.06)"}}>🎯 {lang==="fr"?"Pilotage de Projet":"Project Management"}</div>
            <div className="tag" style={{borderColor:"rgba(0,240,192,0.5)",color:"#00f0c0",background:"rgba(0,240,192,0.1)",fontWeight:700,border:"2px solid rgba(0,240,192,0.5)"}}>🤖 {lang==="fr"?"IA & Automatisation":"AI & Automation"}</div>
            <div className="tag" style={{borderColor:"rgba(0,240,192,0.5)",color:"#00f0c0",background:"rgba(0,240,192,0.1)",fontWeight:700,border:"2px solid rgba(0,240,192,0.5)"}}>📊 {lang==="fr"?"Data & Gouvernance":"Data & Governance"}</div>
            <div className="tag" style={{borderColor:"rgba(255,80,80,0.3)",color:"#ff7070",background:"rgba(255,80,80,0.05)"}}>🔒 {lang==="fr"?"Cybersécurité":"Cybersecurity"}</div>
            <div className="tag" style={{borderColor:"rgba(111,211,189,0.3)",color:"#6fd3bd",background:"rgba(111,211,189,0.06)"}}>🔀 {lang==="fr"?"Fusion & M&A":"M&A"}</div>
            <div className="tag" style={{borderColor:"rgba(255,80,80,0.3)",color:"#ff7070",background:"rgba(255,80,80,0.05)"}}>🚨 {lang==="fr"?"Gestion de Crise":"Crisis Management"}</div>
          </div>
          <div style={{background:"rgba(111,211,189,0.04)",border:"1px solid rgba(111,211,189,0.1)",borderRadius:12,padding:"18px"}}>
            <p style={{fontSize:"0.78rem",color:"rgba(255,255,255,0.5)",lineHeight:1.7,marginBottom:"8px"}}>{lang==="fr"?"Missions directes ou via cabinets partenaires. Management de transition, transformation SI, gouvernance IT, cybersécurité, IA & Innovation.":"Direct assignments or partner firms. Interim management, IT transformation, IT governance, cybersecurity, AI & Innovation."}</p>
            <div style={{fontSize:"0.72rem",fontWeight:800,color:"#6fd3bd"}}>🌍 {lang==="fr"?"Sophia Antipolis · Monaco · Nice · Marseille · Suisse · Paris · International":"Sophia Antipolis · Monaco · French Riviera · Marseille · Switzerland · Paris · International"}</div>
          </div>
        </div>
      </section>

                  {/* COMMENT NOUS INTERVENONS */}
      <section id="modes" style={{background:"#030d1a",borderTop:"1px solid rgba(255,255,255,0.04)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto 3rem"}}>
          <div className="section-label" style={{display:"flex",alignItems:"center"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,marginRight:"0.9rem",borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",letterSpacing:"normal",textTransform:"none",marginBottom:"2px"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> Conseil</div>
              <div>{lang==="fr"?"COMMENT NOUS INTERVENONS":"HOW WE WORK"}</div>
            </div>
          </div>
          <h2 className="section-title">{lang==="fr"?"Trois façons d'intervenir,":"Three ways to engage,"}<br/><span style={{color:"#6fd3bd"}}>{lang==="fr"?"une seule exigence : l'impact.":"one single requirement: impact."}</span></h2>
        </div>
        <div className="modes-grid reveal" style={{maxWidth:"1280px",margin:"0 auto 3rem"}}>
          {modes[lang].map((m,i)=>(
            <div key={i} className="mode-card" style={{background:"rgba(8,18,38,0.8)",border:`1px solid ${m.color}33`,borderLeft:`3px solid ${m.color}`}}>
              <div style={{fontSize:"2rem",marginBottom:"1rem"}}>{m.icon}</div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",marginBottom:"0.5rem"}}>{m.title}</div>
              <div style={{fontSize:"0.82rem",color:"rgba(255,255,255,0.55)",lineHeight:1.7}}>{m.desc}</div>
            </div>
          ))}
        </div>

              {/* EXPERTISES */}
      <section id="expertises" style={{alignItems:"center",background:"#020b18",borderTop:"1px solid rgba(255,255,255,0.04)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto"}}>
          <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1rem"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> <strong style={{color:"#fff"}}>Conseil</strong></div>
              <div style={{fontSize:"0.7rem",fontWeight:700,color:"#6fd3bd",textTransform:"uppercase",letterSpacing:"0.1em"}}>{lang==="fr"?"Cabinet · Réseau d'Experts Opérationnels":"Cabinet · Expert Network"}</div>
            </div>
          </div>
          <h2 className="section-title">{lang==="fr"?"Une pieuvre, huit tentacules.":"One octopus, eight tentacles."}<br/><span style={{color:"#6fd3bd"}}>{lang==="fr"?"Un interlocuteur unique.":"A single strategic partner."}</span></h2>
          <p style={{fontSize:"1rem",lineHeight:1.8,color:"rgba(255,255,255,0.7)",maxWidth:"1100px",marginBottom:"3rem"}}>
            {lang==="fr"?"DSI de transition, schéma directeur, IA, cybersécurité, cloud, programmes, crise et Green IT — une approche pragmatique centrée business.":"Interim CIO, IT master plan, AI, cybersecurity, cloud, programmes, crisis and Green IT — a pragmatic business-driven approach."}
          </p>
        </div>
        <div style={{maxWidth:"1280px",margin:"0 auto",width:"100%",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"24px"}} className="expertises-grid reveal">
          {(lang==="fr"?[
            {n:"01",t:"DSI de Transition",c:"#6fd3bd",i:"🏛️",d:"Transition de direction, restructuration, gouvernance DSI, pilotage de la performance et alignement business."},
            {n:"02",t:"Schéma directeur & Transformation SI",c:"#b86cff",i:"🚀",d:"Diagnostic, schéma directeur, feuille de route, stratégie ERP et modernisation du SI."},
            {n:"03",t:"IA & CAIO de transition",c:"#00ffd5",i:"🤖",d:"Stratégie IA, IA générative et agentique, gouvernance IA et AI Act, passage du POC à l'industrialisation."},
            {n:"04",t:"Cybersécurité & Conformité",c:"#ff4d4d",i:"🔒",d:"Diagnostic cyber, NIS2, DORA, RGPD, ISO 27001, PCA/PRA et preuves pour l'assureur et l'auditeur."},
            {n:"05",t:"Cloud & Architecture",c:"#289cff",i:"☁️",d:"Architecture et urbanisation du SI, cloud hybride, intégration et orchestration des API et des agents."},
            {n:"06",t:"Direction de Programme",c:"#ff9800",i:"📋",d:"Programmes complexes, appels d'offres et intégrateurs, maîtrise des coûts, des délais et de la qualité."},
            {n:"07",t:"Gestion de Crise",c:"#ff6b6b",i:"⚠️",d:"Crise IT ou managériale, départ soudain du DSI, remédiation et stabilisation rapide."},
            {n:"08",t:"Green IT & Optimisation des coûts",c:"#35ff9c",i:"🌱",d:"Virtualisation, rationalisation du parc et des applications, réemploi du matériel, démarche RSE."}
          ]:[
            {n:"01",t:"Interim CIO",c:"#6fd3bd",i:"🏛️",d:"Interim leadership, restructuring, IT governance, performance management and business alignment."},
            {n:"02",t:"IT Master Plan & Transformation",c:"#b86cff",i:"🚀",d:"Assessment, IT master plan, roadmap, ERP strategy and IT modernisation."},
            {n:"03",t:"AI & Interim CAIO",c:"#00ffd5",i:"🤖",d:"AI strategy, generative and agentic AI, AI governance and AI Act, from POC to production."},
            {n:"04",t:"Cybersecurity & Compliance",c:"#ff4d4d",i:"🔒",d:"Cyber assessment, NIS2, DORA, GDPR, ISO 27001, BCP/DRP and evidence for insurers and auditors."},
            {n:"05",t:"Cloud & Architecture",c:"#289cff",i:"☁️",d:"Enterprise architecture, hybrid cloud, integration and orchestration of APIs and agents."},
            {n:"06",t:"Programme Direction",c:"#ff9800",i:"📋",d:"Complex programmes, tenders and integrators, cost, schedule and quality control."},
            {n:"07",t:"Crisis Management",c:"#ff6b6b",i:"⚠️",d:"IT or leadership crisis, sudden CIO departure, remediation and rapid stabilisation."},
            {n:"08",t:"Green IT & Cost Optimisation",c:"#35ff9c",i:"🌱",d:"Virtualisation, rationalisation of hardware and applications, hardware reuse, CSR programme."}
          ]).map(card=>(
            <div key={card.n} style={{background:"linear-gradient(180deg,#071120,#04101d)",border:`1px solid ${card.c}55`,borderRadius:"16px",padding:"clamp(16px,3vw,32px)",minHeight:"auto",display:"flex",flexDirection:"column",boxShadow:`0 0 20px ${card.c}18`,wordBreak:"break-word",overflow:"hidden"}}>
              <div style={{display:"flex",justifyContent:"flex-start",marginBottom:"14px",gap:"10px"}}>
                <div style={{fontSize:"2rem"}}>{card.i}</div>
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
            {(lang==="fr"?["Stratégie des systèmes d'information","Gouvernance des SI","Architecture et urbanisation du SI","Direction de programme","Transformation digitale","ERP et CRM : SAP S/4HANA, Microsoft Dynamics 365, Salesforce","E-commerce et portails : Magento, PIM, DAM, PLM","Data Platform et MDM","IA générative et agentique : LLM et assistants IA internes, agents IA, RAG, automatisation (n8n, Make)","Cybersécurité et conformité : ISO 27001, NIS 2, RGPD, AI Act, PRA/PCA","Digital Workplace, infrastructures, cloud hybride et télécoms : Microsoft 365, Azure, datacenters, infogérance","Green IT et optimisation des coûts : virtualisation et consolidation, réemploi du matériel (postes, téléphones), économie circulaire, optimisation des espaces, démarches RSE (EcoVadis)"]
            :["IT Strategy","IT Governance","Enterprise Architecture","Programme Management","Digital Transformation","ERP and CRM: SAP S/4HANA, Microsoft Dynamics 365, Salesforce","E-commerce and portals: Magento, PIM, DAM, PLM","Data Platform and MDM","Generative and agentic AI: LLMs and in-house AI assistants, AI agents, RAG, automation (n8n, Make)","Cybersecurity and compliance: ISO 27001, NIS 2, GDPR, AI Act, DRP/BCP","Digital Workplace, infrastructure, hybrid cloud and telecoms: Microsoft 365, Azure, data centres, managed services","Green IT and cost optimisation: virtualisation and consolidation, hardware reuse (laptops, phones), circular economy, office space optimisation, CSR programmes (EcoVadis)"]).map((d,i)=>(
              <span key={i} style={{fontSize:"0.8rem",color:"rgba(255,255,255,0.8)",border:"1px solid rgba(111,211,189,0.25)",background:"rgba(111,211,189,0.05)",borderRadius:"999px",padding:"0.45rem 0.9rem",lineHeight:1.4}}>{d}</span>
            ))}
          </div>
        </div>
      </section>

            {/* STRATÉGIE SI & GOUVERNANCE */}
      <section id="strategie" style={{background:"#030d1a",borderTop:"1px solid rgba(111,211,189,0.06)"}}>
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
            <span style={{color:"#6fd3bd"}}>{lang==="fr"?"Schéma Directeur.":"IT Master Plan."}</span>
          </h2>
          <p className="section-sub">
            {lang==="fr"
              ?"Structurer vos projets en lien avec la stratégie d'entreprise — alignement IT/métiers, plan pluriannuel, feuilles de route et optimisation des processus."
              :"Structure your projects in line with business strategy — IT/business alignment, multi-year plan, roadmaps and process optimization."}
          </p>
        </div>

        <div className="two-col-grid reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2rem"}}>

          {/* Schéma Directeur SI */}
          <div style={{background:"rgba(8,18,38,0.8)",border:"1px solid rgba(111,211,189,0.2)",borderRadius:"16px",padding:"2rem",borderTop:"3px solid #6fd3bd"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem"}}>
              <span style={{fontSize:"2rem"}}>🗺️</span>
              <div>
                <div style={{fontSize:"1.1rem",fontWeight:900,color:"#fff"}}>{lang==="fr"?"Schéma Directeur SI":"IT Master Plan"}</div>
                <div style={{fontSize:"0.65rem",fontWeight:700,color:"#6fd3bd",textTransform:"uppercase",letterSpacing:"0.08em"}}>{lang==="fr"?"Aligner votre SI sur votre stratégie business":"Align your IT with your business strategy"}</div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
              {(lang==="fr"?[
                {t:"Définition du Schéma Directeur Informatique",d:"Assister la Direction pour définir le plan pluriannuel destiné à aligner le développement du Système d'Information sur la stratégie de l'entreprise."},
                {t:"Plan Directeur Informatique",d:"Transmettre une vision à 2 ou 3 ans des projets SI à planifier, assurer la cohérence fonctionnelle entre eux et la réalisation des feuilles de route."},
                {t:"Cohérence du Plan Directeur",d:"Proposer à la Direction la cohérence dans l'exécution du PDI — arbitrage, priorisation et gouvernance des projets."},
              ]:[
                {t:"IT Master Plan Definition",d:"Assist management in defining the multi-year plan to align IT system development with the company's strategy."},
                {t:"IT Directional Plan",d:"Provide a 2 to 3-year vision of IT projects to plan, ensure functional consistency between them and deliver roadmaps."},
                {t:"Master Plan Consistency",d:"Propose to management the consistency in PDI execution — arbitration, prioritization and project governance."},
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
          <div style={{background:"rgba(8,18,38,0.8)",border:"1px solid rgba(168,85,247,0.2)",borderRadius:"16px",padding:"2rem",borderTop:"3px solid #a855f7"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem"}}>
              <span style={{fontSize:"2rem"}}>🔍</span>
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
              ]:[
                {t:"Full IT assessment",d:"Comprehensive IT assessment: maturity, risks, technical debt, compliance and prioritized improvement recommendations."},
                {t:"Target organization & processes",d:"Define the target organization and management processes based on executive and business direction, focusing on major challenges."},
                {t:"Trajectory & action plan",d:"Recommend a trajectory validated by management and business teams to achieve the desired improvement, with a concrete action plan."},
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
            {v:"30j",l:"Audit flash & diagnostic"},
            {v:"2-3 ans",l:"Vision PDI"},
            {v:"CODIR/DG",l:"Niveau pilotage"},
          ]:[
            {v:"30d",l:"Flash audit & diagnostic"},
            {v:"2-3 yrs",l:"Master Plan vision"},
            {v:"CODIR/DG",l:"Gov. level"},
          ]).map((s,i,arr)=>(
            <div key={i} style={{flex:1,padding:"1.5rem",textAlign:"center",borderRight:i<arr.length-1?"1px solid rgba(111,211,189,0.1)":"none"}}>
              <div style={{fontSize:"1.8rem",fontWeight:900,color:"#6fd3bd",lineHeight:1}}>{s.v}</div>
              <div style={{fontSize:"0.65rem",color:"rgba(255,255,255,0.3)",textTransform:"uppercase",letterSpacing:"0.06em",marginTop:"0.3rem"}}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

            {/* IA & INNOVATION */}
      <section id="ai" style={{background:"#020b18",borderTop:"1px solid rgba(111,211,189,0.06)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto 3rem"}}>
          <div className="section-label" style={{display:"flex",alignItems:"center",color:"#00ffd5"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,marginRight:"0.9rem",borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",letterSpacing:"normal",textTransform:"none",marginBottom:"2px"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> Conseil</div>
              <div>{lang==="fr"?"IA & INNOVATION":"AI & INNOVATION"}</div>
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
              ?["🤖 Cas d'usage IA","✨ IA générative & LLM","🎯 Copilots IA","🏛️ Gouvernance IA","🚀 Innovation métier","🏢 Adoption entreprise","📊 Data & Analytics","🔄 Automatisation RPA"]
              :["🤖 AI Use Cases","✨ Generative AI & LLM","🎯 AI Copilots","🏛️ AI Governance","🚀 Business Innovation","🏢 Enterprise Adoption","📊 Data & Analytics","🔄 RPA Automation"]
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
            {t:"Data First",i:"📊",d:"Gouvernance & qualité de la donnée avant tout. Architecture data, Data Platform, BI & Analytics au service de la performance."},
            {t:"IA & LLM",i:"🤖",d:"Déploiement IA générative, LLM, copilots métier. Cas d'usage concrets, mesurés, +15 à 20% de productivité documentés."},
            {t:"Automatisation",i:"🔄",d:"RPA, n8n, workflows intelligents. Automatisation des processus métier répétitifs pour libérer la valeur humaine."},
            {t:"Gouvernance IA",i:"🏛️",d:"Cadre éthique, gestion des risques IA, conformité réglementaire et adoption responsable dans l'entreprise."}
          ]:[
            {t:"Data First",i:"📊",d:"Data governance & quality above all. Data architecture, Data Platform, BI & Analytics for business performance."},
            {t:"AI & LLM",i:"🤖",d:"Generative AI deployment, LLM, business copilots. Concrete, measured use cases — +15 to 20% productivity documented."},
            {t:"Automation",i:"🔄",d:"RPA, n8n, intelligent workflows. Automating repetitive business processes to unlock human value."},
            {t:"AI Governance",i:"🏛️",d:"Ethical framework, AI risk management, regulatory compliance and responsible enterprise adoption."}
          ]).map((c,i)=>(
            <div key={i} style={{background:"#071120",padding:"2rem 1.5rem"}}>
              <div style={{fontSize:"1.8rem",marginBottom:"0.8rem"}}>{c.i}</div>
              <h3 style={{fontSize:"1rem",fontWeight:900,color:"#00ffd5",marginBottom:"0.6rem"}}>{c.t}</h3>
              <p style={{fontSize:"0.82rem",color:"rgba(255,255,255,0.55)",lineHeight:1.7}}>{c.d}</p>
            </div>
          ))}
        </div>

        {/* Diagnostic IA + Stratégie IA */}
        <div className="two-col-grid reveal" style={{maxWidth:"1280px",width:"100%",margin:"2rem auto 0",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2rem"}}>

          {/* Diagnostic IA */}
          <div style={{background:"rgba(8,18,38,0.8)",border:"1px solid rgba(111,211,189,0.2)",borderRadius:"16px",padding:"2rem",borderTop:"3px solid #6fd3bd"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem"}}>
              <span style={{fontSize:"2rem"}}>🔍</span>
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
              ]:[
                {t:"AI maturity assessment",d:"Audit of data, IT and human capabilities. Positioning on the AI maturity scale (0 → 5)."},
                {t:"Quick win identification",d:"Mapping processes with high AI potential. Fast ROI vs structural projects."},
                {t:"Data quality & availability",d:"Data mapping, quality level, governance and technical prerequisites for AI."},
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
          <div style={{background:"rgba(8,18,38,0.8)",border:"1px solid rgba(0,255,213,0.2)",borderRadius:"16px",padding:"2rem",borderTop:"3px solid #00ffd5"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem"}}>
              <span style={{fontSize:"2rem"}}>🗺️</span>
              <div>
                <div style={{fontSize:"1.1rem",fontWeight:900,color:"#fff"}}>{lang==="fr"?"Stratégie IA":"AI Strategy"}</div>
                <div style={{fontSize:"0.65rem",fontWeight:700,color:"#00ffd5",textTransform:"uppercase",letterSpacing:"0.08em"}}>{lang==="fr"?"Comment les atteindre en 12-36 mois":"How to achieve them in 12-36 months"}</div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:"0.8rem"}}>
              {(lang==="fr"?[
                {t:"Vision IA & ROI mesuré",d:"Définir la vision IA alignée sur la stratégie business. Objectifs de gains documentés et mesurables."},
                {t:"Feuille de route IA 12-36 mois",d:"Plan de déploiement priorisé, jalons, ressources, budget et KPIs de suivi."},
                {t:"Gouvernance IA & adoption",d:"Cadre éthique, gestion des risques IA, conformité réglementaire et conduite du changement."},
              ]:[
                {t:"AI vision & measured ROI",d:"Define AI vision aligned with business strategy. Documented and measurable gain objectives."},
                {t:"AI roadmap 12-36 months",d:"Prioritized deployment plan, milestones, resources, budget and tracking KPIs."},
                {t:"AI governance & adoption",d:"Ethical framework, AI risk management, regulatory compliance and change management."},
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
            {v:"30j",l:"Diagnostic flash"},
            {v:"12-36m",l:"Feuille de route"},
            {v:"CODIR/DG",l:"Niveau pilotage"},
            {v:"+15-20%",l:"Productivité documentée"},
          ]:[
            {v:"30d",l:"Flash diagnostic"},
            {v:"12-36m",l:"AI roadmap"},
            {v:"CODIR/DG",l:"Gov. level"},
            {v:"+15-20%",l:"Documented productivity"},
          ]).map((s,i,arr)=>(
            <div key={i} style={{padding:"1rem",textAlign:"center",borderRight:i<arr.length-1?"1px solid rgba(0,255,213,0.1)":"none"}}>
              <div style={{fontSize:"clamp(1rem,2.5vw,1.6rem)",fontWeight:900,color:"#00ffd5",lineHeight:1}}>{s.v}</div>
              <div style={{fontSize:"clamp(0.5rem,1.2vw,0.62rem)",color:"rgba(255,255,255,0.3)",textTransform:"uppercase",letterSpacing:"0.04em",marginTop:"0.3rem"}}>{s.l}</div>
            </div>
          ))}
        </div>

      </section>

            {/* CYBERSÉCURITÉ */}
      <section id="cyber" style={{background:"#020409",borderTop:"1px solid rgba(255,80,80,0.08)"}}>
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
              <div style={{fontSize:"1.5rem",marginBottom:"12px"}}>🔒</div>
              <h4>{c.t}</h4>
              <p>{c.d}</p>
            </div>
          ))}
        </div>
              <div className="two-col-grid reveal" style={{maxWidth:"1280px",width:"100%",margin:"2rem auto 0",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2rem"}}>
          <div style={{background:"rgba(8,18,38,0.8)",border:"1px solid #ff6b6b33",borderRadius:"16px",padding:"2rem",borderTop:"3px solid #ff6b6b"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem"}}>
              <span style={{fontSize:"2rem"}}>🔍</span>
              <div>
                <div style={{fontSize:"1.1rem",fontWeight:900,color:"#fff"}}>{lang==="fr"?"Diagnostic cyber & conformité":"Cyber & compliance assessment"}</div>
                <div style={{fontSize:"0.65rem",fontWeight:700,color:"#ff6b6b",textTransform:"uppercase",letterSpacing:"0.08em"}}>{lang==="fr"?"Où en êtes-vous face à NIS2 et compagnie":"Where you stand on NIS2 and beyond"}</div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:"0.8rem"}}>
              {(lang==="fr"?[{t:"Exposition réglementaire",d:"Êtes-vous concerné par NIS2 (entité essentielle ou importante), DORA, le RGPD et l'AI Act ? Obligations et calendrier."},{t:"Niveau de maturité cyber",d:"Écart avec les mesures de l'ANSSI et l'ISO 27001 : gouvernance, accès, sauvegardes, PRA, fournisseurs. Positionnement de 0 à 5."},{t:"Risques majeurs et IA",d:"Les cinq risques prioritaires pour l'activité, dont les usages de l'IA et le shadow AI."}]:[{t:"Regulatory exposure",d:"Are you in scope of NIS2 (essential or important entity), DORA, GDPR and the AI Act? Obligations and timeline."},{t:"Cyber maturity level",d:"Gap with ANSSI measures and ISO 27001: governance, access, backups, disaster recovery, suppliers. Scored from 0 to 5."},{t:"Major risks and AI",d:"The five priority risks for the business, including AI usage and shadow AI."}]).map((item,i)=>(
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
          <div style={{background:"rgba(8,18,38,0.8)",border:"1px solid #ff9f6b33",borderRadius:"16px",padding:"2rem",borderTop:"3px solid #ff9f6b"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem"}}>
              <span style={{fontSize:"2rem"}}>🛡️</span>
              <div>
                <div style={{fontSize:"1.1rem",fontWeight:900,color:"#fff"}}>{lang==="fr"?"Plan de mise en conformité":"Compliance roadmap"}</div>
                <div style={{fontSize:"0.65rem",fontWeight:700,color:"#ff9f6b",textTransform:"uppercase",letterSpacing:"0.08em"}}>{lang==="fr"?"Comment combler l\'écart en 6 à 18 mois":"How to close the gap in 6 to 18 months"}</div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:"0.8rem"}}>
              {(lang==="fr"?[{t:"Plan de remédiation priorisé",d:"Quick wins à 90 jours et chantiers structurants, chiffrés et séquencés."},{t:"Gouvernance et preuves",d:"Rôles, comité, politique de sécurité et preuves datées, prêtes pour l'assureur, l'auditeur ou un client."},{t:"Résilience et gestion de crise",d:"PCA/PRA testés, procédure de notification NIS2 sous 24 h et 72 h, exercice de crise."}]:[{t:"Prioritised remediation plan",d:"90-day quick wins and structural workstreams, costed and sequenced."},{t:"Governance and evidence",d:"Roles, committee, security policy and dated evidence, ready for insurers, auditors or clients."},{t:"Resilience and crisis management",d:"Tested BCP/DRP, NIS2 notification procedure within 24h and 72h, crisis exercise."}]).map((item,i)=>(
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
          {(lang==="fr"?[{v:"30j",l:"Diagnostic flash"},{v:"NIS2 · DORA",l:"RGPD · AI Act"},{v:"6-18m",l:"Plan de conformité"},{v:"CODIR/DG",l:"Restitution"}]:[{v:"30d",l:"Flash assessment"},{v:"NIS2 · DORA",l:"GDPR · AI Act"},{v:"6-18m",l:"Compliance roadmap"},{v:"Board",l:"Debrief"}]).map((s,i,arr)=>(
            <div key={i} style={{padding:"1rem",textAlign:"center",borderRight:i<arr.length-1?"1px solid rgba(255,107,107,0.12)":"none"}}>
              <div style={{fontSize:"clamp(1rem,2.5vw,1.6rem)",fontWeight:900,color:"#ff6b6b",lineHeight:1}}>{s.v}</div>
              <div style={{fontSize:"clamp(0.5rem,1.2vw,0.62rem)",color:"rgba(255,255,255,0.3)",textTransform:"uppercase",letterSpacing:"0.04em",marginTop:"0.3rem"}}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

            {/* RÉSEAU & PARTENAIRES */}
      <section id="network" style={{background:"#020b18",borderTop:"1px solid rgba(255,255,255,0.04)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto 2rem"}}>
          <div className="section-label" style={{display:"flex",alignItems:"center"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,marginRight:"0.9rem",borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",letterSpacing:"normal",textTransform:"none",marginBottom:"2px"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> Conseil</div>
              <div>{lang==="fr"?"CABINETS PARTENAIRES & RÉSEAU EXECUTIVE":"PARTNER FIRMS & EXECUTIVE NETWORK"}</div>
            </div>
          </div>
          <h2 className="section-title">{lang==="fr"?"Missions directes,":"Direct assignments,"}<br/><span style={{color:"#6fd3bd"}}>{lang==="fr"?"cabinets partenaires &":"executive partner firms &"}</span><br/>{lang==="fr"?"réseau executive IT.":"executive IT network."}</h2>
          <p className="section-sub">{lang==="fr"?"Octopus Line Conseil développe un réseau de managers de transition, experts CIO/CISO/CTO et cabinets partenaires pour répondre rapidement aux contextes stratégiques, critiques ou de transformation.":"Octopus Line Conseil develops a network of interim executives, CIO/CISO/CTO experts and executive partner firms for strategic, transformation and critical environments."}</p>
        </div>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto",background:"rgba(111,211,189,0.05)",border:"1px solid rgba(111,211,189,0.18)",borderRadius:"20px",padding:"32px"}}>
          <h3 style={{fontSize:"1.4rem",fontWeight:900,marginBottom:"20px"}}>{lang==="fr"?"Nous rejoindre":"Join our network"}</h3>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:"14px"}}>
            <input name="nom" placeholder={lang==="fr"?"Nom & prénom":"Full name"} style={{padding:"14px",borderRadius:"10px",border:"1px solid rgba(255,255,255,0.1)",background:"#071120",color:"white"}}/>
            <input name="email" placeholder="Email" style={{padding:"14px",borderRadius:"10px",border:"1px solid rgba(255,255,255,0.1)",background:"#071120",color:"white"}}/>
            <input placeholder={lang==="fr"?"Fonction / expertise":"Role / expertise"} style={{padding:"14px",borderRadius:"10px",border:"1px solid rgba(255,255,255,0.1)",background:"#071120",color:"white"}}/>
            <input placeholder={lang==="fr"?"TJM souhaité":"Expected daily rate"} style={{padding:"14px",borderRadius:"10px",border:"1px solid rgba(255,255,255,0.1)",background:"#071120",color:"white"}}/>
          </div>
          <textarea placeholder={lang==="fr"?"Résumé de profil, missions, secteurs, ERP, cybersécurité, transformation, management de transition...":"Profile summary, missions, ERP, cybersecurity, transformation, interim leadership..."} style={{width:"100%",minHeight:"120px",marginTop:"14px",padding:"14px",borderRadius:"10px",border:"1px solid rgba(255,255,255,0.1)",background:"#071120",color:"white",resize:"vertical"}}/>
          <div style={{marginTop:"14px",padding:"14px",border:"1px dashed rgba(111,211,189,0.35)",borderRadius:"12px",background:"rgba(111,211,189,0.04)"}}>
            <div style={{fontWeight:700,color:"#6fd3bd",fontSize:"0.88rem",marginBottom:"6px"}}>📎 {lang==="fr"?"Lien vers votre CV":"Link to your CV"}</div>
            <div style={{fontSize:"0.75rem",color:"rgba(255,255,255,0.4)",marginBottom:"8px"}}>{lang==="fr"?"Partagez via LinkedIn, Google Drive ou Dropbox":"Share via LinkedIn, Google Drive or Dropbox"}</div>
            <input type="url" placeholder={lang==="fr"?"https://linkedin.com/in/votre-profil ou Google Drive...":"https://linkedin.com/in/your-profile or Google Drive..."} style={{width:"100%",padding:"10px 12px",borderRadius:"8px",border:"1px solid rgba(111,211,189,0.2)",background:"#071120",color:"white",fontSize:"0.82rem"}}/>
            <div style={{display:"flex",gap:"6px",marginTop:"8px",flexWrap:"wrap"}}>
              {["💼 LinkedIn","📁 Google Drive","📦 Dropbox","🔗 Autre lien"].map(t=>(
                <span key={t} style={{fontSize:"0.68rem",padding:"3px 8px",borderRadius:"12px",border:"0.5px solid rgba(111,211,189,0.2)",color:"#6fd3bd"}}>{t}</span>
              ))}
            </div>
          </div>
          <div style={{display:"flex",justifyContent:"flex-start",alignItems:"center",gap:"16px",flexWrap:"wrap",marginTop:"16px"}}>
            <div style={{color:"rgba(255,255,255,0.5)",fontSize:"0.85rem"}}>{lang==="fr"?"Managers de transition · DSI / CIO · CTO · CAIO · RSSI / CISO":"Interim Managers · CIO · CTO · CAIO · CISO"}</div>
            <button className="btn-primary" type="button" onClick={(e)=>{
              const section = (e.currentTarget as HTMLElement).closest('section');
              const get = (placeholder:string) => (section?.querySelector(`input[placeholder*="${placeholder}"], input[placeholder*="${placeholder.toLowerCase()}"]`) as HTMLInputElement)?.value || '';
              const nom = get('nom') || get('name') || get('Full');
              const email = get('mail') || get('Email') || '';
              const fonction = get('onction') || get('xpertise') || get('ole') || '';
              const tjm = get('TJM') || get('daily') || get('rate') || '';
              const textarea = section?.querySelector('textarea') as HTMLTextAreaElement;
              const profil = textarea?.value || '';
              const cvInput = section?.querySelector('input[type="url"]') as HTMLInputElement;
              const cv = cvInput?.value || '';
              const subject = encodeURIComponent(lang==="fr"?"Candidature réseau Octopus Line Conseil":"Network application Octopus Line Conseil");
              const nl = "%0A";
              const body = encodeURIComponent((lang==="fr"?"Nom: ":"Name: ") + nom) + nl +
                encodeURIComponent("Email: " + email) + nl +
                encodeURIComponent((lang==="fr"?"Fonction: ":"Role: ") + fonction) + nl +
                encodeURIComponent("TJM: " + tjm) + nl + nl +
                encodeURIComponent((lang==="fr"?"Profil: ":"Profile: ") + profil) + nl + nl +
                encodeURIComponent((lang==="fr"?"Lien CV: ":"CV link: ") + cv) + nl + nl +
                encodeURIComponent(lang==="fr"?"--- Merci de joindre votre CV en piece jointe ---":"--- Please attach your CV to this email ---");
              window.location.href = "mailto:contact@octopus-line-conseil.com?subject=" + subject + "&body=" + body;
            }}>{lang==="fr"?"Envoyer mon profil →":"Submit my profile →"}</button>
          </div>
        </div>
      </section>

            {/* MÉTHODE */}
      <section id="methode" style={{background:"#030d1a",borderTop:"1px solid rgba(255,255,255,0.04)"}}>
        <div className="reveal" style={{maxWidth:"1280px",width:"100%",margin:"0 auto 3rem"}}>
          <div className="section-label" style={{display:"flex",alignItems:"center"}}>
            <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,marginRight:"0.9rem",borderRadius:"22%"}}/>
            <div>
              <div style={{fontSize:"1rem",fontWeight:800,color:"#fff",letterSpacing:"normal",textTransform:"none",marginBottom:"2px"}}>Octopus <span style={{color:"#6fd3bd"}}>Line</span> Conseil</div>
              <div>{lang==="fr"?"MÉTHODE & POSTURE":"METHOD & APPROACH"}</div>
            </div>
          </div>
          <h2 className="section-title">{lang==="fr"?"Notre méthode, votre impact.":"Our method, your impact."}</h2>
          <p className="section-sub">{lang==="fr"?"Une méthode éprouvée, dans des entreprises de 65M€ à 1,5Md€ de CA. Résultats tangibles dès les premières semaines.":"A proven method, across companies from €65M to €1.5B in revenue. Tangible results from the first weeks."}</p>
        </div>
        <div className="methode-grid reveal" style={{maxWidth:"1280px",margin:"0 auto"}}>
          <div>
            {(lang==="fr"?[
              {w:"Semaine 1",t:"Immersion & Audit Flash",b:"100% sur site. Rencontres IT & métiers, cartographie des dépendances critiques, signaux faibles."},
              {w:"Semaines 2–3",t:"Stabilisation & Quick Wins",b:"Nous rassurons et remobilisons les équipes. Gains rapides visibles dès J+10. Priorisation urgence/importance."},
              {w:"Semaine 4",t:"Roadmap & Reporting COMEX/DG",b:"Plan d'action priorisé Valeur × Effort. Roadmap 6–24 mois livrée au COMEX/DG. Préparation de la succession dès J+1."}
            ]:[
              {w:"Week 1",t:"Immersion & Flash Audit",b:"100% on-site. IT & business meetings, critical dependency mapping, early signals."},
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
            <div style={{background:"rgba(111,211,189,0.05)",border:"1px solid rgba(111,211,189,0.15)",padding:"1.5rem",borderRadius:"8px",marginTop:"2rem"}}>
              <blockquote style={{fontSize:"0.95rem",fontStyle:"italic",color:"rgba(255,255,255,0.65)",lineHeight:1.8,marginBottom:"0.8rem"}}>
                &ldquo;{lang==="fr"?"La DSI ne doit pas être un centre de coûts — c'est un levier de croissance. Notre réseau transforme votre SI en avantage concurrentiel mesurable.":"IT should not be a cost center — it's a growth lever. Our network transforms your IT into measurable competitive advantage."}&rdquo;
              </blockquote>
              <div style={{fontSize:"0.72rem",color:"#6fd3bd",fontWeight:600}}>— Octopus Line Conseil · {lang==="fr"?"Cabinet de Conseil & Management de Transition IT":"IT Consulting & Interim Management"}</div>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
            {(lang==="fr"?[
              ["🎯 Pragmatiques","Toujours centrés sur l'enjeu business. Pas de technologie pour la technologie."],
              ["⚡ Disponibles sous 48h","Nos experts interviennent immédiatement. Sans courbe d'apprentissage."],
              ["🤝 Business Partners","Techniques avec les équipes, stratégiques avec la DG et le COMEX."],
              ["🔒 Sans langue de bois","Nous disons ce que nous voyons, avec diplomatie mais en toute franchise."],
              ["🏛️ Niveau CODIR/COMEX/DG","Nos experts sont rattachés CODIR/COMEX/DG sur toutes les missions."],
              ["🌍 Territoire","Sophia Antipolis · Monaco · Nice · Aix/Marseille · Suisse · Paris · International"]
            ]:[
              ["🎯 Pragmatic","Always focused on business impact. No technology for technology's sake."],
              ["⚡ Available within 48h","Our experts intervene immediately. No learning curve."],
              ["🤝 Business Partners","Technical with teams, strategic with the Board and COMEX."],
              ["🔒 Transparent","We say what we see, with diplomacy but full honesty."],
              ["🏛️ Board Level","Our experts operate at CODIR/COMEX/DG level on all assignments."],
              ["🌍 Territory","Sophia Antipolis · Monaco · Nice · Aix/Marseille · Switzerland · Paris · International"]
            ]).map(([h,p],i)=>(
              <div key={i} style={{padding:"1rem",background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:"8px"}}>
                <div style={{fontSize:"0.82rem",fontWeight:700,color:"#fff",marginBottom:"0.3rem"}}>{h}</div>
                <div style={{fontSize:"0.72rem",color:"rgba(255,255,255,0.45)",lineHeight:1.6}}>{p}</div>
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
              {c:"#00ffd5",l:"Diagnostic & schéma directeur",t:"Groupe international d'arômes et parfums",b:["Diagnostic stratégique et audit de maturité du SI pour la Direction générale, sur 7 axes (applicatif, architecture, infrastructure, sécurité, organisation, gouvernance, data et IA)","Schéma directeur SI 2026-2030 présenté à la DG : gouvernance IT, organisation DSI, stratégie ERP, IA","Audit cybersécurité et plan de remédiation priorisé : accès, sauvegardes, PRA","Plan de mise en œuvre et roadmap projets : quick wins priorisés, scénarios ERP"]},
            ]:[
              {c:"#6fd3bd",l:"Programme direction",t:"International cosmetics group",b:["5-year AMS/infrastructure outsourcing tender, multi-lot: co-led the bid, from due diligence to final presentation","Scoping of the IT master plan and Group ERP roadmap"]},
              {c:"#00ffd5",l:"Assessment & IT master plan",t:"International flavours & fragrances group",b:["Strategic IT assessment and maturity audit for executive management, across 7 dimensions (applications, architecture, infrastructure, security, organisation, governance, data & AI)","2026-2030 IT master plan presented to the CEO: IT governance, IT organisation, ERP strategy, AI","Cybersecurity audit and prioritised remediation plan: access, backups, disaster recovery","Implementation plan and project roadmap: prioritised quick wins, ERP scenarios"]},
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

                  {/* CONTACT */}
      <section id="contact" style={{background:"#020817",borderTop:"1px solid rgba(255,255,255,0.04)"}}>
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
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"14px"}}>
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{display:"none"}}/>
            <input name="nom" required maxLength={100} autoComplete="name" placeholder={lang==="fr"?"Nom & prénom":"Full name"} style={{padding:"14px",borderRadius:"10px",border:"1px solid rgba(255,255,255,0.1)",background:"#071120",color:"white"}}/>
            <input name="email" type="email" required maxLength={150} autoComplete="email" placeholder="Email" style={{padding:"14px",borderRadius:"10px",border:"1px solid rgba(255,255,255,0.1)",background:"#071120",color:"white"}}/>
            <input name="telephone" type="tel" maxLength={30} autoComplete="tel" placeholder={lang==="fr"?"Téléphone":"Phone"} style={{padding:"14px",borderRadius:"10px",border:"1px solid rgba(255,255,255,0.1)",background:"#071120",color:"white"}}/>
            <input name="entreprise" maxLength={120} autoComplete="organization" placeholder={lang==="fr"?"Entreprise":"Company"} style={{padding:"14px",borderRadius:"10px",border:"1px solid rgba(255,255,255,0.1)",background:"#071120",color:"white"}}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px",marginTop:"14px"}}>
            <select name="sujet" style={{padding:"14px",borderRadius:"10px",border:"1px solid rgba(255,255,255,0.1)",background:"#071120",color:"white"}}>
              <option value="">{lang==="fr"?"— Votre situation —":"— Your situation —"}</option>
              <option>{lang==="fr"?"DSI de Transition / Vacance managériale":"Interim CIO / Leadership vacancy"}</option>
              <option>{lang==="fr"?"Gestion de crise SI":"IT Crisis Management"}</option>
              <option>{lang==="fr"?"Cybersécurité & Conformité":"Cybersecurity & Compliance"}</option>
              <option>{lang==="fr"?"Migration ERP / Projet bloqué":"ERP Migration / Blocked project"}</option>
              <option>{lang==="fr"?"IA & Transformation Digitale":"AI & Digital Transformation"}</option>
              <option>{lang==="fr"?"Post-fusion / M&A":"Post-merger / M&A"}</option>
            </select>
            <select name="delai" style={{padding:"14px",borderRadius:"10px",border:"1px solid rgba(255,255,255,0.1)",background:"#071120",color:"white"}}>
              <option value="">{lang==="fr"?"— Délai souhaité —":"— Expected timeline —"}</option>
              <option>{lang==="fr"?"🔴 Urgence — sous 48h":"🔴 Urgent — within 48h"}</option>
              <option>{lang==="fr"?"🟡 Rapide — cette semaine":"🟡 Fast — this week"}</option>
              <option>{lang==="fr"?"🟢 Dans le mois":"🟢 Within the month"}</option>
              <option>{lang==="fr"?"⚪ À définir ensemble":"⚪ To be defined"}</option>
            </select>
          </div>
          <textarea name="message" required maxLength={3000} placeholder={lang==="fr"?"Décrivez votre contexte, projet, urgence ou besoin de management de transition... Plus vous êtes précis, plus nous pourrons vous proposer une intervention adaptée.":"Describe your context, project, urgency or interim management needs... The more precise you are, the better we can propose an adapted intervention."} style={{width:"100%",minHeight:"160px",marginTop:"14px",padding:"14px",borderRadius:"10px",border:"1px solid rgba(255,255,255,0.1)",background:"#071120",color:"white",resize:"vertical"}}/>
          <label style={{display:"flex",gap:"10px",alignItems:"flex-start",marginTop:"14px",fontSize:"0.78rem",color:"rgba(255,255,255,0.55)",lineHeight:1.6,cursor:"pointer"}}>
            <input type="checkbox" name="consentement" value="oui" style={{marginTop:"4px"}}/>
            <span>{lang==="fr"?"J'accepte que mes données soient utilisées uniquement pour répondre à ma demande. Elles ne sont ni revendues ni utilisées à d'autres fins.":"I agree that my data will be used only to respond to my request. It is never sold or used for any other purpose."}</span>
          </label>
          <div style={{display:"flex",justifyContent:"flex-start",alignItems:"center",gap:"16px",flexWrap:"wrap",marginTop:"20px"}}>
            <div style={{display:"flex",alignItems:"center",gap:"1rem",flexWrap:"wrap"}}>
              <a href="tel:+33623733484" style={{fontSize:"0.88rem",fontWeight:700,color:"#6fd3bd",textDecoration:"none"}}>📞 +33 (0)6 23 73 34 84</a>
              <a href="mailto:contact@octopus-line-conseil.com" style={{fontSize:"0.88rem",fontWeight:700,color:"#6fd3bd",textDecoration:"none"}}>✉️ contact@octopus-line-conseil.com</a>
              <div style={{fontSize:"0.82rem",color:"rgba(255,255,255,0.4)"}}>{lang==="fr"?"Sophia Antipolis · Monaco · Paris · International":"Sophia Antipolis · Monaco · Paris · International"}</div>
            </div>
            <button className="btn-primary" type="button" onClick={async (e)=>{
              const btn = e.currentTarget;
              if (btn.disabled) return;
              const fr = lang==="fr";
              const labelDefault = fr?"Envoyer ma demande →":"Send request →";
              const fail = (msg:string) => { btn.textContent = msg; btn.style.opacity="1"; setTimeout(()=>{btn.textContent=labelDefault;},4000); };
              const section = btn.closest('section');
              const get = (n:string) => ((section?.querySelector(`[name="${n}"]`) as HTMLInputElement|null)?.value ?? "").trim();
              const consent = (section?.querySelector('[name="consentement"]') as HTMLInputElement|null)?.checked;
              if (get("nom").length < 2) return fail(fr?"Indiquez votre nom":"Please enter your name");
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(get("email"))) return fail(fr?"Adresse e-mail invalide":"Invalid email address");
              if (get("message").length < 10) return fail(fr?"Précisez votre demande":"Please describe your request");
              if (!consent) return fail(fr?"Merci de cocher le consentement":"Please tick the consent box");
              const w = window as any;
              if (w.__olcLastSend && Date.now() - w.__olcLastSend < 30000) return fail(fr?"Demande déjà envoyée":"Request already sent");
              btn.disabled = true;
              btn.textContent = fr?"Envoi en cours...":"Sending...";
              btn.style.opacity="0.7";
              const data: Record<string,string> = {};
              section?.querySelectorAll('input[name],select[name],textarea[name]').forEach((el:any) => {
                if (el.type === "checkbox") { if (el.checked) data[el.name] = el.value; return; }
                const v = String(el.value ?? "").trim();
                if (v) data[el.name] = v.slice(0, 3000);
              });
              try {
                const res = await fetch("https://formspree.io/f/xgoqkywk", {method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(data)});
                btn.disabled = false;
                if(res.ok){
                  w.__olcLastSend = Date.now();
                  btn.textContent = lang==="fr"?"✓ Message envoyé !":"✓ Message sent!";
                  btn.style.background="#00f0c0";
                  btn.style.color="#000";
                  btn.style.opacity="1";
                  setTimeout(()=>{btn.textContent=lang==="fr"?"Envoyer ma demande →":"Send request →";btn.style.background="";btn.style.color="";},4000);
                } else {
                  fail(fr?"Erreur — réessayez":"Error — please retry");
                }
              } catch { btn.disabled = false; fail(fr?"Erreur — réessayez":"Error — please retry"); }
            }}>{lang==="fr"?"Envoyer ma demande →":"Send request →"}</button>
          </div>
        </div>
      </section>

      <footer style={{maxWidth:"1680px",width:"100%",margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
          <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{flexShrink:0,borderRadius:"22%"}}/>
          <strong>Octopus <span style={{color:"#6fd3bd"}}>Line</span> <strong style={{color:"#fff"}}>Conseil</strong></strong>
        </div>
        <div>© 2026 Octopus Line Conseil · {lang==="fr"?"Tous droits réservés":"All rights reserved"} · <a href="/mentions-legales" style={{color:"inherit"}}>{lang==="fr"?"Mentions légales":"Legal notice"}</a></div>
        <div style={{color:"rgba(255,255,255,0.3)"}}>DSI · CTO · CAIO · RSSI · CISO · {lang==="fr"?"Sophia Antipolis · Monaco · Paris · International":"Sophia Antipolis · Monaco · Paris · International"}</div>
      </footer>
    </>
  );
}

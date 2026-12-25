"use client";
import Link from "next/link";

import { useState } from "react";
import Icon from "./Icons";
import ContactForm from "./ContactForm";
import { NEWS } from "./news";

export type Offer = {
  label: string;
  title: string;
  accent: string;
  intro: string;
  signals: string[];
  steps: { w: string; t: string; d: string }[];
  deliverables: string[];
  duration: string;
  proof: { ctx: string; res: string }[];
  icon: string;
  services?: { t: string; d: string; href: string }[];
  contactForm?: boolean;
  news?: boolean;
};

const C = { bg: "#0D1824", card: "#18283A", vert: "#6fd3bd", txt: "rgba(255,255,255,0.68)", bord: "rgba(111,211,189,0.18)" };

export default function OfferPage({ fr, en }: { fr: Offer; en: Offer }) {
  const [lang, setLang] = useState<"fr" | "en">("fr");
  const o = lang === "fr" ? fr : en;
  const L = (a: string, b: string) => (lang === "fr" ? a : b);
  const h2 = { fontSize: "clamp(1.5rem,3.5vw,2.2rem)", fontWeight: 900, letterSpacing: "-0.03em", margin: "0 0 1.2rem", color: "#fff" } as const;
  const sec = { maxWidth: 1080, margin: "0 auto", padding: "3.5rem 5%" } as const;

  return (
    <main className="offer" style={{ background: C.bg, color: "#fff", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      <nav style={{ position: "sticky", top: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 5%", background: "rgba(13,24,36,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "#fff", fontWeight: 800 }}>
          <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={56} height={56} style={{ borderRadius: "22%" }} />
          <span>Octopus <span style={{ color: C.vert }}>Line</span> Conseil</span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <a href="https://calendly.com/woilide_nagmar" target="_blank" rel="noopener noreferrer" className="offer-rdv" style={{ fontSize: "0.72rem", fontWeight: 800, textDecoration: "none", whiteSpace: "nowrap", background: "#c9a24a", color: "#101C2B", padding: "8px 12px", borderRadius: 4 }}>{L("RENDEZ-VOUS", "BOOK A CALL")}</a>
        <div style={{ display: "flex", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
          {(["fr", "en"] as const).map((l) => (
            <button key={l} onClick={() => setLang(l)} style={{ background: lang === l ? C.vert : "transparent", color: lang === l ? "#000" : "#fff", border: "none", padding: "8px 10px", fontWeight: 800, cursor: "pointer" }}>{l.toUpperCase()}</button>
          ))}
        </div>
        </div>
      </nav>

      <div className="offer-hero"><div className="offer-grid-bg" /><section style={{ ...sec, paddingTop: "4.5rem", paddingBottom: "4.5rem", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "1.2rem" }}>
          <Icon name={o.icon} size={28} />
          <span style={{ color: C.vert, fontWeight: 900, letterSpacing: "0.12em", fontSize: "0.85rem", textTransform: "uppercase" }}>{o.label}</span>
        </div>
        <h1 style={{ fontSize: "clamp(2.2rem,6vw,4rem)", lineHeight: 1, fontWeight: 900, letterSpacing: "-0.05em", margin: "0 0 1.2rem" }}>
          {o.title}<br /><span style={{ color: C.vert }}>{o.accent}</span>
        </h1>
        <p style={{ color: C.txt, lineHeight: 1.8, maxWidth: 720, fontSize: "1.05rem" }}>{o.intro}</p>
        <Link href={o.contactForm ? "#contact" : "/#contact"} style={{ display: "inline-block", marginTop: "1.6rem", background: C.vert, color: "#000", padding: "14px 24px", borderRadius: 4, fontWeight: 800, textDecoration: "none" }}>{L("Parler de votre situation (30 min) →", "Discuss your situation (30 min) →")}</Link>
      </section></div>

      <div className="offer-band" style={{ background: "#101C2B" }}>
      <section style={sec}>
        <h2 style={h2}>{L("Vous reconnaissez-vous ?", "Sound familiar?")}</h2>
        <div className="offer-grid-2">
          {o.signals.map((s) => (
            <div key={s} style={{ background: C.card, border: `1px solid ${C.bord}`, borderRadius: 12, padding: "1rem 1.2rem", color: C.txt, lineHeight: 1.6 }}>
              <span style={{ color: C.vert, fontWeight: 900, marginRight: 8 }}>›</span>{s}
            </div>
          ))}
        </div>
      </section>
      </div>

      <div className="offer-band" style={{ background: "#13212F" }}>
      <section style={sec}>
        <h2 style={h2}>{L("Comment nous intervenons", "How we work")}</h2>
        <div className="offer-grid-3">
          {o.steps.map((s) => (
            <div key={s.t} style={{ background: C.card, border: `1px solid ${C.bord}`, borderRadius: 12, padding: "1.3rem" }}>
              <div style={{ color: C.vert, fontWeight: 800, fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.w}</div>
              <div style={{ fontWeight: 800, margin: "0.5rem 0", fontSize: "1rem" }}>{s.t}</div>
              <div style={{ color: C.txt, lineHeight: 1.6, fontSize: "0.88rem" }}>{s.d}</div>
            </div>
          ))}
        </div>
      </section>
      </div>

      {o.services && (
        <div className="offer-band" style={{ background: "#101C2B" }}>
        <section style={sec}>
          <h2 style={h2}>{L("Mes services", "My services")}</h2>
          <div className="offer-grid-3">
            {o.services.map((v) => (
              <Link key={v.t} href={v.href} style={{ display: "block", background: C.card, border: `1px solid ${C.bord}`, borderRadius: 14, padding: "1.4rem", textDecoration: "none" }}>
                <div style={{ color: "#fff", fontWeight: 800, fontSize: "1.05rem", marginBottom: 8 }}>{v.t}</div>
                <div style={{ color: C.txt, lineHeight: 1.6, fontSize: "0.92rem", marginBottom: 12 }}>{v.d}</div>
                <div style={{ color: C.vert, fontWeight: 800, fontSize: "0.88rem" }}>{L("En savoir plus →", "Learn more →")}</div>
              </Link>
            ))}
          </div>
        </section>
        </div>
      )}

      <div className="offer-band" style={{ background: "#13212F" }}>
      <section style={sec}>
        <div className="offer-grid-2">
          <div style={{ background: "rgba(111,211,189,0.05)", border: `1px solid ${C.bord}`, borderRadius: 14, padding: "1.5rem" }}>
            <h2 style={{ ...h2, fontSize: "1.3rem" }}>{L("Ce que vous obtenez", "What you get")}</h2>
            {o.deliverables.map((d) => <div key={d} style={{ color: C.txt, lineHeight: 1.7, marginBottom: 6 }}>✓ {d}</div>)}
            <div style={{ marginTop: "1rem", color: C.vert, fontWeight: 800 }}>{o.duration}</div>
          </div>
          <div style={{ background: C.card, border: `1px solid ${C.bord}`, borderRadius: 14, padding: "1.5rem" }}>
            <h2 style={{ ...h2, fontSize: "1.3rem" }}>{L("Références", "Track record")}</h2>
            {o.proof.map((p) => (
              <div key={p.ctx} style={{ marginBottom: "0.9rem" }}>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: "0.92rem" }}>{p.ctx}</div>
                <div style={{ color: C.vert, fontSize: "0.85rem", fontWeight: 700 }}>{p.res}</div>
              </div>
            ))}
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem", marginTop: "0.5rem" }}>{L("Références anonymisées, par confidentialité.", "References anonymised for confidentiality.")}</div>
          </div>
        </div>
      </section>
      </div>

      {o.news && (
        <div className="offer-band" style={{ background: "#101C2B" }}>
        <section style={sec}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.8rem" }}>
            <h2 style={h2}>{L("La veille du mois, lue par un DSI", "This month's watch, read by a CIO")}</h2>
            <Link href="/actualites" style={{ color: C.vert, fontWeight: 800, textDecoration: "none", fontSize: "0.92rem" }}>{L("Toutes les actualités →", "All news (in French) →")}</Link>
          </div>
          <div className="offer-grid-3">
            {NEWS.slice(0, 3).map((n) => (
              <div key={n.titre} style={{ display: "flex", flexDirection: "column", background: C.card, border: `1px solid ${C.bord}`, borderRadius: 14, padding: "1.3rem" }}>
                <div style={{ color: "#c9a24a", fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>{n.theme}</div>
                <Link href="/actualites" style={{ color: "#fff", fontWeight: 800, fontSize: "1.02rem", lineHeight: 1.35, marginBottom: 10, textDecoration: "none" }}>{n.titre}</Link>
                <div style={{ color: C.txt, lineHeight: 1.6, fontSize: "0.88rem", marginBottom: 10, flex: 1 }}>{n.accroche}</div>
                <a href={n.url} target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.75rem", marginBottom: 12, textDecoration: "underline", textUnderlineOffset: 3 }}>{L("Source : ", "Source: ")}{n.source} ↗</a>
                <Link href="/actualites" style={{ color: C.vert, fontWeight: 800, fontSize: "0.85rem", textDecoration: "none" }}>{L("Lire notre lecture →", "Read our take →")}</Link>
              </div>
            ))}
          </div>
        </section>
        </div>
      )}

      {o.contactForm ? (
        <div className="offer-band" style={{ background: "#0D1824" }}>
        <section id="contact" style={{ ...sec, paddingBottom: "5rem" }}>
          <h2 style={h2}>{L("Parlons de votre situation.", "Let's discuss your situation.")}</h2>
          <p style={{ color: C.txt, marginBottom: "1.5rem", lineHeight: 1.7 }}>{L("Échange confidentiel, en visio ou dans vos locaux à Nice, Sophia Antipolis ou Monaco.", "Confidential discussion, by video or at your offices in Nice, Sophia Antipolis or Monaco.")}</p>
          <div style={{ background: "rgba(111,211,189,0.04)", border: `1px solid ${C.bord}`, borderRadius: 18, padding: "28px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap", marginBottom: 22, paddingBottom: 22, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <a href="https://calendly.com/woilide_nagmar" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", padding: "12px 20px", borderRadius: 6, fontWeight: 800, fontSize: "0.88rem", textDecoration: "none", background: "#c9a24a", color: "#101C2B" }}>{L("Prendre rendez-vous : 30 minutes en visio", "Book a 30-minute video call")}</a>
              <div style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.55)" }}>{L("Choisissez directement un créneau dans mon agenda, ou écrivez-moi ci-dessous.", "Pick a slot in my calendar directly, or write to me below.")}</div>
            </div>
            <ContactForm lang={lang} />
            <div style={{ marginTop: 18 }}><a href="tel:+33623733484" style={{ fontSize: "0.88rem", fontWeight: 700, color: C.vert, textDecoration: "none" }}>+33 (0)6 23 73 34 84</a></div>
          </div>
          <div style={{ marginTop: "2rem", textAlign: "center" }}><Link href="/" style={{ color: C.vert, textDecoration: "none" }}>{L("← Retour au site", "← Back to site")}</Link></div>
        </section>
        </div>
      ) : (
      <div className="offer-band" style={{ background: "#0D1824" }}>
      <section style={{ ...sec, textAlign: "center", paddingBottom: "5rem" }}>
          <h2 style={h2}>{L("Parlons de votre situation.", "Let's discuss your situation.")}</h2>
          <p style={{ color: C.txt, marginBottom: "1.5rem" }}>{L("Échange confidentiel · Sophia Antipolis, Nice, Monaco, Aix-Marseille", "Confidential discussion · Sophia Antipolis, Nice, Monaco, Aix-Marseille")}</p>
          <Link href="/#contact" style={{ display: "inline-block", background: C.vert, color: "#000", padding: "14px 24px", borderRadius: 4, fontWeight: 800, textDecoration: "none" }}>{L("Parler de votre situation (30 min) →", "Discuss your situation (30 min) →")}</Link>
          <div style={{ marginTop: "2rem" }}><Link href="/" style={{ color: C.vert, textDecoration: "none" }}>{L("← Retour au site", "← Back to site")}</Link></div>
        </section>
      </div>
      )}

      <style>{`
        #contact .btn-primary { background:#6fd3bd; color:#000; padding:14px 24px; border-radius:4px; font-weight:800; border:none; cursor:pointer; font-size:0.95rem; }
        @media(max-width:768px){ #contact .btn-primary { width:100%; } }
                .offer-hero { position:relative; background: radial-gradient(circle at top right, rgba(111,211,189,0.12), transparent 35%), linear-gradient(#0D1824,#101C2B); }
        .offer-grid-bg { position:absolute; inset:0; pointer-events:none; background-image: linear-gradient(rgba(111,211,189,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(111,211,189,0.04) 1px, transparent 1px); background-size:60px 60px; }
        .offer-band { border-top:1px solid rgba(255,255,255,0.04); }
        .offer-grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
        .offer-grid-3 { display:grid; grid-template-columns:repeat(3,1fr); gap:1rem; }
        @media(max-width:768px){ .offer-grid-2, .offer-grid-3 { grid-template-columns:1fr; } }
      `}</style>
    </main>
  );
}

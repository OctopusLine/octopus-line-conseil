"use client";
import Link from "next/link";

import { useState } from "react";
import Icon from "./Icons";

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
};

const C = { bg: "#0A1F1F", card: "#133232", vert: "#6fd3bd", txt: "rgba(255,255,255,0.68)", bord: "rgba(111,211,189,0.18)" };

export default function OfferPage({ fr, en }: { fr: Offer; en: Offer }) {
  const [lang, setLang] = useState<"fr" | "en">("fr");
  const o = lang === "fr" ? fr : en;
  const L = (a: string, b: string) => (lang === "fr" ? a : b);
  const h2 = { fontSize: "clamp(1.5rem,3.5vw,2.2rem)", fontWeight: 900, letterSpacing: "-0.03em", margin: "0 0 1.2rem", color: "#fff" } as const;
  const sec = { maxWidth: 1080, margin: "0 auto", padding: "3.5rem 5%" } as const;

  return (
    <main style={{ background: C.bg, color: "#fff", minHeight: "100vh", fontFamily: "inherit" }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 5%", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "#fff", fontWeight: 800 }}>
          <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={44} height={44} style={{ borderRadius: "22%" }} />
          <span>Octopus <span style={{ color: C.vert }}>Line</span> Conseil</span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <a href="https://calendly.com/woilide_nagmar" target="_blank" rel="noopener noreferrer" className="offer-rdv" style={{ fontSize: "0.72rem", fontWeight: 800, textDecoration: "none", whiteSpace: "nowrap", background: "#c9a24a", color: "#0C2424", padding: "8px 12px", borderRadius: 4 }}>{L("RENDEZ-VOUS", "BOOK A CALL")}</a>
        <div style={{ display: "flex", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
          {(["fr", "en"] as const).map((l) => (
            <button key={l} onClick={() => setLang(l)} style={{ background: lang === l ? C.vert : "transparent", color: lang === l ? "#000" : "#fff", border: "none", padding: "8px 10px", fontWeight: 800, cursor: "pointer" }}>{l.toUpperCase()}</button>
          ))}
        </div>
        </div>
      </nav>

      <section style={{ ...sec, paddingTop: "4rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "1.2rem" }}>
          <Icon name={o.icon} size={28} />
          <span style={{ color: C.vert, fontWeight: 900, letterSpacing: "0.12em", fontSize: "0.85rem", textTransform: "uppercase" }}>{o.label}</span>
        </div>
        <h1 style={{ fontSize: "clamp(2.2rem,6vw,4rem)", lineHeight: 1, fontWeight: 900, letterSpacing: "-0.05em", margin: "0 0 1.2rem" }}>
          {o.title}<br /><span style={{ color: C.vert }}>{o.accent}</span>
        </h1>
        <p style={{ color: C.txt, lineHeight: 1.8, maxWidth: 720, fontSize: "1.05rem" }}>{o.intro}</p>
        <Link href="/#contact" style={{ display: "inline-block", marginTop: "1.6rem", background: C.vert, color: "#000", padding: "14px 24px", borderRadius: 4, fontWeight: 800, textDecoration: "none" }}>{L("Parler de votre situation (30 min) →", "Discuss your situation (30 min) →")}</Link>
      </section>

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

      <section style={{ ...sec, textAlign: "center", paddingBottom: "5rem" }}>
        <h2 style={h2}>{L("Parlons de votre situation.", "Let's discuss your situation.")}</h2>
        <p style={{ color: C.txt, marginBottom: "1.5rem" }}>{L("Échange confidentiel · Sophia Antipolis, Nice, Monaco, Aix-Marseille", "Confidential discussion · Sophia Antipolis, Nice, Monaco, Aix-Marseille")}</p>
        <Link href="/#contact" style={{ display: "inline-block", background: C.vert, color: "#000", padding: "14px 24px", borderRadius: 4, fontWeight: 800, textDecoration: "none" }}>{L("Parler de votre situation (30 min) →", "Discuss your situation (30 min) →")}</Link>
        <div style={{ marginTop: "2rem" }}><Link href="/" style={{ color: C.vert, textDecoration: "none" }}>{L("← Retour au site", "← Back to site")}</Link></div>
      </section>

      <style>{`
        .offer-grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
        .offer-grid-3 { display:grid; grid-template-columns:repeat(3,1fr); gap:1rem; }
        @media(max-width:768px){ .offer-grid-2, .offer-grid-3 { grid-template-columns:1fr; } }
      `}</style>
    </main>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { NEWS } from "../news";

export const metadata: Metadata = {
  title: "Actualités : la veille IA, cybersécurité et numérique · Octopus Line Conseil",
  description: "Chaque mois, une sélection de publications utiles aux dirigeants sur l'IA, la cybersécurité et le numérique, avec la lecture d'un DSI.",
  alternates: { canonical: "/actualites" },
};

const C = { bg: "#101C2B", card: "#18283A", vert: "#6fd3bd", or: "#c9a24a", txt: "rgba(255,255,255,0.75)", gris: "rgba(255,255,255,0.55)", bord: "rgba(111,211,189,0.2)" };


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
              <a href={n.url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", color: C.gris, fontSize: "0.85rem", marginBottom: "1rem", textDecoration: "underline", textUnderlineOffset: 3 }}>Source : {n.source} ↗</a>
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

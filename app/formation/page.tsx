import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Formation · Octopus Line Conseil",
  description: "Interventions auprès d'étudiants sur les logiciels métiers, l'intelligence artificielle et le choix d'une solution.",
};

const C = { bg: "#020b18", card: "#071120", vert: "#6fd3bd", txt: "rgba(255,255,255,0.75)", bord: "rgba(111,211,189,0.2)" };

export default function Formation() {
  return (
    <main lang="fr" style={{ background: C.bg, color: "#fff", minHeight: "100vh", padding: "5vw 6%", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column" }}>
      <div style={{ maxWidth: "760px", width: "100%", margin: "0 auto", flex: 1 }}>
        <Link href="/" style={{ color: C.vert, textDecoration: "none", fontSize: "0.9rem" }}>← Retour au site</Link>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", margin: "1.5rem 0 1rem" }}>
          <img src="/logo-symbole.svg" alt="Octopus Line Conseil" width={84} height={84} style={{ borderRadius: "22%" }} />
          <div style={{ fontSize: "0.75rem", fontWeight: 700, color: C.vert, letterSpacing: "0.1em" }}>OCTOPUS LINE CONSEIL · FORMATION</div>
        </div>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 2.8rem)", fontWeight: 900, margin: "0 0 1rem" }}>Formation</h1>
        <p style={{ color: C.txt, lineHeight: 1.8, fontSize: "1.1rem", margin: "0 0 2.2rem", maxWidth: "60ch" }}>
          Transmettre fait partie du métier. J&apos;interviens auprès d&apos;étudiants sur les logiciels métiers, l&apos;intelligence artificielle et le choix d&apos;une solution.
        </p>
        <section style={{ background: C.card, border: `1px solid ${C.bord}`, borderRadius: "14px", padding: "clamp(1.3rem, 4vw, 2rem)" }}>
          <h2 style={{ fontSize: "1.35rem", fontWeight: 800, margin: "0 0 0.6rem" }}>Quiz : les logiciels métiers</h2>
          <p style={{ color: C.txt, lineHeight: 1.7, margin: "0 0 1.4rem" }}>ERP, CRM, BI et IA : testez-vous en quelques minutes, sur votre téléphone.</p>
          <a href="/quiz-ibm634/" style={{ display: "inline-block", background: C.vert, color: "#02121a", padding: "14px 26px", borderRadius: "6px", fontWeight: 800, fontSize: "1rem", textDecoration: "none" }}>Commencer le quiz →</a>
        </section>
      </div>
      <footer style={{ maxWidth: "760px", width: "100%", margin: "3rem auto 0", fontSize: "0.85rem", color: "rgba(255,255,255,0.45)" }}>
        © 2026 Octopus Line Conseil · <Link href="/mentions-legales" style={{ color: "inherit" }}>Mentions légales</Link>
      </footer>
    </main>
  );
}

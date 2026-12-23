"use client";
import { useState } from "react";

const CARTES = [
  { id: "f-ia", c: "IA", t: "Le joker : usages, risques, conformité", s: "★", f: "#6fd3bd", tx: "#02121a" },
  { id: "f-comex", c: "DIRIGEANTS", t: "COMEX / CODIR : numérique, IA, cyber", s: "♠", f: "#e3b55b", tx: "#1a1200" },
  { id: "f-metiers", c: "MÉTIERS", t: "Le numérique et l'IA au quotidien", s: "♥", f: "#16405f", tx: "#ffffff" },
  { id: "f-dsi", c: "DSI", t: "Piloter le système d'information", s: "♦", f: "#f4f1ea", tx: "#02121a" },
  { id: "f-ecoles", c: "ÉCOLES", t: "Comprendre le numérique en entreprise", s: "♣", f: "#9cc3e6", tx: "#02121a" },
];

export default function Eventail() {
  const [choix, setChoix] = useState<string | null>(null);
  const n = CARTES.length;
  const choisir = (id: string) => {
    setChoix(id);
    document.querySelectorAll(".offre").forEach((e) => e.classList.remove("offre-choisie"));
    const el = document.getElementById(id);
    const k = CARTES.find((x) => x.id === id);
    if (el && k) { el.style.setProperty("--hl", k.f); el.classList.add("offre-choisie"); el.scrollIntoView({ behavior: "smooth", block: "center" }); }
  };
  return (
    <div className="eventail" style={{ position: "relative", width: "420px", height: "280px", flexShrink: 0 }}>
      <style>{`.offre{transition:box-shadow .3s,border-color .3s}.offre-choisie{border-color:var(--hl) !important;background:color-mix(in srgb,var(--hl) 12%,#071120) !important;box-shadow:0 0 0 3px color-mix(in srgb,var(--hl) 60%,transparent),0 0 44px color-mix(in srgb,var(--hl) 30%,transparent)}.eventail button:hover{transform:var(--r) translateY(-14px) !important}@media (max-width:640px){.eventail{transform:scale(.82);margin:-24px auto}}`}</style>
      {CARTES.map((k, i) => {
        const a = (i - (n - 1) / 2) * 16;
        const actif = choix === k.id;
        return (
          <button key={k.id} type="button" onClick={() => choisir(k.id)} aria-label={`Voir la formation : ${k.t}`}
            style={{ ["--r" as string]: `rotate(${a}deg)`, position: "absolute", zIndex: n - i, left: "152px", top: "40px", width: "116px", height: "168px", borderRadius: "12px", background: k.f, color: k.tx, border: actif ? "3px solid #6fd3bd" : "1px solid rgba(255,255,255,0.25)", boxShadow: actif ? "0 0 0 3px rgba(111,211,189,.5), 0 14px 28px rgba(0,0,0,.5)" : "0 10px 24px rgba(0,0,0,0.45)", transform: `rotate(${a}deg)${actif ? " translateY(-14px)" : ""}`, transformOrigin: "50% 190%", padding: "8px 10px", display: "flex", flexDirection: "column", justifyContent: "space-between", cursor: "pointer", transition: "transform .25s, box-shadow .25s", fontFamily: "inherit", textAlign: "left" }}>
            <span style={{ fontWeight: 900, fontSize: "0.72rem", letterSpacing: "0.03em", lineHeight: 1.1, alignSelf: "flex-end", textAlign: "right" }}>{k.c}<br /><span style={{ fontSize: "0.9rem" }}>{k.s}</span></span>
            <span style={{ textAlign: "center", fontWeight: 800, fontSize: "0.76rem", lineHeight: 1.25, alignSelf: "center" }}>{k.t}</span>
            <span style={{ fontWeight: 900, fontSize: "0.72rem", letterSpacing: "0.03em", lineHeight: 1.1, alignSelf: "flex-start", textAlign: "right", transform: "rotate(180deg)" }}>{k.c}<br /><span style={{ fontSize: "0.9rem" }}>{k.s}</span></span>
          </button>
        );
      })}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, textAlign: "center", fontSize: "0.8rem", color: "rgba(255,255,255,0.55)" }}>Choisissez une carte</div>
    </div>
  );
}

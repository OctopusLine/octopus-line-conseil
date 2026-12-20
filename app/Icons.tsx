// Icônes maison au trait fin, couleur du logo (validées par Woilide le 20/12/2026).
const PATHS: Record<string, React.ReactNode> = {
  relais: (<><path d="M4 9a7 7 0 0 1 12.5-3.5"/><path d="M17 2.5v3.5h-3.5"/><path d="M20 15a7 7 0 0 1-12.5 3.5"/><path d="M7 21.5V18h3.5"/><circle cx="12" cy="12" r="2.2"/></>),
  carte: (<><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/><path d="M5.5 14.5l2-2 2.5 1.5 3-3.5 2.5 1.5 2.5-2.5"/></>),
  ia: (<><rect x="6" y="6" width="12" height="12" rx="2.5"/><path d="M9.5 3v3M14.5 3v3M9.5 18v3M14.5 18v3M3 9.5h3M3 14.5h3M18 9.5h3M18 14.5h3"/><path d="M12 9l.9 2.1L15 12l-2.1.9L12 15l-.9-2.1L9 12l2.1-.9z"/></>),
  bouclier: (<><path d="M12 2.8 19.5 5.5v6c0 4.6-3.1 8.2-7.5 9.7-4.4-1.5-7.5-5.1-7.5-9.7v-6z"/><path d="m8.8 12 2.2 2.2 4.4-4.6"/></>),
  rssi: (<><path d="M12 2.8 19.5 5.5v6c0 4.6-3.1 8.2-7.5 9.7-4.4-1.5-7.5-5.1-7.5-9.7v-6z"/><path d="M12 8.5v4.5"/><circle cx="12" cy="15.6" r=".4"/></>),
  cloud: (<><path d="M7 15.5a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 8.5a3.5 3.5 0 0 1 .5 7"/><circle cx="7" cy="20" r="1.4"/><circle cx="12" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M12 12v6.6M12 15.5H7v3.1M12 15.5h5v3.1"/></>),
  jalons: (<><path d="M3 19h18"/><circle cx="6" cy="19" r="1.3"/><circle cx="12" cy="19" r="1.3"/><path d="M18 19V4.5"/><path d="M18 5h-6l1.5 2.5L12 10h6"/></>),
  phare: (<><path d="M9.5 21h5M10 21l.8-10h2.4L14 21"/><path d="M9.5 11h5l-1-3h-3z"/><path d="M12 8V6.5"/><path d="M5.5 6.5 8 7.6M18.5 6.5 16 7.6M4 11h2.5M20 11h-2.5"/></>),
  feuille: (<><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19l7-7"/><path d="M12 12v-3M12 12h3"/></>),
  cadenas: (<><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 14.5v2.5"/></>),
  balance: (<><path d="M12 3.5v17M7.5 20.5h9"/><path d="M5 7h14"/><path d="M5 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/><path d="M19 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/></>),
  equipe: (<><circle cx="8" cy="8.5" r="2.6"/><circle cx="16" cy="8.5" r="2.6"/><path d="M3 19c.5-3 2.6-4.8 5-4.8s4.5 1.8 5 4.8"/><path d="M11 19c.5-3 2.6-4.8 5-4.8s4.5 1.8 5 4.8"/></>),
  cible: (<><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/></>),
  poignee: (<><path d="M3 11l4-4 4 2 3-2 3 1 4 3"/><path d="M7 7l-4 4 6 6c.8.8 2 .8 2.8 0l5.7-5.7"/><path d="M10 14l2 2M12.5 11.5l2.5 2.5"/></>),
  lien: (<><path d="M10 14a4 4 0 0 0 5.7 0l3.5-3.5a4 4 0 0 0-5.7-5.7L12 6.3"/><path d="M14 10a4 4 0 0 0-5.7 0l-3.5 3.5a4 4 0 0 0 5.7 5.7l1.5-1.5"/></>),
  graph: (<><path d="M4 20h16"/><rect x="6" y="11" width="3" height="7" rx=".6"/><rect x="11" y="7" width="3" height="11" rx=".6"/><rect x="16" y="4" width="3" height="14" rx=".6"/></>),
  loupe: (<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></>),
  dsi: (<><circle cx="12" cy="8" r="3.5"/><path d="M5 20.5c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/><path d="M12 14.5v3"/></>),
};

export default function Icon({ name, size = 32, color = "#6fd3bd" }: { name: string; size?: number; color?: string }) {
  const box = Math.round(size * 1.6);
  return (
    <span aria-hidden="true" style={{ width: box, height: box, borderRadius: Math.round(box / 4), background: "rgba(111,211,189,0.08)", border: "1px solid rgba(111,211,189,0.25)", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">{PATHS[name]}</svg>
    </span>
  );
}

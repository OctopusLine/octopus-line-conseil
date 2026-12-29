import type { MetadataRoute } from "next";

// Pages publiques indexables. Le quiz étudiants n'y figure pas (noindex).
const BASE = "https://www.octopus-line-conseil.com";
const PAGES: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
  { path: "", priority: 1, freq: "monthly" },
  { path: "/dsi-nice-sophia-antipolis", priority: 0.9, freq: "monthly" },
  { path: "/dsi-de-transition", priority: 0.9, freq: "monthly" },
  { path: "/ia-cybersecurite", priority: 0.9, freq: "monthly" },
  { path: "/schema-directeur", priority: 0.9, freq: "monthly" },
  { path: "/methode", priority: 0.7, freq: "monthly" },
  { path: "/diagnostic", priority: 0.7, freq: "monthly" },
  { path: "/actualites", priority: 0.7, freq: "weekly" },
  { path: "/formation", priority: 0.5, freq: "monthly" },
  { path: "/mentions-legales", priority: 0.2, freq: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: BASE + p.path, changeFrequency: p.freq, priority: p.priority }));
}

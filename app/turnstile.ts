"use client";
// Cloudflare Turnstile (mode invisible). La clé publique se règle dans Vercel :
//   NEXT_PUBLIC_TURNSTILE_SITE_KEY
// Tant qu'elle est absente, aucun jeton n'est demandé (le serveur décide s'il l'exige).

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  remove: (id: string) => void;
};
declare global { interface Window { turnstile?: TurnstileApi } }

let loader: Promise<void> | null = null;
function load(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (loader) return loader;
  loader = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => { loader = null; reject(new Error("turnstile")); };
    document.head.appendChild(s);
  });
  return loader;
}

/** Renvoie un jeton neuf à usage unique (chaque envoi en demande un). */
export async function getTurnstileToken(action: string): Promise<string> {
  if (!SITE_KEY) return "";
  await load();
  return new Promise((resolve, reject) => {
    const el = document.createElement("div");
    el.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:60";
    document.body.appendChild(el);
    let id = "";
    const done = () => { try { if (id) window.turnstile?.remove(id); } catch {} el.remove(); };
    const timer = setTimeout(() => { done(); reject(new Error("turnstile-timeout")); }, 20000);
    id = window.turnstile!.render(el, {
      sitekey: SITE_KEY, action,
      callback: (tok: string) => { clearTimeout(timer); done(); resolve(tok); },
      "error-callback": () => { clearTimeout(timer); done(); reject(new Error("turnstile")); },
    });
  });
}

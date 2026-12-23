import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      { source: "/quiz-ibm634/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
  // Quiz étudiants (fichier statique public/quiz-ibm634/index.html), adresse fixe à cause des QR codes.
  async rewrites() {
    return [
      { source: "/quiz-ibm634", destination: "/quiz-ibm634/index.html" },
      { source: "/quiz-ibm634/", destination: "/quiz-ibm634/index.html" },
    ];
  },
};

export default nextConfig;

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Diagnostic de maturité du SI · Octopus Line Conseil",
  description: "Quelle est la maturité de votre système d'information ? Un diagnostic en quelques questions.",
};

export default function DiagnosticLayout({ children }: { children: React.ReactNode }) {
  return children;
}

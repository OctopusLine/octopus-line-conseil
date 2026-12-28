import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Provenance from "./Provenance";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Octopus Line Conseil · DSI de transition, expert IA et cybersécurité",
  description: "Management de transition, direction de programme, IA, cloud et cybersécurité à Sophia Antipolis, Nice, Monaco et Aix-Marseille. Opérationnel dès le premier jour.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><Provenance />{children}</body>
    </html>
  );
}

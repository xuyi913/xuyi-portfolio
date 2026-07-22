import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Archivo_Black, Figtree, Great_Vibes } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { BgMusicProvider } from "@/components/BgMusicProvider";
import { CursorTrail } from "@/components/CursorTrail";
import "./globals.css";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "My Playlist · Xu Yi (Lumi)",
    template: "%s · Xu Yi (Lumi)",
  },
  description:
    "Xu Yi (Lumi) — Content Operations, AI Workflow & Visual Storytelling. Editorial personal brand portfolio.",
  openGraph: {
    title: "My Playlist · Xu Yi (Lumi)",
    description:
      "Editorial portfolio — Content Operations · AI Workflow · Visual Storytelling",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${figtree.variable} ${greatVibes.variable} h-full`}
    >
      <body
        className="min-h-full antialiased"
        style={
          {
            "--font-display": "var(--font-archivo), system-ui, sans-serif",
            "--font-body": "var(--font-figtree), system-ui, sans-serif",
            "--font-script": "var(--font-great-vibes), cursive",
            "--font-mono-num": "var(--font-figtree), system-ui, sans-serif",
          } as CSSProperties
        }
      >
        <BgMusicProvider>
          <CursorTrail />
          {children}
        </BgMusicProvider>
        <Analytics />
      </body>
    </html>
  );
}

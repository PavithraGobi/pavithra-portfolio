import type { Metadata } from "next";
import { Instrument_Serif, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/data/portfolio";
import "./globals.css";

const display = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--display" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--mono" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--body" });
const title = `${site.name} | ${site.role}`;
const description = "Portfolio of Pavithra G: AI and full-stack projects using RAG, NLP, FastAPI, Next.js and Supabase.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url), title, description,
  keywords: ["Pavithra G", "full stack developer", "AI/ML", "RAG", "Puducherry", "Chennai"],
  openGraph: { title, description, type: "profile", url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}<Analytics /></body>
    </html>
  );
}

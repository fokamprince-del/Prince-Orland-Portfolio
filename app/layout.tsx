import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import { profile } from "@/lib/data";

const sans = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Adresse publique : SITE_URL si définie, sinon le domaine de production fourni par Vercel
const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
const description =
  "Développeur Full Stack & DevOps en Mastère à DIGINAMIC. Je recherche une alternance (1 semaine de cours, 3 semaines en entreprise) à Montpellier, Paris, Toulouse ou en télétravail.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name}, ${profile.role}`,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${profile.shortName}, ${profile.role}`,
    description,
    type: "website",
    locale: "fr_FR",
    siteName: profile.shortName,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f4efe6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-canvas font-sans text-ink antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

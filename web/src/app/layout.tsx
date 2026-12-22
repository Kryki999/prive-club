import type { Metadata, Viewport } from "next";
import "@/styles/tokens.css";
import "@/styles/components.css";
import "@/styles/bodymap.css";
import "./globals.css";
import { Consent } from "@/components/Consent";
import { VercelStats } from "@/components/VercelStats";
import { SITE } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Privé Beauty & Hair | Zaawansowana kosmetologia w Gdańsku",
  description:
    "Laseroterapia, kosmetologia zaawansowana i modelowanie sylwetki w centrum Gdańska. Zabiegi dobieramy po diagnozie skóry.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#751F5E",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <head>
        <link rel="preload" href="/fonts/archivo-latin-standard-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/instrument-serif-latin-400-italic.woff2" as="font" type="font/woff2" crossOrigin="" />
        {/* Consent Mode v2: zanim wczyta się cokolwiek od Google, wszystkie zgody są „denied”. Baner (Consent.tsx) je aktualizuje. */}
        <script dangerouslySetInnerHTML={{ __html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});" }} />
      </head>
      <body className="page-v2">{children}<Consent />
        <VercelStats /></body>
    </html>
  );
}

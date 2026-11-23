import type { Metadata, Viewport } from "next";
import "@/styles/tokens.css";
import "@/styles/components.css";
import "@/styles/bodymap.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Privé Beauty & Hair | Salon w Gdańsku",
  description:
    "Fryzjerstwo, kosmetologia i modelowanie sylwetki w przestronnym salonie w centrum Gdańska. Każdą wizytę prowadzi doświadczona specjalistka.",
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
      </head>
      <body className="page-v2">{children}</body>
    </html>
  );
}

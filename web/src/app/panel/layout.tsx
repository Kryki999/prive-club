import type { Metadata } from "next";
import { Suspense } from "react";
import "./panel.css";

export const metadata: Metadata = {
  title: "Panel bonów | Privé",
  robots: { index: false, follow: false },
};

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  // cały panel jest dynamiczny (sesja, baza): bez prerenderu, strona dociąga się od razu
  return <div className="pn"><Suspense fallback={null}>{children}</Suspense></div>;
}

import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { DERMO_DETECTOR } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna/analiza-skory", {
  title: "Analiza skóry Dermo Detector w Gdańsku | Privé Beauty & Hair",
  description: "Analiza skóry z AI: nawilżenie, przebarwienia, naczynka, pory. Konsultacja z analizą od 299 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna/analiza-skory" name="Analiza skóry Dermo Detector" faq={DERMO_DETECTOR.faq} price={DERMO_DETECTOR.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={DERMO_DETECTOR} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

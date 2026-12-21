import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { MANUALNE } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna/oczyszczanie-manualne", {
  title: "Oczyszczanie manualne twarzy w Gdańsku | Privé Beauty & Hair",
  description: "Ręczne usuwanie zaskórników z pielęgnacją PCA Skin. Cera tłusta i mieszana. 350 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna/oczyszczanie-manualne" name="Oczyszczanie manualne twarzy" faq={MANUALNE.faq} price={MANUALNE.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={MANUALNE} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

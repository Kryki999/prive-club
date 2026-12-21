import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { GENEO } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna/geneo", {
  title: "Geneo w Gdańsku | Privé Beauty & Hair",
  description: "Złuszczanie, dotlenienie i składniki aktywne w jednym zabiegu. Blask od pierwszej wizyty. Od 350 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna/geneo" name="Geneo" faq={GENEO.faq} price={GENEO.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={GENEO} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

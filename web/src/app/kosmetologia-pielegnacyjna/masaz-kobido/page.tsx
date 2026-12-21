import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { KOBIDO } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna/masaz-kobido", {
  title: "Masaż Kobido w Gdańsku | Privé Beauty & Hair",
  description: "Japoński masaż liftingujący twarzy: jędrność, owal, relaks. 280 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna/masaz-kobido" name="Masaż Kobido" faq={KOBIDO.faq} price={KOBIDO.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={KOBIDO} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

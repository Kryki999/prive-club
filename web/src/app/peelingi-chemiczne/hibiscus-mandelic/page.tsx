import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { HIBISCUS } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/peelingi-chemiczne/hibiscus-mandelic", {
  title: "Hibiscus Mandelic Peel w Gdańsku | Privé Beauty & Hair",
  description: "Łagodny peeling z kwasem migdałowym dla cery wrażliwej i naczyniowej. Od 350 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/peelingi-chemiczne/hibiscus-mandelic" name="Hibiscus Mandelic Peel" faq={HIBISCUS.faq} price={HIBISCUS.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={HIBISCUS} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { RETINOL } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/peelingi-chemiczne/retinol-stem-cell", {
  title: "Retinol Stem Cell Frax w Gdańsku | Privé Beauty & Hair",
  description: "Peeling z retinolem na zmarszczki i fotostarzenie. Twarz i ciało. Od 500 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/peelingi-chemiczne/retinol-stem-cell" name="Retinol Stem Cell Frax" faq={RETINOL.faq} price={RETINOL.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={RETINOL} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

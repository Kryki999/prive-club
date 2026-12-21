import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { FERULIC } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/peelingi-chemiczne/ferulic-xpress", {
  title: "Ferulic Xpress w Gdańsku | Privé Beauty & Hair",
  description: "Antyoksydacyjny peeling z kwasem ferulowym na blask i koloryt. Od 350 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/peelingi-chemiczne/ferulic-xpress" name="Ferulic Xpress" faq={FERULIC.faq} price={FERULIC.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={FERULIC} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { PRXT33 } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/peelingi-chemiczne/prx-t33", {
  title: "PRX-T33 w Gdańsku | Privé Beauty & Hair",
  description: "Biorewitalizacja skóry PRX-T33 bez igieł i bez łuszczenia. Zabieg w salonie w centrum Gdańska, od 350 zł. Umów konsultację.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/peelingi-chemiczne/prx-t33" name="PRX-T33" faq={PRXT33.faq} price={PRXT33.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={PRXT33} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

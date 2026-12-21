import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { SCARINK } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-estetyczna/usuwanie-blizn-scarink", {
  title: "Usuwanie blizn ScarINK w Gdańsku | Privé Beauty & Hair",
  description: "Autorska metoda Privé na blizny i rozstępy: punktowo, bez ciepła. Od 200 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-estetyczna/usuwanie-blizn-scarink" name="Usuwanie blizn ScarINK" faq={SCARINK.faq} price={SCARINK.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={SCARINK} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

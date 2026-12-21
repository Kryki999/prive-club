import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { CAVI } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/modelowanie-sylwetki/cavi-lipo-dex", {
  title: "Cavi Lipo DEX w Gdańsku | Privé Beauty & Hair",
  description: "Kawitacja ultradźwiękowa z endermologią na brzuch, boczki, uda i podbródek. Bez bólu i rekonwalescencji, od 189 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/modelowanie-sylwetki/cavi-lipo-dex" name="Cavi Lipo DEX" faq={CAVI.faq} price={CAVI.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={CAVI} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

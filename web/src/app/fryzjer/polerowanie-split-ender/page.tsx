import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { HairPage } from "@/components/zabieg/HairPage";
import { SPLIT_ENDER } from "@/data/fryzjer";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/fryzjer/polerowanie-split-ender", {
  title: "Polerowanie włosów Split-Ender w Gdańsku | Privé Beauty & Hair",
  description: "Usuwamy rozdwojone końcówki bez skracania włosów. Polerowanie Split-Ender w salonie w centrum Gdańska, od 49 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/fryzjer/polerowanie-split-ender" name="Polerowanie włosów Split-Ender" faq={SPLIT_ENDER.faq} price={SPLIT_ENDER.price.from} />
      <Nav base="/" />
      <main className="tp">
        <HairPage t={SPLIT_ENDER} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

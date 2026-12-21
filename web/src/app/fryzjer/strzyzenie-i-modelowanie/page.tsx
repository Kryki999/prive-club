import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { HairPage } from "@/components/zabieg/HairPage";
import { STRZYZENIE } from "@/data/fryzjer";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/fryzjer/strzyzenie-i-modelowanie", {
  title: "Strzyżenie i modelowanie w Gdańsku | Privé Beauty & Hair",
  description: "Fryzura dobrana do twarzy, modelowanie i fale Hollywood. Strzyżenie od 160 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/fryzjer/strzyzenie-i-modelowanie" name="Strzyżenie i modelowanie" faq={STRZYZENIE.faq} price={STRZYZENIE.price.from} />
      <Nav base="/" />
      <main className="tp">
        <HairPage t={STRZYZENIE} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

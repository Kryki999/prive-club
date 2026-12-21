import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { HairPage } from "@/components/zabieg/HairPage";
import { KERATYNA } from "@/data/fryzjer";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/fryzjer/prostowanie-keratynowe", {
  title: "Prostowanie keratynowe w Gdańsku | Privé Beauty & Hair",
  description: "Gładkie, proste włosy bez puszenia na tygodnie. Klasyczne i brazylijskie. Od 250 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/fryzjer/prostowanie-keratynowe" name="Prostowanie keratynowe" faq={KERATYNA.faq} price={KERATYNA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <HairPage t={KERATYNA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

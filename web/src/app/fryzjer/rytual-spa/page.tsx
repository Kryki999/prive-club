import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { HairPage } from "@/components/zabieg/HairPage";
import { SPA } from "@/data/fryzjer";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/fryzjer/rytual-spa", {
  title: "Rytuał SPA dla włosów w Gdańsku | Privé Beauty & Hair",
  description: "Peeling skóry głowy, maska w parze i masaż głowy. Rytuał SPA dla włosów w salonie w centrum Gdańska, od 250 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/fryzjer/rytual-spa" name="Rytuał SPA dla włosów" faq={SPA.faq} price={SPA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <HairPage t={SPA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

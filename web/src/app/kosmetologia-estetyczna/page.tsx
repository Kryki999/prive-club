import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { CategoryPage } from "@/components/zabieg/CategoryPage";
import { AESTHETIC } from "@/data/kategorie";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-estetyczna", {
  title: "Kosmetologia estetyczna w Gdańsku: stymulatory, osocze, mezoterapia, Dermapen 4.0 | Privé Beauty & Hair",
  description: "Zabiegi odbudowujące skórę w centrum Gdańska: stymulatory tkankowe, fibryna i osocze, mezoterapia, Dermapen 4.0, RF mikroigłowa, karboksyterapia i ScarINK.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-estetyczna" name="Kosmetologia estetyczna" service={false} />
      <Nav base="/" />
      <main className="tp">
        <CategoryPage c={AESTHETIC} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

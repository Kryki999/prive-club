import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { CategoryPage } from "@/components/zabieg/CategoryPage";
import { MODELING } from "@/data/kategorie";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/modelowanie-sylwetki", {
  title: "Modelowanie sylwetki w Gdańsku: fala uderzeniowa, endermologia, karboksyterapia | Privé Beauty & Hair",
  description: "Zabiegi na cellulit i ujędrnienie ciała w centrum Gdańska: fala uderzeniowa BTL X-Wave i Storz Medical, endermologia Cavi Lipo DEX i LPG Alliance, karboksyterapia.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/modelowanie-sylwetki" name="Modelowanie sylwetki" service={false} />
      <Nav base="/" />
      <main className="tp">
        <CategoryPage c={MODELING} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

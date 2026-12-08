import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { CategoryPage } from "@/components/zabieg/CategoryPage";
import { MEN } from "@/data/kategorie";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/zabiegi-dla-panow", {
  title: "Zabiegi dla mężczyzn w Gdańsku: depilacja, skóra, sylwetka, włosy | Privé Beauty & Hair",
  description: "Kosmetologia dla panów w centrum Gdańska: depilacja laserowa, peelingi, stymulatory, lipoliza, endermologia, zabiegi na wypadanie włosów i strzyżenie męskie.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/zabiegi-dla-panow" name="Zabiegi dla mężczyzn" service={false} />
      <Nav base="/" />
      <main className="tp">
        <CategoryPage c={MEN} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

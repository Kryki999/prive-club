import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { CategoryPage } from "@/components/zabieg/CategoryPage";
import { HAIRLOSS } from "@/data/kategorie";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/leczenie-wypadajacych-wlosow", {
  title: "Leczenie wypadających włosów w Gdańsku: Dr Cyj, mezoterapia, osocze, trychopigmentacja | Privé Beauty & Hair",
  description: "Zabiegi na wypadanie włosów w centrum Gdańska: Dr Cyj Hair Filler, mezoterapia, osocze i fibryna, Dermapen z egzosomami, karboksyterapia i trychopigmentacja.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/leczenie-wypadajacych-wlosow" name="Leczenie wypadających włosów" service={false} />
      <Nav base="/" />
      <main className="tp">
        <CategoryPage c={HAIRLOSS} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

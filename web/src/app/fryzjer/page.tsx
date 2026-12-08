import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { CategoryPage } from "@/components/zabieg/CategoryPage";
import { HAIRSALON } from "@/data/kategorie";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/fryzjer", {
  title: "Fryzjer w Gdańsku: koloryzacja, keratyna, przedłużanie włosów | Privé Beauty & Hair",
  description: "Salon fryzjerski w centrum Gdańska: strzyżenie, koloryzacja (balejaż, Air Touch, sombre), prostowanie keratynowe, przedłużanie i rekonstrukcja włosów. Strefa dla mężczyzn.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/fryzjer" name="Salon fryzjerski" service={false} />
      <Nav base="/" />
      <main className="tp">
        <CategoryPage c={HAIRSALON} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { HairPage } from "@/components/zabieg/HairPage";
import { KOLORYZACJA } from "@/data/fryzjer";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/fryzjer/koloryzacja", {
  title: "Koloryzacja włosów w Gdańsku | Privé Beauty & Hair",
  description: "Balejaż, sombre, Air Touch, jeden kolor i dekoloryzacja. Strzyżenie i modelowanie w cenie. Od 350 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/fryzjer/koloryzacja" name="Koloryzacja włosów" faq={KOLORYZACJA.faq} price={KOLORYZACJA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <HairPage t={KOLORYZACJA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

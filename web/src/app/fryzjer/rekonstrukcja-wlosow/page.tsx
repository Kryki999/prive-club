import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { HairPage } from "@/components/zabieg/HairPage";
import { REKONSTRUKCJA } from "@/data/fryzjer";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/fryzjer/rekonstrukcja-wlosow", {
  title: "Rekonstrukcja włosów w Gdańsku | Privé Beauty & Hair",
  description: "Odbudowa włosów po rozjaśnianiu i stylizacji. Efekt po pierwszej wizycie. Od 200 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/fryzjer/rekonstrukcja-wlosow" name="Rekonstrukcja włosów" faq={REKONSTRUKCJA.faq} price={REKONSTRUKCJA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <HairPage t={REKONSTRUKCJA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

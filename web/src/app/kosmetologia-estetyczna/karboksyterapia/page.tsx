import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { KARBO_TWARZ } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-estetyczna/karboksyterapia", {
  title: "Karboksyterapia twarzy w Gdańsku | Privé Beauty & Hair",
  description: "Karboksyterapia Julie: cienie pod oczami, wiotka skóra, wypadanie włosów. Od 220 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-estetyczna/karboksyterapia" name="Karboksyterapia twarzy" faq={KARBO_TWARZ.faq} price={KARBO_TWARZ.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={KARBO_TWARZ} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

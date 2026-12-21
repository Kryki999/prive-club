import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { FOTOODMLADZANIE } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/laseroterapia/fotoodmladzanie", {
  title: "Fotoodmładzanie w Gdańsku | Privé Beauty & Hair",
  description: "Fotoodmładzanie E-Light: wyrównany koloryt, mniej przebarwień i zaczerwienień, gładsza skóra. Twarz, szyja, dekolt, od 499 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/laseroterapia/fotoodmladzanie" name="Fotoodmładzanie" faq={FOTOODMLADZANIE.faq} price={FOTOODMLADZANIE.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={FOTOODMLADZANIE} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { MANGOPEEL } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/peelingi-chemiczne/mangopeel", {
  title: "MangoPeel DermaQuest w Gdańsku | Privé Beauty & Hair",
  description: "Rozświetlający peeling z mango: szara cera, przebarwienia, koloryt. Od 350 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/peelingi-chemiczne/mangopeel" name="MangoPeel DermaQuest" faq={MANGOPEEL.faq} price={MANGOPEEL.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={MANGOPEEL} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

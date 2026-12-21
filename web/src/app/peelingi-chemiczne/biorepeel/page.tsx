import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { BIOREPEEL } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/peelingi-chemiczne/biorepeel", {
  title: "BioRePeel w Gdańsku | Privé Beauty & Hair",
  description: "Dwufazowy peeling BioRePeel, także z mikronakłuwaniem: trądzik, pory, przebarwienia. Od 320 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/peelingi-chemiczne/biorepeel" name="BioRePeel" faq={BIOREPEEL.faq} price={BIOREPEEL.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={BIOREPEEL} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { ENDERMOLIFT } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna/endermolift", {
  title: "Endermolift LPG w Gdańsku | Privé Beauty & Hair",
  description: "Lifting twarzy bez igieł urządzeniem LPG Alliance. Jędrność i owal. Od 250 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna/endermolift" name="Endermolift LPG" faq={ENDERMOLIFT.faq} price={ENDERMOLIFT.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={ENDERMOLIFT} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

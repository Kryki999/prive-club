import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { NEOLIFT } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna/neolift", {
  title: "NeoLift Fusion Therapy w Gdańsku | Privé Beauty & Hair",
  description: "Lifting bez igieł dla skóry dojrzałej: jędrność, owal, zmarszczki. 450 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna/neolift" name="NeoLift Fusion Therapy" faq={NEOLIFT.faq} price={NEOLIFT.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={NEOLIFT} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

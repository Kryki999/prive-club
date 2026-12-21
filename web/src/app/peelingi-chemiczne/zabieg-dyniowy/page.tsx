import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { DYNIA } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/peelingi-chemiczne/zabieg-dyniowy", {
  title: "Zabieg dyniowy DermaQuest w Gdańsku | Privé Beauty & Hair",
  description: "Enzymatyczny peeling z dyni: odżywia, nawilża i rozświetla skórę. Od 350 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/peelingi-chemiczne/zabieg-dyniowy" name="Zabieg dyniowy DermaQuest" faq={DYNIA.faq} price={DYNIA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={DYNIA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

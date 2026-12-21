import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { AZELAIC } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/peelingi-chemiczne/azelaicpeel", {
  title: "AzelaicPeel DermaQuest w Gdańsku | Privé Beauty & Hair",
  description: "Peeling z kwasem azelainowym na trądzik, trądzik różowaty i cerę tłustą. Od 350 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/peelingi-chemiczne/azelaicpeel" name="AzelaicPeel DermaQuest" faq={AZELAIC.faq} price={AZELAIC.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={AZELAIC} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

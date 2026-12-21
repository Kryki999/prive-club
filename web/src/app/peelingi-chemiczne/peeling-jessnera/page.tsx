import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { JESSNER } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/peelingi-chemiczne/peeling-jessnera", {
  title: "Peeling Jessnera w Gdańsku | Privé Beauty & Hair",
  description: "Peeling Jessnera na trądzik, blizny i przebarwienia. Twarz, dekolt i plecy. Od 400 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/peelingi-chemiczne/peeling-jessnera" name="Peeling Jessnera" faq={JESSNER.faq} price={JESSNER.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={JESSNER} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

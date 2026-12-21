import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { PCASKIN } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/peelingi-chemiczne/pca-skin", {
  title: "Peelingi PCA Skin w Gdańsku | Privé Beauty & Hair",
  description: "Peelingi PCA Skin dobrane do trądziku, przebarwień, blizn i starzenia. Od 350 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/peelingi-chemiczne/pca-skin" name="Peelingi PCA Skin" faq={PCASKIN.faq} price={PCASKIN.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={PCASKIN} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

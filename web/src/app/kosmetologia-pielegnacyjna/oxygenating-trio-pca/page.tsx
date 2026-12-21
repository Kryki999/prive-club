import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { OXY_TRIO } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna/oxygenating-trio-pca", {
  title: "Oxygenating Trio PCA w Gdańsku | Privé Beauty & Hair",
  description: "Dotleniający zabieg PCA Skin na szarą, zmęczoną cerę. Od 350 zł, pakiety do −15%.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna/oxygenating-trio-pca" name="Oxygenating Trio PCA" faq={OXY_TRIO.faq} price={OXY_TRIO.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={OXY_TRIO} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

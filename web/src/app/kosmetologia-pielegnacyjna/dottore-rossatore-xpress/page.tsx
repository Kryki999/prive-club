import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { DOTTORE_ROSSATORE } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna/dottore-rossatore-xpress", {
  title: "Dottore Rossatore Xpress w Gdańsku | Privé Beauty & Hair",
  description: "Zabieg na cerę naczyniową i rumień. Wycisza zaczerwienienia. Od 350 zł, pakiety do −15%.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna/dottore-rossatore-xpress" name="Dottore Rossatore Xpress" faq={DOTTORE_ROSSATORE.faq} price={DOTTORE_ROSSATORE.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={DOTTORE_ROSSATORE} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

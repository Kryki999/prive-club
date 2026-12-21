import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { PRZEBARWIENIA } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/laseroterapia/usuwanie-przebarwien", {
  title: "Usuwanie przebarwień laserem w Gdańsku | Privé Beauty & Hair",
  description: "Laserowe usuwanie przebarwień E-Light: plamy posłoneczne, potrądzikowe i hormonalne. Twarz, dłonie, dekolt, od 199 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/laseroterapia/usuwanie-przebarwien" name="Usuwanie przebarwień laserem" faq={PRZEBARWIENIA.faq} price={PRZEBARWIENIA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={PRZEBARWIENIA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

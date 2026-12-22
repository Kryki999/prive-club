import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { STORZ_TWARZ } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna/storz-medical-twarz", {
  title: "Storz Medical na twarz w Gdańsku | Privé Beauty & Hair",
  description: "Fala akustyczna Storz Medical ujędrnia skórę twarzy i szyi, modeluje owal. Salon w centrum Gdańska, 250 zł. Umów konsultację.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna/storz-medical-twarz" name="Storz Medical na twarz" faq={STORZ_TWARZ.faq} price={STORZ_TWARZ.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={STORZ_TWARZ} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

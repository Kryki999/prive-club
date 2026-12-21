import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { RF } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-estetyczna/radiofrekwencja-mikroiglowa", {
  title: "RF mikroigłowa w Gdańsku | Privé Beauty & Hair",
  description: "Radiofrekwencja mikroigłowa: napięcie skóry, zmarszczki, pory, blizny i rozstępy. Twarz od 799 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-estetyczna/radiofrekwencja-mikroiglowa" name="RF mikroigłowa" faq={RF.faq} price={RF.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={RF} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

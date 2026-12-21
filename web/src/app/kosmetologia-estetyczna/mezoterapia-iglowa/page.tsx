import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { MEZO } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-estetyczna/mezoterapia-iglowa", {
  title: "Mezoterapia igłowa w Gdańsku | Privé Beauty & Hair",
  description: "Mezoterapia igłowa ręcznie lub Vital Injectorem: nawilżenie twarzy, szyi, dekoltu i skóry głowy. Od 350 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-estetyczna/mezoterapia-iglowa" name="Mezoterapia igłowa" faq={MEZO.faq} price={MEZO.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={MEZO} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

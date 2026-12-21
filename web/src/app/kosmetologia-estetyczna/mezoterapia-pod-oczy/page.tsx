import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { OCZY } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-estetyczna/mezoterapia-pod-oczy", {
  title: "Mezoterapia pod oczy w Gdańsku | Privé Beauty & Hair",
  description: "Mezoterapia pod oczy na cienie i kurze łapki: Vitaran, Sunekos 200 lub RRS Eyes. Od 350 zł, pakiety 3 i 5 zabiegów.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-estetyczna/mezoterapia-pod-oczy" name="Mezoterapia pod oczy" faq={OCZY.faq} price={OCZY.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={OCZY} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

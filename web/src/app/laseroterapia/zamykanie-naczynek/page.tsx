import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { NACZYNKA } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/laseroterapia/zamykanie-naczynek", {
  title: "Laserowe zamykanie naczynek w Gdańsku | Privé Beauty & Hair",
  description: "Pajączki, rumień i trądzik różowaty. Zamykanie naczynek światłem IPL po diagnozie skóry, w centrum Gdańska.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/laseroterapia/zamykanie-naczynek" name="Laserowe zamykanie naczynek" faq={NACZYNKA.faq} price={NACZYNKA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={NACZYNKA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

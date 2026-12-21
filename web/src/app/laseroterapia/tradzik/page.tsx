import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { TRADZIK } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/laseroterapia/tradzik", {
  title: "Laserowe leczenie trądziku i trądziku różowatego w Gdańsku | Privé Beauty & Hair",
  description: "Zabieg E-Light na trądzik pospolity i różowaty: mniej zmian zapalnych i rumienia. Twarz, dekolt, plecy, od 199 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/laseroterapia/tradzik" name="Laserowe leczenie trądziku i trądziku różowatego" faq={TRADZIK.faq} price={TRADZIK.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={TRADZIK} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

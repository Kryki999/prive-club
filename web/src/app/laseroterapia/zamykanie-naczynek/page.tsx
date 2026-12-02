import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { NACZYNKA } from "@/data/zabiegi";

/* PROTOTYP szablonu podstrony zabiegu — ukryty przed Google do czasu zatwierdzenia treści przez salon. */
export const metadata = {
  title: "Laserowe zamykanie naczynek w Gdańsku | Privé Beauty & Hair",
  description: "Pajączki, rumień i trądzik różowaty. Zamykanie naczynek światłem IPL po diagnozie skóry, w centrum Gdańska.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <IconSprite />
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

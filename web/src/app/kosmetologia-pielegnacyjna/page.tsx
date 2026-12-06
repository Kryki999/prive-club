import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { CategoryPage } from "@/components/zabieg/CategoryPage";
import { CARE } from "@/data/kategorie";

/* PROTOTYP strony działu — ukryty przed Google do czasu zatwierdzenia treści przez salon. */
export const metadata = {
  title: "Kosmetologia pielęgnacyjna i peelingi chemiczne w Gdańsku | Privé Beauty & Hair",
  description: "Oczyszczanie, oxybrazja, masaż Kobido, Dottore, NeoLift i peelingi chemiczne: BioRePeel, PRX-T33, PQAge, DermaQuest. Centrum Gdańska.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <IconSprite />
      <Nav base="/" />
      <main className="tp">
        <CategoryPage c={CARE} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

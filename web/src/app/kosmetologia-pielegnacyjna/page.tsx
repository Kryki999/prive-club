import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { CategoryPage } from "@/components/zabieg/CategoryPage";
import { CARE } from "@/data/kategorie";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna", {
  title: "Kosmetologia pielęgnacyjna i peelingi w Gdańsku | Privé Beauty & Hair",
  description: "Oczyszczanie, oxybrazja, masaż Kobido, Dottore, NeoLift i peelingi chemiczne: BioRePeel, PRX-T33, PQAge, DermaQuest. Centrum Gdańska.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna" name="Kosmetologia pielęgnacyjna i peelingi" service={false} faq={CARE.faq} />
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

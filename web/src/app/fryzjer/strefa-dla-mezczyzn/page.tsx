import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { HairPage } from "@/components/zabieg/HairPage";
import { STREFA_MESKA } from "@/data/fryzjer";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/fryzjer/strefa-dla-mezczyzn", {
  title: "Fryzjer męski w Gdańsku | Privé Beauty & Hair",
  description: "Fryzjer męski w centrum Gdańska: fade, undercut, odsiwianie i trwała męska. Strzyżenie od 60 zł, rezerwacja online w Booksy.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/fryzjer/strefa-dla-mezczyzn" name="Fryzjer męski" faq={STREFA_MESKA.faq} price={STREFA_MESKA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <HairPage t={STREFA_MESKA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

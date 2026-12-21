import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { DERMAPEN } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-estetyczna/dermapen", {
  title: "Dermapen 4.0 w Gdańsku | Privé Beauty & Hair",
  description: "Mikronakłuwanie Dermapen 4.0 na pory, ślady po trądziku, zmarszczki i rozstępy. Twarz od 799 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-estetyczna/dermapen" name="Dermapen 4.0" faq={DERMAPEN.faq} price={DERMAPEN.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={DERMAPEN} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { HairPage } from "@/components/zabieg/HairPage";
import { TRUE_KERATIN } from "@/data/fryzjer";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/fryzjer/true-keratin", {
  title: "Terapia True Keratin w Gdańsku | Privé Beauty & Hair",
  description: "Wygładzenie puszących się włosów bez prostowania na blachę. Od 400 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/fryzjer/true-keratin" name="Terapia True Keratin" faq={TRUE_KERATIN.faq} price={TRUE_KERATIN.price.from} />
      <Nav base="/" />
      <main className="tp">
        <HairPage t={TRUE_KERATIN} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

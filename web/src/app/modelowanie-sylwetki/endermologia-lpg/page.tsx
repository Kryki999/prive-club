import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { LPG } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/modelowanie-sylwetki/endermologia-lpg", {
  title: "Endermologia LPG Alliance w Gdańsku | Privé Beauty & Hair",
  description: "Masaż podciśnieniowo-rolkowy LPG Alliance na cellulit, wiotką skórę i drenaż. Zabiegi 30–50 minut, od 220 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/modelowanie-sylwetki/endermologia-lpg" name="Endermologia LPG Alliance" faq={LPG.faq} price={LPG.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={LPG} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

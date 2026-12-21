import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { KARBO } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/modelowanie-sylwetki/karboksyterapia", {
  title: "Karboksyterapia ciała w Gdańsku | Privé Beauty & Hair",
  description: "Karboksyterapia ciała: medyczny CO₂ na cellulit, rozstępy i wiotką skórę. Brzuch, uda, pośladki, od 279 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/modelowanie-sylwetki/karboksyterapia" name="Karboksyterapia ciała" faq={KARBO.faq} price={KARBO.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={KARBO} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

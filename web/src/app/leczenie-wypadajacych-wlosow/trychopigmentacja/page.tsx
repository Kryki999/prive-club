import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { TRYCHOPIGMENTACJA } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/leczenie-wypadajacych-wlosow/trychopigmentacja", {
  title: "Trychopigmentacja w Gdańsku | Privé Beauty & Hair",
  description: "Mikropigmentacja skóry głowy: zagęszczenie, zakola, blizny po przeszczepie. Od 600 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/leczenie-wypadajacych-wlosow/trychopigmentacja" name="Trychopigmentacja" faq={TRYCHOPIGMENTACJA.faq} price={TRYCHOPIGMENTACJA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={TRYCHOPIGMENTACJA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

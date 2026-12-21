import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { LED } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna/terapia-swiatlem-led", {
  title: "Terapia światłem LED w Gdańsku | Privé Beauty & Hair",
  description: "Światło czerwone, niebieskie i zielone: regeneracja, trądzik, koloryt. 150 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna/terapia-swiatlem-led" name="Terapia światłem LED" faq={LED.faq} price={LED.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={LED} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

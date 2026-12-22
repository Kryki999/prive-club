import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { LIPOLIZA } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-estetyczna/lipoliza-iniekcyjna", {
  title: "Lipoliza iniekcyjna w Gdańsku | Privé Beauty & Hair",
  description: "Lipoliza podbródka, brzucha, ud i pośladków bez skalpela. Zabieg w salonie w centrum Gdańska, od 350 zł. Umów konsultację.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-estetyczna/lipoliza-iniekcyjna" name="Lipoliza iniekcyjna" faq={LIPOLIZA.faq} price={LIPOLIZA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={LIPOLIZA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

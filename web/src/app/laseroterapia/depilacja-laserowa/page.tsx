import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { DEPILACJA } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/laseroterapia/depilacja-laserowa", {
  title: "Depilacja laserowa SHR w Gdańsku | Privé Beauty & Hair",
  description: "Depilacja SHR Epil Motion dla kobiet i mężczyzn w centrum Gdańska. Prawie bezboleśnie, pakiety 6–24 zabiegów, od 199 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/laseroterapia/depilacja-laserowa" name="Depilacja laserowa SHR" faq={DEPILACJA.faq} price={DEPILACJA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={DEPILACJA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

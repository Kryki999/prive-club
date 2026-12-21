import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { TROPOKOLAGEN } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-estetyczna/tropokolagen-guna", {
  title: "Tropokolagen Guna w Gdańsku | Privé Beauty & Hair",
  description: "Kolagen typu I w ampułkach na cienką skórę i drobne zmarszczki. Od 400 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-estetyczna/tropokolagen-guna" name="Tropokolagen Guna" faq={TROPOKOLAGEN.faq} price={TROPOKOLAGEN.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={TROPOKOLAGEN} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { STYMULATORY } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-estetyczna/stymulatory-tkankowe", {
  title: "Stymulatory tkankowe w Gdańsku | Privé Beauty & Hair",
  description: "Profhilo, Sunekos, Nucleofill: jędrniejsza i gęstsza skóra bez zmiany rysów. Od 650 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-estetyczna/stymulatory-tkankowe" name="Stymulatory tkankowe" faq={STYMULATORY.faq} price={STYMULATORY.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={STYMULATORY} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

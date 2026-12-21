import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { KAWITACJA } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna/peeling-kawitacyjny", {
  title: "Peeling kawitacyjny w Gdańsku | Privé Beauty & Hair",
  description: "Oczyszczanie skóry ultradźwiękami: pory, sebum, blask. Delikatny i bezbolesny. Od 220 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna/peeling-kawitacyjny" name="Peeling kawitacyjny" faq={KAWITACJA.faq} price={KAWITACJA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={KAWITACJA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

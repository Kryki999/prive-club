import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { OSOCZE } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-estetyczna/osocze-i-fibryna", {
  title: "Osocze i fibryna w Gdańsku | Privé Beauty & Hair",
  description: "Osocze PRP i fibryna PRF z Twojej krwi: regeneracja skóry twarzy, okolic oczu i skóry głowy. Od 599 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-estetyczna/osocze-i-fibryna" name="Osocze i fibryna" faq={OSOCZE.faq} price={OSOCZE.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={OSOCZE} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

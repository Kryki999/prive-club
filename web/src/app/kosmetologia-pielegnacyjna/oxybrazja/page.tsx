import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { OXYBRAZJA } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna/oxybrazja", {
  title: "Oxybrazja w Gdańsku | Privé Beauty & Hair",
  description: "Oczyszczanie solą fizjologiczną i tlenem: pory, szara cera, blask. Bez przerwy w zajęciach. Od 220 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna/oxybrazja" name="Oxybrazja" faq={OXYBRAZJA.faq} price={OXYBRAZJA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={OXYBRAZJA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { MANGOLIFT } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/peelingi-chemiczne/mangolift", {
  title: "MangoLift Collagen Therapy w Gdańsku | Privé Beauty & Hair",
  description: "MangoLift, zabieg DermaQuest z mango i witaminą C: jędrność i blask skóry. Salon w centrum Gdańska, od 350 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/peelingi-chemiczne/mangolift" name="MangoLift Collagen Therapy" faq={MANGOLIFT.faq} price={MANGOLIFT.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={MANGOLIFT} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

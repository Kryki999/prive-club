import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { HairPage } from "@/components/zabieg/HairPage";
import { PRZEDLUZANIE } from "@/data/fryzjer";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/fryzjer/przedluzanie-wlosow", {
  title: "Przedłużanie włosów w Gdańsku | Privé Beauty & Hair",
  description: "Taśmy, keratyna i nano ringi. Pasma z naturalnych włosów dobrane do Twoich.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/fryzjer/przedluzanie-wlosow" name="Przedłużanie włosów" faq={PRZEDLUZANIE.faq} price={PRZEDLUZANIE.price.from} />
      <Nav base="/" />
      <main className="tp">
        <HairPage t={PRZEDLUZANIE} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

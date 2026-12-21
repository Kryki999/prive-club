import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { DR_CYJ } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/leczenie-wypadajacych-wlosow/dr-cyj", {
  title: "Dr Cyj Hair Filler z LED w Gdańsku | Privé Beauty & Hair",
  description: "Kuracja na wypadanie włosów: peptydy i kwas hialuronowy w skórę głowy oraz lampa LED.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/leczenie-wypadajacych-wlosow/dr-cyj" name="Dr Cyj Hair Filler z LED" faq={DR_CYJ.faq} price={DR_CYJ.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={DR_CYJ} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

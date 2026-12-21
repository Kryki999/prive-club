import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { MASAZ_TWARZY } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna/masaz-twarzy", {
  title: "Masaż twarzy w Gdańsku | Privé Beauty & Hair",
  description: "Relaksujący masaż twarzy, szyi i dekoltu z maską. Mniej obrzęków, więcej blasku. 200 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna/masaz-twarzy" name="Masaż twarzy" faq={MASAZ_TWARZY.faq} price={MASAZ_TWARZY.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={MASAZ_TWARZY} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

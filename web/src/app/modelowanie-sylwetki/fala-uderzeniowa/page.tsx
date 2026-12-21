import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { FALA } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/modelowanie-sylwetki/fala-uderzeniowa", {
  title: "Fala uderzeniowa BTL X-Wave i Storz Medical w Gdańsku | Privé Beauty & Hair",
  description: "Fala uderzeniowa na cellulit i wiotką skórę: BTL X-Wave i Storz Medical. Brzuch, uda, pośladki, ramiona, od 299 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/modelowanie-sylwetki/fala-uderzeniowa" name="Fala uderzeniowa BTL X-Wave i Storz Medical" faq={FALA.faq} price={FALA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={FALA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

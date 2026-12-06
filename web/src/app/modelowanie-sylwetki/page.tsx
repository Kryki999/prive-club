import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { CategoryPage } from "@/components/zabieg/CategoryPage";
import { MODELING } from "@/data/kategorie";

/* PROTOTYP strony działu — ukryty przed Google do czasu zatwierdzenia treści przez salon. */
export const metadata = {
  title: "Modelowanie sylwetki w Gdańsku: fala uderzeniowa, endermologia, karboksyterapia | Privé Beauty & Hair",
  description: "Zabiegi na cellulit i ujędrnienie ciała w centrum Gdańska: fala uderzeniowa BTL X-Wave i Storz Medical, endermologia Cavi Lipo DEX i LPG Alliance, karboksyterapia.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <IconSprite />
      <Nav base="/" />
      <main className="tp">
        <CategoryPage c={MODELING} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

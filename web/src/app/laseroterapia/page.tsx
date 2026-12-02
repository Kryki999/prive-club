import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { CategoryPage } from "@/components/zabieg/CategoryPage";
import { LASER } from "@/data/kategorie";

/* PROTOTYP strony działu — ukryty przed Google do czasu zatwierdzenia treści przez salon. */
export const metadata = {
  title: "Laseroterapia w Gdańsku: naczynka, przebarwienia, trądzik, depilacja | Privé Beauty & Hair",
  description: "Zabiegi światłem E-Light IPL+RF i depilacja SHR w centrum Gdańska. Prawie bezboleśnie, bez rekonwalescencji, od 199 zł.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <IconSprite />
      <Nav base="/" />
      <main className="tp">
        <CategoryPage c={LASER} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

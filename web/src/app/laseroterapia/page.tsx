import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { CategoryPage } from "@/components/zabieg/CategoryPage";
import { LASER } from "@/data/kategorie";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/laseroterapia", {
  title: "Laseroterapia w Gdańsku: naczynka, przebarwienia, trądzik, depilacja | Privé Beauty & Hair",
  description: "Zabiegi światłem E-Light IPL+RF i depilacja SHR w centrum Gdańska. Prawie bezboleśnie, bez rekonwalescencji, od 199 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/laseroterapia" name="Laseroterapia" service={false} />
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

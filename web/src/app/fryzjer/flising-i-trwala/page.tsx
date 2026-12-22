import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { HairPage } from "@/components/zabieg/HairPage";
import { TRWALA } from "@/data/fryzjer";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/fryzjer/flising-i-trwala", {
  title: "Flising i trwała ondulacja w Gdańsku | Privé Beauty & Hair",
  description: "Loki i fale na kilka tygodni, dla kobiet i mężczyzn. Flising i trwała ondulacja w salonie w centrum Gdańska, od 400 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/fryzjer/flising-i-trwala" name="Flising i trwała ondulacja" faq={TRWALA.faq} price={TRWALA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <HairPage t={TRWALA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

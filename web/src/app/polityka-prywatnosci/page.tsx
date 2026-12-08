import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { LegalPage } from "@/components/LegalPage";
import { PRIVACY } from "@/data/legal";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/polityka-prywatnosci", {
  title: "Polityka prywatności | Privé Beauty & Hair",
  description: "Jak salon Privé Beauty & Hair przetwarza dane osobowe i pliki cookies.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/polityka-prywatnosci" name="Polityka prywatności" service={false} />
      <Nav base="/" />
      <main className="tp" data-book-generic=""><LegalPage d={PRIVACY} /></main>
      <Footer base="/" />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { LegalPage } from "@/components/LegalPage";
import { SALON_RULES } from "@/data/legal";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/regulamin", {
  title: "Regulamin salonu | Privé Beauty & Hair",
  description: "Zasady korzystania z usług salonu Privé Beauty & Hair w Gdańsku: rezerwacje, odwołanie wizyty, płatności, reklamacje i pakiety.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/regulamin" name="Regulamin salonu" service={false} />
      <Nav base="/" />
      <main className="tp" data-book-generic=""><LegalPage d={SALON_RULES} /></main>
      <Footer base="/" />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { LegalPage } from "@/components/LegalPage";
import { SITE_RULES } from "@/data/legal";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/regulamin-strony", {
  title: "Regulamin strony | Privé Beauty & Hair",
  description: "Zasady korzystania ze strony prive-club.pl i formularza konsultacji.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/regulamin-strony" name="Regulamin strony" service={false} />
      <Nav base="/" />
      <main className="tp" data-book-generic=""><LegalPage d={SITE_RULES} /></main>
      <Footer base="/" />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

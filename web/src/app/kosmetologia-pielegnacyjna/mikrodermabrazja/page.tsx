import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { TreatmentPage } from "@/components/zabieg/TreatmentPage";
import { MIKRODERMABRAZJA } from "@/data/zabiegi";
import { PageLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kosmetologia-pielegnacyjna/mikrodermabrazja", {
  title: "Mikrodermabrazja w Gdańsku | Privé Beauty & Hair",
  description: "Peeling diamentowy: gładka skóra, węższe pory, mniej śladów po trądziku. Od 220 zł.",
});

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/kosmetologia-pielegnacyjna/mikrodermabrazja" name="Mikrodermabrazja" faq={MIKRODERMABRAZJA.faq} price={MIKRODERMABRAZJA.price.from} />
      <Nav base="/" />
      <main className="tp">
        <TreatmentPage t={MIKRODERMABRAZJA} />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

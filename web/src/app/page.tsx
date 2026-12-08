import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Hero } from "@/components/home/Hero";
import { ReelRail } from "@/components/home/ReelRail";
// OfferStack (nachodzące panele działów) — odłożony na później, komponent zostaje w projekcie bez zmian
import { SayScene as Offer } from "@/components/home/SayScene";
import { Flagship } from "@/components/home/Flagship";
import { Hair } from "@/components/home/Hair";
import { VisitSteps } from "@/components/home/VisitSteps";
import { BodyMapSection } from "@/components/home/BodyMapSection";
import { Opinions } from "@/components/home/Opinions";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { Videos } from "@/components/home/Videos";
import { Expert } from "@/components/home/Expert";
import { Faq } from "@/components/home/Faq";
import { Location } from "@/components/home/Location";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { SalonLd } from "@/components/Ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/", {
  title: "Privé Beauty & Hair | Kosmetologia, laseroterapia i fryzjer w Gdańsku",
  description: "Salon kosmetologii i fryzjer w centrum Gdańska. Laseroterapia, kosmetologia estetyczna, modelowanie sylwetki i włosy. Zabiegi dobieramy po diagnozie skóry.",
});

export default function Home() {
  return (
    <>
      <IconSprite />
      <SalonLd />
      <Nav />
      <main>
        <Hero />
        <ReelRail />
        <Offer />
        <Flagship />
        <Hair />
        <BodyMapSection />
        <VisitSteps />
        <BeforeAfter />
        <Videos />
        <Opinions />
        <Expert />
        <Location />
        <Faq />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

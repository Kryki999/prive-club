import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Hero } from "@/components/home/Hero";
import { ReelRail } from "@/components/home/ReelRail";
import { SayScene } from "@/components/home/SayScene";
import { Worlds } from "@/components/home/Worlds";
import { OfferStack } from "@/components/home/OfferStack";
import { BodyMapSection } from "@/components/home/BodyMapSection";
import { Opinions } from "@/components/home/Opinions";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { Videos } from "@/components/home/Videos";
import { Expert } from "@/components/home/Expert";
import { Academy } from "@/components/home/Academy";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";

export default function Home() {
  return (
    <>
      <IconSprite />
      <Nav />
      <main>
        <Hero />
        <ReelRail />
        <SayScene />
        <Worlds />
        <OfferStack />
        <BodyMapSection />
        <Opinions />
        <BeforeAfter />
        <Videos />
        <Expert />
        <Academy />
        <Final />
      </main>
      <Footer />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

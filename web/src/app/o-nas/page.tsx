import Image from "next/image";
import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { VisitSteps } from "@/components/home/VisitSteps";
import { Opinions } from "@/components/home/Opinions";
import { Ld, PageLd } from "@/components/Ld";
import { FOUNDER, GEAR, SALON, SALON_FACTS, TEAM } from "@/data/salon";
import { NAV } from "@/data/nav";
import { SITE } from "@/lib/seo";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/o-nas", {
  title: "O nas: zespół i salon od 2012 roku w Gdańsku | Privé Beauty & Hair",
  description: "Poznaj salon Privé Beauty & Hair: od 2012 roku w centrum Gdańska, 300 m², kosmetolożki, fryzjerki i sprzęt renomowanych marek. Salon prowadzi Anastazja Brusnitsena.",
});

const Arrow = () => <svg className="ct-go" aria-hidden="true"><use href="#i-arrow" /></svg>;
const CREW = TEAM.filter((m) => m !== FOUNDER);

/* osoba założycielki dla Google: łączy ją z salonem */
const PERSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: FOUNDER.name,
  jobTitle: "Założycielka, kosmetolog i linergistka",
  image: SITE + FOUNDER.img,
  worksFor: { "@id": `${SITE}/#salon` },
  sameAs: ["https://permanentny-anastazja.pl/"],
};

export default function Page() {
  return (
    <>
      <IconSprite />
      <PageLd path="/o-nas" name="O nas" service={false} />
      <Ld data={PERSON_LD} />
      <Nav base="/" />
      <main className="tp" data-book-generic="">
        <section className="lc-hero on-hero">
          <div className="lc-hero__frame">
            <div className="lc-hero__media" data-media="hero"></div>
            <div className="lc-hero__in">
              <nav className="tp-crumb lc-hero__crumb" aria-label="Ścieżka"><a href="/">Strona główna</a><span aria-hidden="true">/</span><a href="/o-nas">O nas</a></nav>
              <h1 className="display lc-hero__t">Poznaj <em>Privé</em></h1>
              <p className="lc-hero__lead">Od 2012 roku w centrum Gdańska. Kosmetologia, laseroterapia, modelowanie sylwetki i fryzjerstwo pod jednym dachem, w salonie o powierzchni 300 m².</p>
              <div className="tp-hero__cta lc-hero__cta">
                <a className="btn btn-book" href="#kontakt" data-book="" data-book-src="Hero: O nas">Umów się <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
                <a className="tp-call lc-hero__call" href="#zespol"><span className="tp-call__ic"><svg><use href="#i-users" /></svg></span>Zespół</a>
              </div>
              <ul className="lc-hero__facts">
                <li><span>Od roku</span><b>2012</b></li>
                <li><span>Salon</span><b>300 m²</b></li>
                <li><span>Booksy</span><b>4,9 / 5</b></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="tp-sec">
          <div className="tp-in on-founder">
            <figure className="on-founder__ph">
              <Image src={FOUNDER.img} alt={`${FOUNDER.name}, założycielka salonu Privé Beauty & Hair`} fill sizes="(max-width: 900px) 100vw, 40vw" priority />
            </figure>
            <div className="on-founder__txt">
              <h2 className="h2 tp-h">Salon z <em>historią</em></h2>
              <p className="on-lead">Privé założyła Anastazja Brusnitsena. Prowadzi salon od 2012 roku i od początku pracuje według jednej zasady: najpierw diagnoza, potem zabieg.</p>
              <p>Anastazja jest kosmetologiem i linergistką. Jako certyfikowana trenerka makijażu permanentnego szkoli też inne specjalistki, stacjonarnie i online.</p>
              <p>Przez lata zbudowała zespół, w którym każda osoba ma swoją specjalizację. Dlatego zabieg wykonuje ta, która zna go najlepiej.</p>
              <ul className="on-facts">
                {SALON_FACTS.map((f) => <li key={f.k}><b>{f.v}</b><span>{f.k}</span></li>)}
              </ul>
              <a className="on-more" href="https://permanentny-anastazja.pl/szkolenia-stacjonarne/" target="_blank" rel="noopener">Szkolenia Anastazji <Arrow /></a>
            </div>
          </div>
        </section>

        <VisitSteps />

        <section className="tp-sec" id="zespol">
          <div className="tp-in">
            <div className="tp-head"><h2 className="h2 tp-h">Nasz <em>zespół</em></h2><p className="tp-sub">Kosmetolożki, fryzjerki i recepcja. Każda z nas zajmuje się tym, w czym jest najlepsza.</p></div>
            <div className="on-team">
              {CREW.map((m) => (
                <figure className="on-m" key={m.img}>
                  <span className="on-m__img"><Image src={m.img} alt={`${m.name}, ${m.role}, Privé Beauty & Hair`} fill sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 240px" style={m.pos ? { objectPosition: m.pos } : undefined} /></span>
                  <figcaption><b>{m.name}</b><span>{m.role}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="tp-sec">
          <div className="tp-in">
            <div className="tp-head"><h2 className="h2 tp-h">Na czym <em>pracujemy</em></h2><p className="tp-sub">Oryginalne urządzenia renomowanych marek. Kliknij, żeby zobaczyć zabieg, w którym pracuje dane urządzenie.</p></div>
            <ul className="on-gear">
              {GEAR.map((g) => <li key={g.name}><a href={g.href}><b>{g.name}</b><span>{g.what}</span><Arrow /></a></li>)}
            </ul>
          </div>
        </section>

        <Opinions />

        <section className="tp-sec">
          <div className="tp-in">
            <div className="tp-head"><h2 className="h2 tp-h">Co dla Ciebie <em>robimy</em></h2><p className="tp-sub">Siedem działów, a w każdym zabiegi dobierane po diagnozie. Zacznij od tego, z czym przychodzisz.</p></div>
            <ul className="nf__depts">
              {NAV.map((d) => <li key={d.href}><a href={d.href}><b>{d.name}</b><span>{d.top.slice(0, 3).map((t) => t.name).join(" · ")}</span><svg className="nf__go" aria-hidden="true"><use href="#i-arrow" /></svg></a></li>)}
            </ul>
            <p className="ct-company">Salon: {SALON.street}, {SALON.city} · <a href="/kontakt">Kontakt i dojazd</a></p>
          </div>
        </section>

        <Final />
      </main>
      <Footer base="/" />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

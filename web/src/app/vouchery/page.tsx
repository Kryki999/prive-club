import type { Metadata } from "next";
import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { Creator } from "@/components/vouchery/Creator";
import { PhysicalSet } from "@/components/vouchery/PhysicalSet";
import { VoucherCard } from "@/components/vouchery/VoucherCard";
import { THEMES } from "@/data/vouchery";
import { pageMeta } from "@/lib/seo";
import "@/styles/vouchery.css";

/* Wersja pokazowa do akceptacji salonu: bez linku w menu i ukryta przed Google, dopóki nie podłączymy płatności. */
export const metadata: Metadata = {
  ...pageMeta("/vouchery", {
    title: "Bon podarunkowy: kwota, zabieg lub zestaw | Privé Beauty & Hair",
    description: "Podaruj wizytę w Privé Beauty & Hair w Gdańsku. E-bon od ręki na e-mail albo elegancki bon w kopercie. Kwota, wybrany zabieg albo zestaw.",
  }),
  robots: { index: false, follow: false },
};


const FAQ = [
  { q: "Jak długo ważny jest bon?", a: "12 miesięcy od zakupu. Data ważności jest na bonie." },
  { q: "Czy bon kwotowy można wykorzystać na kilka wizyt?", a: "Tak. Kwota schodzi z bonu przy każdej wizycie, aż do jej wykorzystania. To dobre rozwiązanie na serię zabiegów." },
  { q: "Co jeśli wybrany zabieg nie będzie najlepszy dla obdarowanej osoby?", a: "Przed zabiegiem specjalistka ocenia skórę. Jeśli lepszy będzie inny zabieg o podobnej wartości, zamieni go na bonie." },
  { q: "Jak umówić wizytę z bonem?", a: "Jak zwykle: telefonicznie, w Booksy albo przez stronę. Przy rezerwacji wystarczy podać kod z bonu." },
];

export default function Page() {
  return (
    <>
      <IconSprite />
      <Nav base="/" />
      <main className="tp vk-page" data-book-generic="">
        <section className="vk-hero">
          <div className="tp-in vk-hero__in">
            <div>
              <nav className="tp-crumb" aria-label="Ścieżka"><a href="/">Strona główna</a><span aria-hidden="true">/</span><a href="/vouchery">Bony podarunkowe</a></nav>
              <h1 className="display vk-hero__t">Podaruj chwilę <em>dla siebie</em></h1>
              <p className="vk-hero__lead">Bon do Privé Beauty & Hair: na kwotę, wybrany zabieg albo zestaw. Jako e-bon od ręki albo w eleganckiej kopercie z torebką.</p>
              <a className="btn btn-primary" href="#kreator">Zacznij tworzyć bon <span className="btn__ic"><svg><use href="#i-arrow" /></svg></span></a>
              <ul className="vk-hero__steps" aria-label="Jak to działa">
                <li><span>1</span>Wybierz prezent</li>
                <li><span>2</span>Dodaj dedykację</li>
                <li><span>3</span>Wyślij albo odbierz</li>
              </ul>
            </div>
            <div className="vk-hero__img"><PhysicalSet withEbon={<VoucherCard d={{ theme: THEMES[2], isAmount: true, main: "500 zł", to: "Ania", from: "Kuba", message: "Czas tylko dla Ciebie" }} />} /></div>
          </div>
        </section>

        <section className="tp-sec vk-wiz" id="kreator" aria-label="Kreator bonu">
          <div className="tp-in">
            <Creator />
          </div>
        </section>

        <section className="tp-sec vk-last">
          <div className="tp-in">
            <div className="tp-head"><h2 className="h2 tp-h">Pytania o <em>bony</em></h2></div>
            <div className="vk-faq">
              {FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
            </div>
          </div>
        </section>
      </main>
      <Footer base="/" />
      <Overlays />
      <ConfiguratorModal />
      <SiteRuntime />
    </>
  );
}

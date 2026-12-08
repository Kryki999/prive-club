import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { NAV } from "@/data/nav";

/* Strona 404: zły adres albo stary link bez odpowiednika. Zamiast ślepego zaułka: działy z liczbą zabiegów i zapis. */
export const metadata = { title: "Nie ma takiej strony | Privé Beauty & Hair", robots: { index: false, follow: true } };

function plural(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const d = n % 10, h = n % 100;
  return d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many;
}

export default function NotFound() {
  return (
    <>
      <IconSprite />
      <Nav base="/" />
      <main className="tp" data-book-generic="">
        <section className="nf">
          <div className="container nf__in">
            <p className="nf__code" aria-hidden="true">404</p>
            <h1 className="display nf__t">Tej strony <em>nie ma</em></h1>
            <p className="nf__lead">Adres mógł się zmienić przy przebudowie strony. Wybierz dział poniżej albo umów się, a zabieg dobierzemy razem.</p>
            <div className="nf__cta">
              <a className="btn btn-book" href="/#kontakt" data-book="" data-book-src="Strona 404">Umów się <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
              <a className="nf__home" href="/">Strona główna</a>
            </div>
            <ul className="nf__depts">
              {NAV.map((d) => (
                <li key={d.href}>
                  <a href={d.href}>
                    <b>{d.name}</b>
                    <span>{d.items.length} {d.href === "/fryzjer" ? plural(d.items.length, "usługa", "usługi", "usług") : plural(d.items.length, "zabieg", "zabiegi", "zabiegów")}</span>
                    <svg className="nf__go" aria-hidden="true"><use href="#i-arrow" /></svg>
                  </a>
                </li>
              ))}
            </ul>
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

import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Nav } from "@/components/home/Nav";
import { Final } from "@/components/home/Final";
import { Footer } from "@/components/home/Footer";
import { Overlays } from "@/components/home/Overlays";
import { ConfiguratorModal } from "@/components/home/ConfiguratorModal";
import { HoursLive, OpenNow } from "@/components/contact/HoursLive";
import { MapLoad } from "@/components/contact/MapLoad";
import { PageLd, SalonLd } from "@/components/Ld";
import { SALON } from "@/data/salon";
import { COMPANY } from "@/data/legal";
import { OFFER } from "@/lib/lead";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/kontakt", {
  title: "Kontakt: salon w centrum Gdańska, ul. Rajska 1 | Privé Beauty & Hair",
  description: "Adres, godziny otwarcia, telefon i dojazd do salonu Privé Beauty & Hair przy ul. Rajskiej 1 w Gdańsku. Zadzwoń, zostaw numer albo zarezerwuj w Booksy.",
});

const Arrow = () => <svg className="ct-go" aria-hidden="true"><use href="#i-arrow" /></svg>;

export default function Page() {
  return (
    <>
      <IconSprite />
      <SalonLd />
      <PageLd path="/kontakt" name="Kontakt" service={false} />
      <Nav base="/" />
      <main className="tp" data-book-generic="">
        <section className="lc-hero ct-hero">
          <div className="lc-hero__frame">
            <div className="lc-hero__media" data-media="say"></div>
            <div className="lc-hero__in">
              <nav className="tp-crumb lc-hero__crumb" aria-label="Ścieżka"><a href="/">Strona główna</a><span aria-hidden="true">/</span><a href="/kontakt">Kontakt</a></nav>
              <h1 className="display lc-hero__t">Odwiedź nas w <em>Gdańsku</em></h1>
              <p className="lc-hero__lead">Salon jest w centrum miasta, przy ul. Rajskiej 1, obok Galerii Madison i kilka minut pieszo od dworca Gdańsk Główny.</p>
              <div className="tp-hero__cta lc-hero__cta">
                <a className="btn btn-book" href="#kontakt" data-book="" data-book-src="Hero: Kontakt">Umów się <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
                <a className="tp-call lc-hero__call" href={SALON.phones[0].href}><span className="tp-call__ic"><svg><use href="#i-phone" /></svg></span>Zadzwoń</a>
              </div>
              <ul className="lc-hero__facts">
                <li><span>Adres</span><b>{SALON.street}</b></li>
                <li><span>Pon.–pt.</span><b>8:00–20:00</b></li>
                <li><span>Sobota</span><b>8:00–16:00</b></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="tp-sec">
          <div className="tp-in">
            <div className="tp-head"><h2 className="h2 tp-h">Wybierz, jak <em>wolisz</em></h2><p className="tp-sub">Każda z trzech dróg kończy się wizytą. Wybierz tę, która jest dla Ciebie najwygodniejsza.</p></div>
            <div className="ct-ways" data-book-src="Kontakt: sposoby umówienia">
              <article className="ct-way">
                <span className="ct-way__ic" aria-hidden="true"><svg><use href="#i-phone" /></svg></span>
                <h3>Zadzwoń</h3>
                <p>Recepcja odbiera w godzinach pracy salonu i od razu zaproponuje termin.</p>
                <OpenNow />
                <div className="ct-way__links">{SALON.phones.map((p) => <a key={p.href} href={p.href}>{p.label} <Arrow /></a>)}</div>
              </article>
              <article className="ct-way">
                <span className="ct-way__ic" aria-hidden="true"><svg><use href="#i-chat" /></svg></span>
                <h3>{OFFER.title}</h3>
                <p>Zostaw numer. Oddzwonimy, doradzimy zabieg i dobierzemy termin. Nie musisz wiedzieć, czego potrzebujesz.</p>
                <div className="ct-way__links"><a className="btn btn-book" href="#kontakt" data-book="form" data-book-what="Nie wiem jeszcze, chcę porady">Zostaw numer <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a></div>
              </article>
              <article className="ct-way">
                <span className="ct-way__ic" aria-hidden="true"><svg><use href="#i-cal" /></svg></span>
                <h3>Zarezerwuj w Booksy</h3>
                <p>Wolne terminy widzisz na bieżąco i rezerwujesz o każdej porze, także w nocy.</p>
                <p className="ct-way__rate"><b>4,9</b> / 5 z ponad 2 100 opinii</p>
                <div className="ct-way__links"><a href={SALON.booksy} target="_blank" rel="noopener">Otwórz Booksy <Arrow /></a></div>
              </article>
            </div>
          </div>
        </section>

        <section className="tp-sec" id="dojazd">
          <div className="tp-in">
            <div className="tp-head"><h2 className="h2 tp-h">Jak do nas <em>trafić</em></h2><p className="tp-sub">Salon ma 300 m² w centrum Gdańska. Kosmetologia, laseroterapia, modelowanie sylwetki i fryzjer są pod jednym dachem.</p></div>
            <div className="ct-where">
              <div className="ct-card">
                <div className="ct-addr">
                  <span className="ct-label">Adres</span>
                  <b>{SALON.street}<br />{SALON.city}</b>
                  <a href={SALON.map} target="_blank" rel="noopener">Wyznacz trasę <Arrow /></a>
                </div>
                <div>
                  <span className="ct-label">Godziny otwarcia</span>
                  <HoursLive />
                </div>
                <dl className="ct-get">
                  {SALON.getThere.map((g) => <div key={g.k}><dt>{g.k}</dt><dd>{g.v}</dd></div>)}
                </dl>
              </div>
              <MapLoad />
            </div>
          </div>
        </section>

        <section className="tp-sec">
          <div className="tp-in">
            <div className="tp-head"><h2 className="h2 tp-h">Napisz do <em>nas</em></h2><p className="tp-sub">Na wiadomości odpowiadamy w godzinach pracy salonu. W pilnej sprawie najszybciej będzie zadzwonić.</p></div>
            <div className="ct-write">
              <a className="ct-ch" href={`mailto:${SALON.email}`}>
                <span className="ct-ch__ic" aria-hidden="true"><svg><use href="#i-chat" /></svg></span>
                <b>E-mail</b><span className="ct-ch__h">{SALON.email}</span><span>Pytania o zabiegi, vouchery i faktury.</span><Arrow />
              </a>
              {SALON.social.map((s) => (
                <a key={s.id} className="ct-ch" href={s.href} target="_blank" rel="noopener">
                  <span className="ct-ch__ic" aria-hidden="true"><svg><use href={`#i-${s.id}`} /></svg></span>
                  <b>{s.name}</b><span className="ct-ch__h">{s.handle}</span><span>{s.txt}</span><Arrow />
                </a>
              ))}
            </div>
            <p className="ct-company"><b>Dane firmy:</b> {COMPANY.names}, {COMPANY.seat}, NIP {COMPANY.nip}</p>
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

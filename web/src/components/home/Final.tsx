import { BookingForm } from "./BookingForm";

export function Final() {
  return (
    <>
      {/* ═══ 12 · FINAŁ — wielki nagłówek + pigułka rezerwacji ═══ */}
      <section className="final" id="kontakt">
        <div className="container final__in">
          <h2 className="display final__t reveal">Umów swoją <em>wizytę</em></h2>
          <p className="lead reveal">Zostaw numer, a oddzwonimy, doradzimy i dobierzemy termin. Wolisz od razu wybrać godzinę? Zarezerwuj w Booksy albo zadzwoń.</p>
          <BookingForm />
          <p className="final__small reveal">Oddzwaniamy w godzinach pracy salonu: pon.–pt. 8–20, sob. 8–16</p>
          <div className="final__alt reveal">
            <a className="pill" href="https://booksy.com/pl-pl/98864_prive-beauty-hair_salon-kosmetyczny_20383_gdansk"><svg><use href="#i-cal" /></svg>Rezerwacja w Booksy</a>
            <a className="pill" href="tel:+48506815708"><svg><use href="#i-phone" /></svg>+48 506 815 708</a>
            <a className="pill" href="https://www.instagram.com/prive_beauty_hair_official/"><svg><use href="#i-ig" /></svg>Napisz na Instagramie</a>
          </div>
        </div>
      </section>
    </>
  );
}

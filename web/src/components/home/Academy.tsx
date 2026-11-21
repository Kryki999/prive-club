export function Academy() {
  return (
    <>
      {/* ═══ 10 · AKADEMIA — tylko zajawka (autorytet salonu); pełna oferta na osobnej stronie ═══ */}
      <section className="section acad" id="akademia">
        <div className="container acad__in">
          <div className="acad__side">
            <span className="tag">Akademia Privé</span>
            <h2 className="h2">Uczymy też <em>innych</em></h2>
            <p className="lead">Nasza ekspertka nie tylko pracuje z klientkami salonu. Szkoli też kolejne specjalistki, online i na sali szkoleniowej.</p>
            <p className="small">Program, terminy i zapisy znajdziesz na osobnej stronie Akademii.</p>
            <a className="btn btn-ghost" href="#">Strona Akademii <span className="btn__ic"><svg><use href="#i-arrow-ur" /></svg></span></a>
          </div>
          <div className="acc" data-acc="">
            <article className="acc__i acc__i--rose is-open" data-acc-i="">
              <header className="acc__h"><h3 className="acc__t">Online</h3><p className="acc__s">Ucz się we własnym tempie.</p></header>
              <div className="acc__b"><div className="acc__bi">
                <ul className="acc__list"><li>Lekcje wideo w Full HD z kilku kamer</li><li>Dostęp z telefonu i komputera</li><li>Materiały PDF i zadania praktyczne</li><li>Certyfikat po zaliczeniu testu</li></ul>
                <div className="acc__row"><a className="btn btn-dark btn-sm" href="#">Kursy online <span className="btn__ic"><svg><use href="#i-arrow" /></svg></span></a><span className="acc__price">od <b className="todo">690 zł</b></span></div>
              </div></div>
            </article>
            <article className="acc__i acc__i--nude" data-acc-i="">
              <header className="acc__h"><h3 className="acc__t">Stacjonarnie</h3><p className="acc__s">Praca na modelkach w salonie.</p></header>
              <div className="acc__b"><div className="acc__bi">
                <ul className="acc__list"><li>Małe grupy, <span className="todo">do 8 osób</span></li><li>Praca na modelkach pod okiem trenerki</li><li>Preparaty i narzędzia w cenie</li><li>Certyfikat ukończenia</li></ul>
                <div className="acc__row"><a className="btn btn-dark btn-sm" href="#">Terminy szkoleń <span className="btn__ic"><svg><use href="#i-arrow" /></svg></span></a><span className="acc__price">od <b className="todo">1 900 zł</b></span></div>
              </div></div>
            </article>
            <article className="acc__i acc__i--lilac" data-acc-i="">
              <header className="acc__h"><h3 className="acc__t">Masterclass 1:1</h3><p className="acc__s">Program szyty pod Ciebie.</p></header>
              <div className="acc__b"><div className="acc__bi">
                <ul className="acc__list"><li>Indywidualny program i termin</li><li>Analiza Twoich prac przed szkoleniem</li><li>Konsultacje po szkoleniu</li><li>Certyfikat Akademii Privé</li></ul>
                <div className="acc__row"><a className="btn btn-dark btn-sm" href="#">Zapytaj o termin <span className="btn__ic"><svg><use href="#i-arrow" /></svg></span></a><span className="acc__price">wycena indywidualna</span></div>
              </div></div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

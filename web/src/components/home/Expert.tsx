export function Expert() {
  return (
    <>
      {/* ═══ 09 · EKSPERTKA — ciemna scena w panelu (tone-dark) ═══ */}
      <section className="panel panel--dark tone-dark eks" id="ekspertka">
        <div className="panel__in eks__in">
          <div className="eks__copy reveal">
            <span className="kicker">Właścicielka · trenerka</span>
            <h2 className="h1"><span className="todo">Imię</span> <em>Nazwisko</em></h2>
            <p className="lead">Założycielka Privé i trenerka Akademii. Prowadzi klientki salonu i szkoli kolejne specjalistki.</p>
            <div className="eks__stats">
              <div><b className="todo">12</b><span>lat w zawodzie</span></div>
              <div><b>4,9</b><span>średnia ocena w Booksy</span></div>
              <div><b>2 170</b><span>opinii w Booksy</span></div>
            </div>
          </div>
          <div className="eks__media reveal">
            <div className="person"><div className="person__media"><div className="ph ph--studio"></div></div></div>
            <a className="reel" href="#" data-reel="200" data-title="O mnie" data-cat="Ekspertka" data-ph="salon"><div className="ph ph--salon"></div><div className="reel__top"><span className="reel__handle">@prive_beauty_hair</span></div><span className="play"><svg><use href="#i-play" /></svg></span><div className="reel__bottom"><div><p className="reel__title">O mnie</p><span className="reel__meta">1:10 · Ekspertka</span></div></div></a>
          </div>
          <div className="eks__cards">
            <div className="ecard reveal"><p className="ecard__t">Konsultacja z ekspertką</p><p className="ecard__d">Spotkanie, na którym układamy plan zabiegów i pielęgnacji.</p></div>
            <div className="ecard reveal"><p className="ecard__t">Metamorfozy</p><p className="ecard__d">Pełne przemiany prowadzone od diagnozy do efektu końcowego.</p></div>
            <div className="ecard reveal"><p className="ecard__t">Kulisy pracy</p><p className="ecard__d">Rolki z salonu i szkoleń, nagrywane na co dzień.</p></div>
            <a className="ecard ecard--accent reveal" href="#"><p className="ecard__t">Poznaj historię Privé</p><span className="ecard__go"><svg><use href="#i-arrow" /></svg></span></a>
          </div>
        </div>
      </section>
    </>
  );
}

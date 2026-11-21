import { REELS } from "@/data/home";
import { RailReel } from "./items";

export function ReelRail() {
  return (
    <>
      {/* ═══ 02 · ROLKI 9:16 — prosty pasek-karuzela pod hero (jak MOTH): równy ruch, pauza na hover, przeciąganie, klik = odtwarzacz ═══ */}
      <section className="rail" id="rolki" aria-label="Rolki z salonu">
        <div className="container rail__head">
          <div className="section-head__main"><span className="kicker">Rolki z salonu</span><h2 className="h2">Prosto z <em>salonu</em></h2></div>
          <a className="pill" href="https://www.instagram.com/prive_beauty_hair_official/"><svg><use href="#i-ig" /></svg>@prive_beauty_hair_official</a>
        </div>
        <div className="rail__view" data-fly="">
          <div className="rail__track" data-fly-track="">
      {REELS.map((r, i) => (
        <div className="rail__item" key={r.title}><RailReel i={i} {...r} /></div>
      ))}
          </div>
        </div>
      </section>
    </>
  );
}

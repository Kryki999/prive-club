import { REELS } from "@/data/home";
import { RailReel } from "./items";

export function ReelRail() {
  return (
    <>
      {/* ═══ 02 · ROLKI 9:16 — karuzela tuż pod hero, bez nagłówka (czyta się jako dalszy ciąg hero): równy ruch, pauza na hover, przeciąganie, klik = odtwarzacz ═══ */}
      <section className="rail" id="rolki" aria-label="Rolki z salonu">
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

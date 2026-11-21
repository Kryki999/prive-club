import { WORLDS } from "@/data/home";
import { WorldCard } from "./items";

export function Worlds() {
  return (
    <>
      {/* ═══ 04 · TRZY FILARY — wejście do oferty: słowa wjeżdżają z boków, trzy karty wlatują pod kątem ═══ */}
      <section className="worlds" id="oferta">
        <div className="worlds__track" data-worlds=""><div className="worlds__sticky">
          <div className="worlds__head">
            <span className="kicker">Oferta salonu</span>
            <h2 className="display worlds__t"><span className="w w--1">Włosy, twarz</span> <span className="w w--2">i&nbsp;<em>ciało</em></span></h2>
            <p className="lead worlds__lead">Trzy specjalizacje pod jednym dachem. Wybierz, od czego zaczynamy.</p>
          </div>
          <div className="wcards" data-wcards="">
      {WORLDS.map((w) => <WorldCard key={w.name} {...w} />)}
          </div>
        </div></div>
      </section>
    </>
  );
}

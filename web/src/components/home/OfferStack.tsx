import { PANELS } from "@/data/home";
import { OfferPanelSection } from "./items";
import { SayScene } from "./SayScene";

export function OfferStack() {
  return (
    <>
      {/* ═══ 04 · OFERTA — scena wideo „Włosy, twarz i ciało” → pod nią spis 01–04 (przykleja się) → nachodzące panele ═══ */}
      <section className="offer" id="oferta">
        <SayScene />
        {/* spis działów: desktop — pionowa szyna przy lewej krawędzi, widoczna tylko w trakcie paneli; telefon — brak
            (panele mają własne „01 / Włosy”, a kolejny przyklejony element gryzłby się z nagłówkiem i dolnym paskiem) */}
        <nav className="oidx" aria-label="Działy oferty" data-oidx="">
          {PANELS.map((p, i) => (
            <a key={p.id} href={`#${p.id}`} data-oidx-link={p.id}>
              <span className="oidx__n">{p.n || String(i + 1).padStart(2, "0")}</span>
              <span className="oidx__l">{p.cat}</span>
            </a>
          ))}
        </nav>
        <div className="stack" data-stack="">
          {PANELS.map((p, i) => <OfferPanelSection key={p.id} p={p} idx={i} />)}
        </div>
      </section>
    </>
  );
}

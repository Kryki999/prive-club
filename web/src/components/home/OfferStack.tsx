import { PANELS } from "@/data/home";
import { OfferPanelSection } from "./items";

export function OfferStack() {
  return (
    <>
      {/* ═══ 05 · OFERTA — trzy panele filarów + dodatek „dla panów”; w każdym 3 karty + rolka, panele najeżdżają na siebie ═══ */}
      <div className="stack" data-stack="">
      {PANELS.map((p, i) => <OfferPanelSection key={p.id} p={p} idx={i} />)}
      </div>
    </>
  );
}

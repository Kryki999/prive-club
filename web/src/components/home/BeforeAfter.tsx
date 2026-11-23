import { BEFORE_AFTER } from "@/data/home";
import { BeforeAfterItem } from "./items";

export function BeforeAfter() {
  return (
    <>
      {/* ═══ 07 · PRZED / PO — jeden rząd zdjęć z podziałem przed | po ═══ */}
      <section className="section bas-sec" id="efekty">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-head__main"><h2 className="h2">Przed i <em>po</em></h2></div>
            <div className="section-head__aside"><p className="body">Prawdziwe efekty zabiegów wykonanych w naszym salonie. Po lewej stronie zdjęcia stan przed zabiegiem, po prawej po.</p></div>
          </div>
          <div className="bas reveal">
      {BEFORE_AFTER.map((b) => <BeforeAfterItem key={b.slug} {...b} />)}
          </div>
        </div>
      </section>
    </>
  );
}

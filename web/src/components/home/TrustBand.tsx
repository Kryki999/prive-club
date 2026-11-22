import { TRUST } from "@/data/home";

/** Pasek zaufania między karuzelą rolek a sceną oferty: sama typografia — oddech od wideo i szybkie „dlaczego my”. */
export function TrustBand() {
  return (
    <section className="trust" aria-label="Privé w liczbach">
      <ul className="trust__list">
        {TRUST.map((t) => (
          <li className="trust__item" key={t.label}>
            <b className="trust__v">{t.value}</b>
            <span className="trust__l">{t.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

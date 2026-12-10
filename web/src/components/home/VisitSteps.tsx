import Image from "next/image";
import { VISIT_GEAR_BADGES, VISIT_LEAD, VISIT_STEPS } from "@/data/home";
import { Lead, nbsp } from "@/lib/typo";
import { ConsultCard } from "@/components/zabieg/ConsultCard";

/** Jak wygląda wizyta — 3 kroki budujące zaufanie: diagnoza na analizatorze, plan od specjalistki, zabieg na sprzęcie wiodących marek.
    Każdy krok ma własne zdjęcie (wcześniej osobna karuzela „Jak diagnozujemy” powtarzała treść kroków).
    Treść: src/data/home.ts (VISIT_LEAD, VISIT_STEPS). */
export function VisitSteps() {
  return (
    <section className="visit" aria-labelledby="visit-t">
      <div className="visit__in">
        <div className="visit__head">
          <h2 className="h2 visit__t" id="visit-t">Najpierw <em>diagnoza</em>, potem zabieg</h2>
          <Lead text={VISIT_LEAD} className="lead visit__lead" />
          <ul className="visit__proof visit__proof--gear">
            {VISIT_GEAR_BADGES.map((t) => (
              <li key={t}><span className="visit__pi" aria-hidden="true"><svg><use href="#i-check" /></svg></span>{t}</li>
            ))}
          </ul>
        </div>
        <ol className="visit__steps">
          {VISIT_STEPS.map((s, i) => (
            <li className="visit__step" key={s.title}>
              <span className="visit__n"><span>{String(i + 1).padStart(2, "0")}</span></span>
              <div className="visit__body">
                <span className="visit__img"><Image src={s.img} alt={s.title} fill sizes="(max-width: 900px) 80vw, 30vw" /></span>
                <h3 className="visit__h">{s.title}</h3>
                <p className="visit__p">{nbsp(s.text)}</p>
                <ul className="visit__proof">
                  {s.proof.map((t) => (
                    <li key={t}><span className="visit__pi" aria-hidden="true"><svg><use href="#i-check" /></svg></span>{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <ConsultCard src="Strona główna: Jak wygląda wizyta" />
      </div>
    </section>
  );
}

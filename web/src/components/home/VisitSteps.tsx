import { VISIT_GEAR, VISIT_GEAR_BADGES, VISIT_LEAD, VISIT_STEPS } from "@/data/home";
import { Lead, nbsp } from "@/lib/typo";

/** Jak wygląda wizyta — 3 kroki budujące zaufanie: diagnoza na analizatorze, plan od specjalistki, zabieg na sprzęcie wiodących marek.
    Pod krokami pasek marek („Na czym pracujemy”). Treść: src/data/home.ts (VISIT_LEAD, VISIT_STEPS, VISIT_GEAR). */
export function VisitSteps() {
  return (
    <section className="visit" aria-labelledby="visit-t">
      <div className="visit__in">
        <div className="visit__head">
          <h2 className="h2 visit__t" id="visit-t">Każda wizyta zaczyna się od <em>rozmowy</em>.</h2>
          <Lead text={VISIT_LEAD} className="lead visit__lead" />
        </div>
        <ol className="visit__steps">
          {VISIT_STEPS.map((s, i) => (
            <li className="visit__step" key={s.title}>
              <span className="visit__n"><span>{String(i + 1).padStart(2, "0")}</span></span>
              <div className="visit__body">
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
        <div className="visit__gear">
          <p className="visit__gear-k">Oryginalny sprzęt renomowanych marek</p>
          {/* pigułka z przewijanym paskiem sprzętu; lista ×2 dla płynnej pętli, druga kopia ukryta przed czytnikami */}
          <div className="gearbar">
            <div className="gearbar__vp"><div className="gearbar__track">
              {[0, 1].map((k) => (
                <ul className="gearbar__set" key={k} aria-hidden={k === 1 || undefined}>
                  {VISIT_GEAR.map(([n, w]) => (
                    <li key={n}><b>{n}</b><span>{w}</span></li>
                  ))}
                </ul>
              ))}
            </div></div>
          </div>
          <ul className="visit__proof visit__proof--gear">
            {VISIT_GEAR_BADGES.map((t) => (
              <li key={t}><span className="visit__pi" aria-hidden="true"><svg><use href="#i-check" /></svg></span>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import { VISIT_STEPS } from "@/data/home";

/** Jak wygląda wizyta — 3 kroki. Spokojna, typograficzna sekcja między rolkami a sceną wideo (oddech od filmów)
    i miejsce na hasło „Każda wizyta zaczyna się od rozmowy”. Treść kroków: src/data/home.ts (VISIT_STEPS). */
export function VisitSteps() {
  return (
    <section className="visit" aria-labelledby="visit-t">
      <div className="visit__in">
        <h2 className="h2 visit__t" id="visit-t">Każda wizyta zaczyna się od <em>rozmowy</em>.</h2>
        <ol className="visit__steps">
          {VISIT_STEPS.map((s, i) => (
            <li className="visit__step" key={s.title}>
              <span className="visit__n"><span>{String(i + 1).padStart(2, "0")}</span></span>
              <div className="visit__body">
                <h3 className="visit__h">{s.title}</h3>
                <p className="visit__p">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

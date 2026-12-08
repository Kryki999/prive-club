/* Szablon dokumentu prawnego: czytelna kolumna tekstu, spis treści z boku na komputerze, linki do pozostałych dokumentów. */
import type { LegalDoc } from "@/data/legal";
import { LEGAL, COMPANY } from "@/data/legal";

export function LegalPage({ d }: { d: LegalDoc }) {
  return (
    <article className="lgl">
      <div className="container lgl__in">
        <header className="lgl__head">
          <nav className="tp-crumb" aria-label="Ścieżka"><a href="/">Strona główna</a><span aria-hidden="true">/</span><span>{d.title}</span></nav>
          <h1 className="h1 lgl__t">{d.title}</h1>
          <p className="lgl__lead">{d.lead}</p>
          <p className="lgl__date">Obowiązuje od {d.updated}</p>
        </header>
        <div className="lgl__grid">
          <aside className="lgl__toc">
            <p>Spis treści</p>
            <ol>{d.sections.map((s, i) => <li key={s.h}><a href={`#s${i + 1}`}>{s.h}</a></li>)}</ol>
            <p>Inne dokumenty</p>
            <ul>{LEGAL.filter((x) => x.slug !== d.slug).map((x) => <li key={x.slug}><a href={`/${x.slug}`}>{x.title}</a></li>)}</ul>
          </aside>
          <div className="lgl__body">
            {d.sections.map((s, i) => (
              <section key={s.h} id={`s${i + 1}`}>
                <h2>{s.h}</h2>
                {s.body.map((b, k) => (typeof b === "string" ? <p key={k}>{b}</p> : <ul key={k}>{b.map((li) => <li key={li}>{li}</li>)}</ul>))}
              </section>
            ))}
            <p className="lgl__contact">Pytania? Napisz na <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>
          </div>
        </div>
      </div>
    </article>
  );
}

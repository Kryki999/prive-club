"use client";
/* Pielęgnacja i peelingi: dobieracz peelingu jako krótki quiz.
   Trzy pytania po kolei, wynik dopiero po ostatniej odpowiedzi (wcześniej klientka widziała propozycje po pierwszym
   kliknięciu i miała wrażenie, że kolejne odpowiedzi nic nie zmieniają).
   Dobór: cel musi być na liście celów peelingu; skóra wrażliwa → tylko peelingi dla wrażliwej skóry, łagodne wyżej;
   wiosna/lato → bez peelingów tylko na jesień i zimę, wyżej te bezpieczne przy słońcu; zima + normalna skóra → wyżej mocniejsze.
   Dane: src/data/kategorie.ts → CARE.feature (z opisów peelingów na podstronach). */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Feature, Peel } from "@/data/kategorie";

type F = Extract<Feature, { kind: "peels" }>;
type Opt = { id: string; label: string };
const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;
const SKIN: Opt[] = [{ id: "wrazliwa", label: "Wrażliwa, łatwo się czerwieni" }, { id: "zwykla", label: "Normalna, mieszana lub tłusta" }];
const WHEN: Opt[] = [{ id: "lato", label: "Wiosną lub latem" }, { id: "zima", label: "Jesienią lub zimą" }];

function score(p: Peel, g: number, skin: string, when: string) {
  let s = (4 - g) * 3;                                                          // jak mocno działa na wybrany cel
  if (skin === "wrazliwa") s += p.power === 1 ? 3 : 0;                          // wrażliwa: najpierw łagodne
  else s += p.power === 1 ? 0 : p.power === 2 ? 2 : when === "zima" ? 4 : 0;  // normalna: mocniejsze, najmocniejsze zimą
  if (when === "lato") s += p.summer === true ? 3 : 0;                          // latem: te bezpieczne przy słońcu
  if (when === "zima") s += p.summer === false ? 2 : 0;                         // zimą: sezon na mocne peelingi
  return s;
}

function pick(peels: Peel[], goal: string, skin: string, when: string) {
  return peels
    .map((p, i) => ({ p, i, g: p.goals.indexOf(goal) }))
    .filter(({ p, g }) => g >= 0 && !(skin === "wrazliwa" && !p.sensitive) && !(when === "lato" && p.summer === false))
    .map((x) => ({ ...x, s: score(x.p, x.g, skin, when) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, 3)
    .map((x) => x.p);
}

function Card({ p, k }: { p: Peel; k: number }) {
  return (
    <a className={`ppk__card${k === 0 ? " is-top" : ""}`} href={p.href} style={{ animationDelay: `${k * 0.08}s` }}>
      <span className="ppk__top"><b>{p.name}</b><em>{p.from}</em></span>
      <span className="ppk__acids">{p.acids}</span>
      <span className="ppk__tags">
        <span>{p.flake}</span>
        {p.summer === true && <span>można latem</span>}
        {p.summer === false && <span>jesień i zima</span>}
        {p.sensitive && <span>dla wrażliwej skóry</span>}
      </span>
      <span className="ppk__go" aria-hidden="true"><Arrow /></span>
    </a>
  );
}

export function PeelPicker({ f }: { f: F }) {
  const ghostRef = useRef<HTMLDivElement>(null);
  const [minH, setMinH] = useState(0);
  useLayoutEffect(() => {
    const g = ghostRef.current;
    if (!g) return;
    const measure = () => {
      if (!g.offsetWidth) return setMinH(0); // telefon: miara ukryta, wysokość bez rezerwy
      const kids = [...g.children] as HTMLElement[];
      const cards = kids.filter((k) => k.classList.contains("ppk__card")).map((k) => k.offsetHeight).sort((x, y) => y - x);
      const outer = (el: HTMLElement) => { const cs = getComputedStyle(el); return el.offsetHeight + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom); };
      const lbl = outer(kids[0]), note = outer(kids[kids.length - 1]);
      const gap = parseFloat(getComputedStyle(g).rowGap) || 10;
      setMinH(Math.ceil(lbl + cards.slice(0, 3).reduce((a, c) => a + c, 0) + note + gap * 4));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(g);
    return () => ro.disconnect();
  }, []);
  const QS: { q: string; opts: Opt[] }[] = [
    { q: "Co chcesz poprawić?", opts: f.goals },
    { q: "Jaką masz skórę?", opts: SKIN },
    { q: "Kiedy chcesz zacząć?", opts: WHEN },
  ];
  const [ans, setAns] = useState<(string | null)[]>([null, null, null]);
  const [step, setStep] = useState(0);
  const done = step >= QS.length;
  const label = (k: number) => QS[k].opts.find((o) => o.id === ans[k])?.label;

  const answer = (id: string) => {
    const next = [...ans];
    next[step] = id;
    setAns(next);
    // po zmianie jednej odpowiedzi wracamy do wyniku, jeśli reszta jest już wypełniona
    const firstEmpty = next.findIndex((a) => a === null);
    setStep(firstEmpty === -1 ? QS.length : firstEmpty);
  };
  const reset = () => { setAns([null, null, null]); setStep(0); };
  const res = done ? pick(f.peels, ans[0]!, ans[1]!, ans[2]!) : [];
  const box = useRef<HTMLDivElement>(null);
  // telefon: po ostatniej odpowiedzi wynik wskakuje na górę karty — jeśli góra karty jest nad ekranem, pokazujemy ją
  useEffect(() => {
    const el = box.current;
    if (!done || !el || !matchMedia("(max-width: 900px)").matches) return;
    const top = el.getBoundingClientRect().top;
    if (top < 60) window.scrollBy({ top: top - 90, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [done]);

  return (
    <div className={`ppk${done ? " is-done" : ""}`} ref={box}>
      <div className="ppk__qs">
        {/* wszystkie pytania w jednej komórce siatki: pole ma wysokość najdłuższego pytania,
            więc przy przechodzeniu między pytaniami nic nie skacze (zwłaszcza na telefonie) */}
        <div className="ppk__stack">
          {QS.map((Q, k) => {
            const on = !done && k === step;
            return (
              <div className={`ppk__step${on ? " is-on" : ""}`} key={Q.q} aria-hidden={!on} inert={!on}>
                <div className="ppk__prog" aria-hidden="true">{QS.map((_, j) => <i key={j} className={j < k ? "is-ok" : j === k ? "is-now" : ""} />)}</div>
                <span className="ppk__count">Pytanie {k + 1} z {QS.length}</span>
                <b className="ppk__qt">{Q.q}</b>
                <div className="ppk__opts ppk__opts--big" role="group" aria-label={Q.q}>
                  {Q.opts.map((o) => <button key={o.id} type="button" aria-pressed={ans[k] === o.id} onClick={() => answer(o.id)}>{o.label}</button>)}
                </div>
                {k > 0 && <button type="button" className="ppk__back" onClick={() => setStep(k - 1)}>Wróć do poprzedniego pytania</button>}
              </div>
            );
          })}
          <div className={`ppk__step ppk__step--sum${done ? " is-on" : ""}`} aria-hidden={!done} inert={!done}>
            <span className="ppk__count">Twoje odpowiedzi</span>
            <ul className="ppk__sum">
              {QS.map((x, k) => (
                <li key={x.q}>
                  <span><small>{x.q}</small><b>{label(k) ?? "…"}</b></span>
                  <button type="button" onClick={() => setStep(k)}>Zmień</button>
                </li>
              ))}
            </ul>
            <button type="button" className="ppk__back" onClick={reset}>Zacznij od nowa</button>
          </div>
        </div>
      </div>

      <div className="ppk__res">
        {/* niewidoczna miara: wszystkie karty peelingów + podpis i przypis. Z ich wysokości liczymy, ile zajmie
            najdłuższy możliwy wynik (3 najwyższe karty), i tyle miejsca panel ma od początku — po ostatniej
            odpowiedzi karta już nie rośnie */}
        <div className="ppk__ghost" ref={ghostRef} aria-hidden="true" inert>
          <span className="ppk__lbl">Na start polecamy</span>
          {f.peels.map((p) => <Card key={p.name} p={p} k={1} />)}
          <p className="ppk__note">Ostateczny wybór i moc peelingu potwierdzimy po analizie skóry.</p>
        </div>
        <div className="ppk__resin" aria-live="polite" style={minH ? { minHeight: minH } : undefined}>
          {!done ? (
            <div className="ppk__wait">
              <b>{QS.length - step === 1 ? "Jeszcze jedno pytanie" : `Jeszcze ${QS.length - step} pytania`}</b>
              <p>Po ostatniej odpowiedzi pokażemy peelingi dobrane do Twojego celu, skóry i pory roku.</p>
              <ol>{QS.map((x, k) => <li key={x.q} className={ans[k] ? "is-ok" : ""}><span>{x.q}</span><b>{label(k) ?? "…"}</b></li>)}</ol>
            </div>
          ) : res.length === 0 ? (
            <p className="ppk__empty">Przy tych odpowiedziach najlepiej dobrać peeling na konsultacji. Zmień porę roku albo umów się, a zaproponujemy plan.</p>
          ) : (
            <>
              <span className="ppk__lbl">{res.length === 1 ? "Polecamy" : "Na start polecamy"}</span>
              {res.map((p, k) => <Card key={p.name} p={p} k={k} />)}
              <p className="ppk__note">Ostateczny wybór i moc peelingu potwierdzimy po analizie skóry.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

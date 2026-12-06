"use client";
/* Pielęgnacja i peelingi: dobieracz peelingu (trzy pytania → 1–3 propozycje).
   Dane z opisów peelingów na starej stronie salonu (src/data/kategorie.ts → CARE.feature). */
import { useState } from "react";
import type { Feature, Peel } from "@/data/kategorie";

type F = Extract<Feature, { kind: "peels" }>;
const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;
const SKIN = [{ id: "wrazliwa", label: "Wrażliwa" }, { id: "zwykla", label: "Normalna, mieszana lub tłusta" }];
const WHEN = [{ id: "lato", label: "Wiosną lub latem" }, { id: "zima", label: "Jesienią lub zimą" }];

function pick(peels: Peel[], goal: string | null, skin: string | null, when: string | null) {
  if (!goal) return [];
  return peels
    .map((p, i) => ({ p, i, g: p.goals.indexOf(goal) }))
    .filter(({ p, g }) => g >= 0 && !(skin === "wrazliwa" && !p.sensitive) && !(when === "lato" && p.summer === false))
    .sort((a, b) => a.g - b.g || Number(when === "lato") * (Number(b.p.summer === true) - Number(a.p.summer === true)) || a.i - b.i)
    .slice(0, 3)
    .map((x) => x.p);
}

function Group({ n, q, opts, val, set }: { n: number; q: string; opts: { id: string; label: string }[]; val: string | null; set: (v: string | null) => void }) {
  return (
    <div className="ppk__q">
      <span className="ppk__n">{n}</span>
      <div>
        <b>{q}</b>
        <div className="ppk__opts" role="group" aria-label={q}>
          {opts.map((o) => <button key={o.id} type="button" aria-pressed={val === o.id} onClick={() => set(val === o.id ? null : o.id)}>{o.label}</button>)}
        </div>
      </div>
    </div>
  );
}

export function PeelPicker({ f }: { f: F }) {
  const [goal, setGoal] = useState<string | null>(null);
  const [skin, setSkin] = useState<string | null>(null);
  const [when, setWhen] = useState<string | null>(null);
  const res = pick(f.peels, goal, skin, when);
  return (
    <div className="ppk">
      <div className="ppk__qs">
        <Group n={1} q="Co chcesz poprawić?" opts={f.goals} val={goal} set={setGoal} />
        <Group n={2} q="Jaką masz skórę?" opts={SKIN} val={skin} set={setSkin} />
        <Group n={3} q="Kiedy chcesz zacząć?" opts={WHEN} val={when} set={setWhen} />
      </div>
      <div className="ppk__res" aria-live="polite">
        {!goal ? (
          <p className="ppk__empty">Zacznij od pierwszego pytania, a tutaj pojawią się peelingi dla Ciebie.</p>
        ) : res.length === 0 ? (
          <p className="ppk__empty">Przy tych odpowiedziach peeling dobierzemy indywidualnie na konsultacji.</p>
        ) : (
          <>
            <span className="ppk__lbl">Na start polecamy</span>
            {res.map((p, k) => (
              <a key={p.name} className={`ppk__card${k === 0 ? " is-top" : ""}`} href={p.href}>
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
            ))}
          </>
        )}
      </div>
    </div>
  );
}

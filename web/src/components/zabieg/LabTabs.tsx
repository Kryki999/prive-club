"use client";
/* Wspólna rama modułów „lab” na podstronach zabiegów: ilustracja po lewej, po prawej nagłówek, przyciski etapów
   i opis wybranego etapu. Etapy przełącza tylko klientka (bez autoodtwarzania i paska postępu).
   Ilustrację dostarcza moduł (render z numerem etapu), np. stopnie cellulitu albo komórka tłuszczowa. */
import { useState, type ReactNode } from "react";

export type LabStep = { k: string; title: string; txt: string };


export function LabTabs({ title, lead, steps, note, art, chip }: {
  title: [string, string]; lead: string; steps: LabStep[]; note?: string;
  art: (i: number) => ReactNode; chip?: (i: number) => string;
}) {
  const [d, setD] = useState(0);


  return (
    <div className="lab">
      <div className="lab__media lab__media--art">
        <div className="lab__frame">{art(d)}</div>
        <span className="lab__chip">{chip ? chip(d) : steps[d].k}</span>
      </div>
      <div className="lab__panel">
        <h2 className="h2 tp-h">{title[0]} <em>{title[1]}</em></h2>
        <p className="tp-sub lab__lead">{lead}</p>
        <div className={`lab__tabs${steps.length === 4 ? " lab__tabs--4" : ""}`} role="tablist" aria-label={title.join(" ")}>
          {steps.map((x, i) => (
            <button key={x.k} type="button" role="tab" aria-selected={i === d} className={i === d ? "is-on" : undefined}
              onClick={() => setD(i)}>
              {x.k}
            </button>
          ))}
        </div>
        <div className="lab__step" key={d} aria-live="polite">
          <b>{steps[d].title}</b>
          <p>{steps[d].txt}</p>
        </div>
        {note && <p className="lab__note">{note}</p>}
      </div>
    </div>
  );
}

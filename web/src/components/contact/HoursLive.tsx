"use client";
import { useEffect, useState } from "react";
import { HOURS_TABLE } from "@/data/salon";
import { salonHours, warsawNow } from "@/lib/lead";

/* Godziny otwarcia z dzisiejszym dniem wyróżnionym i stanem „otwarte / zamknięte” (czas warszawski).
   Czas czytany dopiero w przeglądarce (useEffect): przy budowaniu strony nie wolno sięgać po bieżącą datę. */
export function HoursLive() {
  const [now, setNow] = useState<{ wd: number; open: boolean; label: string } | null>(null);
  useEffect(() => {
    const h = salonHours();
    setNow({ wd: warsawNow().wd, open: h.open, label: h.label });
  }, []);
  return (
    <div className="ct-hours">
      <p className={`ct-status${now ? (now.open ? " is-open" : " is-closed") : ""}`} aria-live="polite">
        <span className="ct-status__dot" aria-hidden="true" />{now ? now.label : "Godziny otwarcia"}
      </p>
      <ul>
        {HOURS_TABLE.map((r) => (
          <li key={r.d} className={now?.wd === r.d ? "is-today" : undefined}>
            <span>{r.day}{now?.wd === r.d && <small>dziś</small>}</span><b>{r.h}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Sam stan „otwarte do 20:00” do kart kontaktu. */
export function OpenNow() {
  const [h, setH] = useState<{ open: boolean; label: string } | null>(null);
  useEffect(() => { const x = salonHours(); setH({ open: x.open, label: x.label }); }, []);
  if (!h) return <p className="ct-status">Pon.–pt. 8–20, sob. 8–16</p>;
  return <p className={`ct-status ${h.open ? "is-open" : "is-closed"}`}><span className="ct-status__dot" aria-hidden="true" />{h.label}</p>;
}

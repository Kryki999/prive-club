"use client";
/* Krótki formularz konsultacji: imię, telefon, kiedy dzwonić, zgoda i na końcu nieobowiązkowa wiadomość.
   Zabiegu nie wpisuje się ręcznie: bierzemy go ze strony (what) i pokazujemy tylko jako dopisek „Pytasz o”.
   Wysyła do /api/lead razem z miejscem na stronie i źródłem wejścia. Po wysłaniu ekran „co dalej”. */
import { useEffect, useRef, useState } from "react";
import { BOOKSY, OFFER, PHONE, PHONE_L, readSource, salonHours, topicOf, track, type Hours } from "@/lib/lead";

const WHEN = ["Jak najszybciej", "Rano", "Po południu", "Wieczorem"];
const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;

export function ConsultForm({ what = "", place, inline = false, onDone }: { what?: string; place: string; inline?: boolean; onDone?: () => void }) {
  const topic = topicOf(what);
  const [msg, setMsg] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [when, setWhen] = useState(WHEN[0]);
  const [ok, setOk] = useState(false);
  const [hp, setHp] = useState("");
  const [state, setState] = useState<"idle" | "send" | "done" | "err">("idle");
  const [err, setErr] = useState("");
  const t0 = useRef(0);
  /* godziny i czas liczymy dopiero w przeglądarce (nie w czasie budowania strony) */
  const [hours, setHours] = useState<Hours>({ open: true, label: "", callback: "Oddzwonimy w godzinach pracy salonu." });
  useEffect(() => { t0.current = Date.now(); setHours(salonHours()); }, []);

  const digits = phone.replace(/\D/g, "");
  const phoneOk = digits.length >= 9 && digits.length <= 13;

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setErr("Wpisz, jak masz na imię.");
    if (!phoneOk) return setErr("Wpisz numer telefonu, np. 506 815 708.");
    if (!ok) return setErr("Zaznacz zgodę na kontakt, żebyśmy mogli oddzwonić.");
    setErr(""); setState("send");
    try {
      const r = await fetch("/api/lead", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(), phone: phone.trim(), what: topic, msg: msg.trim(), when, consent: ok, hp,
          place, page: location.href, pageTitle: document.title, source: readSource(),
          device: matchMedia("(max-width: 900px)").matches ? "telefon" : "komputer", elapsed: Date.now() - t0.current,
        }),
      });
      if (!r.ok) throw new Error();
      track("lead", { what: topic, place });
      setState("done");
    } catch {
      setState("err");
    }
  }

  if (state === "done") {
    return (
      <div className={`cf cf--done${inline ? " cf--inline" : ""}`}>
        <span className="cf__ok" aria-hidden="true"><svg><use href="#i-check" /></svg></span>
        <h3 className="cf__t">Dziękujemy, {name.split(" ")[0]}!</h3>
        <p className="cf__sub">{hours.callback}</p>
        <div className="cf__next">
          <a className="cf__alt" href={BOOKSY} target="_blank" rel="noopener">Wolisz od razu wybrać termin? <b>Booksy</b><Arrow /></a>
          {onDone && <button type="button" className="btn btn-ghost btn-sm" onClick={onDone}>Zamknij</button>}
        </div>
      </div>
    );
  }

  return (
    <form className={`cf${inline ? " cf--inline" : ""}`} onSubmit={send} noValidate>
      {!inline && (
        <div className="cf__head">
          <h3 className="cf__t">{OFFER.title}</h3>
          <p className="cf__sub">{hours.open ? OFFER.sub : `${OFFER.sub} ${hours.callback}`}</p>
        </div>
      )}
      {topic && <p className="cf__about">Pytasz o: <b>{topic}</b></p>}
      <div className="cf__row">
        <label className="cf__f">
          <span>Imię</span>
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" maxLength={60} required />
        </label>
        <label className="cf__f">
          <span>Telefon</span>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" placeholder="np. 600 123 456" maxLength={20} required />
        </label>
      </div>
      <fieldset className="cf__when">
        <legend>Kiedy możemy zadzwonić?</legend>
        <div>{WHEN.map((w) => <button key={w} type="button" aria-pressed={w === when} onClick={() => setWhen(w)}>{w}</button>)}</div>
      </fieldset>
      <label className="cf__f">
        <span>Chcesz coś dodać? <i>(opcjonalnie)</i></span>
        <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={2} maxLength={500} placeholder="np. nie wiem jeszcze, co będzie dla mnie najlepsze" />
      </label>
      {/* pułapka na boty: pole niewidoczne dla ludzi */}
      <input className="cf__hp" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} aria-hidden="true" name="company" />
      <label className="cf__ok-row">
        <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
        <span>Zgadzam się na kontakt telefoniczny w sprawie mojego zgłoszenia. Administratorem danych jest salon Privé Beauty &amp; Hair. Szczegóły w <a href="/polityka-prywatnosci" target="_blank" rel="noopener">polityce prywatności</a>.</span>
      </label>
      {/* przycisk z komunikatem błędu w pasku przyklejonym do dołu okna — zawsze widoczny, bez przewijania */}
      <div className="cf__bar">
        {err && <p className="cf__err" role="alert">{err}</p>}
        {state === "err" && <p className="cf__err" role="alert">Nie udało się wysłać. Zadzwoń do nas: <a href={`tel:${PHONE}`}>{PHONE_L}</a></p>}
        <button className="btn btn-book cf__go" type="submit" disabled={state === "send"}>
          {state === "send" ? "Wysyłam…" : "Poproś o kontakt"} <span className="btn__ic"><Arrow /></span>
        </button>
      </div>
      <p className="cf__trust"><b>4,9</b> na Booksy · 2000+ opinii · bez zobowiązań</p>
    </form>
  );
}

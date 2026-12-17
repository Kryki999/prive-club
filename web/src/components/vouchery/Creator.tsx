"use client";
/* Kreator bonu podarunkowego (/vouchery) prowadzony krok po kroku: jedno pytanie na ekranie, pasek postępu,
   podgląd bonu rośnie razem z wyborami. Wersja pokazowa: po „Zapłać” pokazujemy gotowy bon zamiast płatności. */
import { useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import { AMOUNTS, MAX_AMOUNT, MIN_AMOUNT, SETS, THEMES, TREATMENTS, VALID_MONTHS, setPrice } from "@/data/vouchery";
import { VoucherCard } from "./VoucherCard";
import { PhysicalSet } from "./PhysicalSet";

type Form = "e" | "koperta";
type Kind = "kwota" | "zabieg" | "zestaw";
type Step = "forma" | "prezent" | "dla" | "wyglad" | "dostawa" | "gotowe";

const zl = (n: number) => `${n.toLocaleString("pl-PL")} zł`;
const ABC = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const demoCode = () => { let s = ""; for (let i = 0; i < 6; i++) s += ABC[Math.floor(Math.random() * ABC.length)]; return `PRV-${s.slice(0, 4)}-${s.slice(4)}`; };
const validDate = () => { const d = new Date(); d.setMonth(d.getMonth() + VALID_MONTHS); return d.toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" }); };
const today = () => new Date().toISOString().slice(0, 10);
const isMail = (s: string) => /^\S+@\S+\.\S+$/.test(s);

const KINDS: { k: Kind; t: string; d: string }[] = [
  { k: "kwota", t: "Kwota", d: "Ona wybierze, na co ją wykorzysta" },
  { k: "zabieg", t: "Konkretny zabieg", d: "Prezent, który od razu coś znaczy" },
  { k: "zestaw", t: "Zestaw", d: "Kilka zabiegów na jeden wyjątkowy dzień" },
];

export function Creator() {
  const [step, setStep] = useState<Step>("forma");
  const [form, setForm] = useState<Form | null>(null);
  const [kind, setKind] = useState<Kind | null>(null);
  const [amount, setAmount] = useState<number | null>(null);
  const [custom, setCustom] = useState("");
  const [trId, setTrId] = useState<string | null>(null);
  const [setId, setSetId] = useState<string | null>(null);
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [msg, setMsg] = useState("");
  const [themeId, setThemeId] = useState("noir");
  const [paper, setPaper] = useState<"czarny" | "bialy">("czarny");
  const [send, setSend] = useState<"me" | "them">("me");
  const [when, setWhen] = useState<"now" | "date">("now");
  const [date, setDate] = useState("");
  const [toEmail, setToEmail] = useState("");
  const [pickup, setPickup] = useState<"salon" | "inpost">("salon");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState<null | { code: string; qr: string; valid: string }>(null);
  const box = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // „Podaruj ten zabieg” z podstrony: /vouchery?zabieg=kobido albo ?zestaw=blask
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const z = q.get("zabieg"), s = q.get("zestaw");
    if (z && TREATMENTS.some((t) => t.id === z)) { setKind("zabieg"); setTrId(z); }
    if (s && SETS.some((t) => t.id === s)) { setKind("zestaw"); setSetId(s); }
  }, []);

  // po zmianie kroku: kreator w kadrze, fokus na nagłówku pytania
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = box.current; if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top < 60 || top > innerHeight * .4) window.scrollTo({ top: scrollY + top - 90, behavior: "smooth" });
    el.querySelector<HTMLElement>(".vw-q")?.focus({ preventScroll: true });
  }, [step]);

  const tr = TREATMENTS.find((t) => t.id === trId);
  const set = SETS.find((s) => s.id === setId);
  const customN = parseInt(custom.replace(/\D/g, ""), 10);
  const value = kind === "kwota" ? (amount ?? (Number.isFinite(customN) ? customN : 0)) : kind === "zabieg" ? tr?.price ?? 0 : kind === "zestaw" && set ? setPrice(set) : 0;
  const theme = THEMES.find((t) => t.id === themeId)!;
  const giftOk = kind === "kwota" ? value >= MIN_AMOUNT && value <= MAX_AMOUNT : kind === "zabieg" ? !!tr : kind === "zestaw" ? !!set : false;
  const giftLabel = kind === "kwota" ? `Bon na ${zl(value)}` : kind === "zabieg" ? tr?.name ?? "" : set ? `Zestaw „${set.name}”` : "";

  const card = useMemo(() => ({
    theme, isAmount: kind !== "zabieg" && kind !== "zestaw",
    main: kind === "zabieg" && tr ? tr.name : kind === "zestaw" && set ? set.name : value ? zl(value) : "Twój prezent",
    items: kind === "zestaw" && set ? set.items.map((i) => i.name) : undefined,
    to: to.trim(), from: from.trim(), message: msg.trim(),
  }), [theme, kind, value, tr, set, to, from, msg]);

  const STEPS: [Step, string][] = form === "koperta"
    ? [["forma", "Forma"], ["prezent", "Prezent"], ["dla", "Dla kogo"], ["wyglad", "Kolor"], ["dostawa", "Odbiór"], ["gotowe", "Podsumowanie"]]
    : [["forma", "Forma"], ["prezent", "Prezent"], ["dla", "Dedykacja"], ["wyglad", "Wygląd"], ["dostawa", "Wysyłka"], ["gotowe", "Podsumowanie"]];
  const idx = STEPS.findIndex(([s]) => s === step);
  const go = (d: 1 | -1) => setStep(STEPS[Math.min(STEPS.length - 1, Math.max(0, idx + d))][0]);

  const deliveryOk = isMail(email) && (form !== "e" || ((send === "me" || isMail(toEmail)) && (when === "now" || !!date)));
  const canNext = step === "forma" ? !!form : step === "prezent" ? giftOk : step === "dostawa" ? deliveryOk : true;

  const pay = async () => {
    const code = demoCode();
    const qr = await QRCode.toString(`https://prive-club.pl/panel/bon/${code}`, { type: "svg", margin: 0 });
    setDone({ code, qr, valid: validDate() });
  };

  const preview = form === "koperta"
    ? <PhysicalSet top={paper} />
    : <VoucherCard d={done ? { ...card, code: done.code, qr: done.qr, validUntil: done.valid } : card} />;

  const opt = (on: boolean) => ({ role: "radio" as const, "aria-checked": on });

  return (
    <div className={`vw vw--${step}${form ? ` vw--${form}` : ""}`} ref={box}>
      {/* postęp */}
      <ol className="vw-bar" aria-label="Postęp">
        {STEPS.map(([s, l], i) => (
          <li key={s} className={i < idx ? "is-done" : i === idx ? "is-now" : ""}>
            {i < idx && !done ? <button type="button" onClick={() => setStep(s)}>{l}</button> : <span>{l}</span>}
          </li>
        ))}
      </ol>

      <div className="vw-body">
        {step !== "forma" && (
          <div className="vw-prev" aria-label="Podgląd bonu">
            <div className="vw-prev__card">{preview}</div>
            {form === "koperta" && giftOk && <p className="vw-prev__cap"><b>{giftLabel}</b>{to && <> · dla {to}</>}</p>}
          </div>
        )}

        <div className="vw-step" key={step + (done ? "-done" : "")}>
          {step === "forma" && (
            <>
              <h3 className="vw-q" tabIndex={-1}>Jaki bon chcesz podarować?</h3>
              <div className="vw-forms" role="radiogroup">
                <button type="button" className="vw-form" {...opt(form === "e")} onClick={() => { setForm("e"); setStep("prezent"); }}>
                  <span className="vw-form__img vw-form__img--e"><VoucherCard d={{ theme: THEMES[2], isAmount: true, main: "300 zł", to: "Ania", message: "Czas tylko dla Ciebie" }} /></span>
                  <b>E-bon</b>
                  <span>Na e-mail od razu albo w wybranym dniu. Ty wybierasz motyw.</span>
                </button>
                <button type="button" className="vw-form" {...opt(form === "koperta")} onClick={() => { setForm("koperta"); setStep("prezent"); }}>
                  <span className="vw-form__img"><PhysicalSet /></span>
                  <b>Bon w kopercie</b>
                  <span>Na grubym papierze, w torebce Privé. Odbiór w salonie albo Paczkomat.</span>
                </button>
              </div>
            </>
          )}

          {step === "prezent" && (
            <>
              <h3 className="vw-q" tabIndex={-1}>Co chcesz podarować?</h3>
              <div className="vw-kinds" role="radiogroup">
                {KINDS.map((o) => (
                  <button key={o.k} type="button" className="vw-opt" {...opt(kind === o.k)} onClick={() => setKind(o.k)}>
                    <b>{o.t}</b><span>{o.d}</span>
                  </button>
                ))}
              </div>

              {kind === "kwota" && (
                <div className="vw-reveal">
                  <p className="vw-sub">Wybierz kwotę</p>
                  <div className="vw-amounts" role="radiogroup">
                    {AMOUNTS.map((a) => <button key={a} type="button" className="vw-chip" {...opt(amount === a)} onClick={() => { setAmount(a); setCustom(""); }}>{zl(a)}</button>)}
                    <label className={`vw-chip vw-chip--in${amount === null && custom ? " is-on" : ""}`}>
                      <input inputMode="numeric" placeholder="Inna kwota" value={custom} onFocus={() => setAmount(null)} onChange={(e) => { setAmount(null); setCustom(e.target.value); }} aria-label="Inna kwota w złotych" />
                      <span>zł</span>
                    </label>
                  </div>
                  {amount === null && custom && !giftOk && <p className="vw-note">Kwota od {MIN_AMOUNT} do {MAX_AMOUNT} zł.</p>}
                </div>
              )}
              {kind === "zabieg" && (
                <div className="vw-reveal">
                  <p className="vw-sub">Wybierz zabieg</p>
                  <ul className="vw-list" role="radiogroup">
                    {TREATMENTS.map((t) => (
                      <li key={t.id}><button type="button" {...opt(trId === t.id)} onClick={() => setTrId(t.id)}>
                        <span><b>{t.name}</b><small>{t.for}</small></span><em>{zl(t.price)}</em>
                      </button></li>
                    ))}
                  </ul>
                </div>
              )}
              {kind === "zestaw" && (
                <div className="vw-reveal">
                  <p className="vw-sub">Wybierz zestaw</p>
                  <div className="vw-sets" role="radiogroup">
                    {SETS.map((s) => (
                      <button key={s.id} type="button" className="vw-set" {...opt(setId === s.id)} onClick={() => setSetId(s.id)}>
                        {s.season && <i>{s.season}</i>}
                        <b>{s.name}</b>
                        <span>{s.items.map((x) => x.name).join(" + ")}</span>
                        <em>{zl(setPrice(s))}</em>
                      </button>
                    ))}
                  </div>
                  <p className="vw-note">Po konsultacji specjalistka może zamienić zabiegi na inne o podobnej wartości, jeśli lepiej pasują do skóry.</p>
                </div>
              )}
            </>
          )}

          {step === "dla" && (
            <>
              <h3 className="vw-q" tabIndex={-1}>{form === "e" ? "Dla kogo jest bon?" : "Dla kogo jest bon?"}</h3>
              <p className="vw-lead">{form === "e" ? "Imiona i dedykacja pojawią się na bonie. Wszystko jest opcjonalne." : "Imię wpiszemy ręcznie na bonie w salonie. Możesz to pominąć."}</p>
              <div className="vw-fields">
                <label className="vw-f"><span>Dla</span><input value={to} maxLength={30} onChange={(e) => setTo(e.target.value)} placeholder="Imię osoby obdarowanej" autoComplete="off" /></label>
                <label className="vw-f"><span>Od</span><input value={from} maxLength={40} onChange={(e) => setFrom(e.target.value)} placeholder="Twoje imię" autoComplete="given-name" /></label>
                {form === "e" && (
                  <label className="vw-f"><span>Dedykacja <small>{msg.length}/140</small></span>
                    <textarea rows={3} maxLength={140} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Np. Wszystkiego najlepszego! Czas tylko dla Ciebie." />
                  </label>
                )}
              </div>
            </>
          )}

          {step === "wyglad" && (
            <>
              <h3 className="vw-q" tabIndex={-1}>{form === "e" ? "Wybierz wygląd bonu" : "Wybierz kolor bonu"}</h3>
              <p className="vw-lead">{form === "e" ? "Kliknij motyw, podgląd zmieni się od razu." : "Bon w kopercie jest czarny albo biały, zawsze w białej torebce Privé."}</p>
              {form === "e" ? (
                <div className="vw-themes" role="radiogroup">
                  {THEMES.map((t) => (
                    <button key={t.id} type="button" {...opt(themeId === t.id)} onClick={() => setThemeId(t.id)}>
                      <i style={{ background: t.bg }} /><span>{t.name}</span>{t.season && <small>na święta</small>}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="vw-kinds vw-kinds--2" role="radiogroup">
                  {([["czarny", "Czarny", "#141012"], ["bialy", "Biały", "#FFFFFF"]] as const).map(([k, l, c]) => (
                    <button key={k} type="button" className="vw-opt vw-opt--swatch" {...opt(paper === k)} onClick={() => setPaper(k)}>
                      <i style={{ background: c }} /><b>{l}</b>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {step === "dostawa" && (
            <>
              <h3 className="vw-q" tabIndex={-1}>{form === "e" ? "Gdzie i kiedy wysłać bon?" : "Jak odbierzesz bon?"}</h3>
              {form === "e" ? (
                <div className="vw-fields">
                  <div className="vw-kinds vw-kinds--2" role="radiogroup">
                    <button type="button" className="vw-opt" {...opt(send === "me")} onClick={() => setSend("me")}><b>Do mnie</b><span>Wręczysz go sam(a)</span></button>
                    <button type="button" className="vw-opt" {...opt(send === "them")} onClick={() => setSend("them")}><b>Prosto na jej / jego e-mail</b><span>{to ? `${to} dostanie bon jako niespodziankę` : "Niespodzianka na e-mail"}</span></button>
                  </div>
                  {send === "them" && <label className="vw-f vw-reveal"><span>E-mail osoby obdarowanej</span><input type="email" value={toEmail} onChange={(e) => setToEmail(e.target.value)} placeholder="adres@email.pl" /></label>}
                  <div className="vw-kinds vw-kinds--2" role="radiogroup">
                    <button type="button" className="vw-opt" {...opt(when === "now")} onClick={() => setWhen("now")}><b>Od razu</b><span>Po opłaceniu</span></button>
                    <button type="button" className="vw-opt" {...opt(when === "date")} onClick={() => setWhen("date")}><b>W wybranym dniu</b><span>Np. w urodziny albo w Wigilię</span></button>
                  </div>
                  {when === "date" && <label className="vw-f vw-reveal"><span>Dzień wysyłki</span><input type="date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} /></label>}
                  <label className="vw-f"><span>Twój e-mail</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Wyślemy na niego potwierdzenie" autoComplete="email" /></label>
                </div>
              ) : (
                <div className="vw-fields">
                  <div className="vw-kinds vw-kinds--2" role="radiogroup">
                    <button type="button" className="vw-opt" {...opt(pickup === "salon")} onClick={() => setPickup("salon")}><b>Odbiór w salonie</b><span>ul. Rajska 1, bez dopłaty</span></button>
                    <button type="button" className="vw-opt" {...opt(pickup === "inpost")} onClick={() => setPickup("inpost")}><b>Paczkomat InPost</b><span>Koszt wysyłki do ustalenia</span></button>
                  </div>
                  <label className="vw-f"><span>Twój e-mail</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Napiszemy, gdy bon będzie gotowy" autoComplete="email" /></label>
                </div>
              )}
            </>
          )}

          {step === "gotowe" && !done && (
            <>
              <h3 className="vw-q" tabIndex={-1}>Wszystko się zgadza?</h3>
              <dl className="vw-sum">
                <div><dt>Prezent</dt><dd>{giftLabel}</dd></div>
                {kind === "zestaw" && set && <div><dt>W zestawie</dt><dd>{set.items.map((i) => i.name).join(", ")}</dd></div>}
                <div><dt>Forma</dt><dd>{form === "e" ? `E-bon, motyw ${theme.name}` : `Bon w kopercie, ${paper === "czarny" ? "czarny" : "biały"}`}</dd></div>
                {(to || from) && <div><dt>Dla / od</dt><dd>{[to, from].map((x) => x || "—").join(" / ")}</dd></div>}
                <div><dt>{form === "e" ? "Wysyłka" : "Odbiór"}</dt><dd>{form === "e"
                  ? `${send === "me" ? "Na Twój e-mail" : `Na ${toEmail}`}, ${when === "now" ? "od razu" : new Date(date).toLocaleDateString("pl-PL", { day: "numeric", month: "long" })}`
                  : pickup === "salon" ? "W salonie, ul. Rajska 1" : "Paczkomat InPost"}</dd></div>
                <div><dt>Ważność</dt><dd>{VALID_MONTHS} miesięcy</dd></div>
              </dl>
              <div className="vw-total"><span>Do zapłaty</span><b>{zl(value)}</b>{form === "koperta" && pickup === "inpost" && <small>+ wysyłka</small>}</div>
              <button type="button" className="btn btn-primary vw-paybtn" onClick={pay}>Zapłać {zl(value)}</button>
              <p className="vw-secure">BLIK, Przelewy24, Apple Pay, Google Pay. Bez zakładania konta.</p>
            </>
          )}

          {step === "gotowe" && done && (
            <>
              <p className="vw-demo">Wersja pokazowa: płatność podłączymy w kolejnym etapie.</p>
              <h3 className="vw-q" tabIndex={-1}>Gotowe. {form === "e" ? (send === "them" ? (when === "date" ? "Bon czeka na swój dzień." : "Bon jest w drodze.") : "Bon jest na Twoim e-mailu.") : "Przygotowujemy Twój bon."}</h3>
              <ol className="vw-next">
                {form === "e" ? (
                  <>
                    <li>{send === "them" ? `${to || "Obdarowana osoba"} dostanie e-mail z bonem w PDF${when === "date" ? ` ${new Date(date).toLocaleDateString("pl-PL", { day: "numeric", month: "long" })}` : ""}.` : "Masz bon w PDF: wydrukuj go albo prześlij dalej."}</li>
                    <li>Przy rezerwacji wystarczy podać kod <b>{done.code}</b>.</li>
                    <li>W salonie recepcja skanuje kod QR z bonu.</li>
                  </>
                ) : (
                  <>
                    <li>Pakujemy bon {paper === "czarny" ? "czarny" : "biały"} do torebki Privé.</li>
                    <li>{pickup === "salon" ? "Napiszemy, gdy będzie gotowy do odbioru." : "Wyślemy do Paczkomatu i prześlemy numer przesyłki."}</li>
                    <li>Kod na bonie: <b>{done.code}</b>. Recepcja skanuje go przy wizycie.</li>
                  </>
                )}
              </ol>
              <button type="button" className="vw-link" onClick={() => { setDone(null); setStep("forma"); setForm(null); setKind(null); }}>Stwórz kolejny bon</button>
            </>
          )}

          {step !== "forma" && step !== "gotowe" && (
            <div className="vw-nav">
              <button type="button" className="vw-back" onClick={() => go(-1)}>Wstecz</button>
              <button type="button" className="btn btn-dark vw-next-btn" disabled={!canNext} onClick={() => go(1)}>
                {STEPS[idx + 1][0] === "gotowe" ? "Podsumowanie" : "Dalej"}
              </button>
            </div>
          )}
          {step === "gotowe" && !done && (
            <div className="vw-nav vw-nav--static"><button type="button" className="vw-back" onClick={() => go(-1)}>Wstecz</button></div>
          )}
        </div>
      </div>
    </div>
  );
}

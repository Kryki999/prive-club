"use client";
/* Panel bonów: elementy po stronie przeglądarki.
   - Who: „Obsługuje” (konto jest wspólne, imię zapamiętujemy w tej przeglądarce), By: to imię w każdym formularzu,
   - Scanner: skanowanie kodu QR kamerą, RedeemAmount: kwota z szybkim „Całość”,
   - NewVoucherFields: rodzaj bonu z gotowych zabiegów i zestawów, Confirm: przycisk z potwierdzeniem. */
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import jsQR from "jsqr";
import { AMOUNTS, SETS, TREATMENTS, setPrice } from "@/data/vouchery";

const KEY = "pv_panel_who";
const EVT = "pv-who";
const readWho = () => { try { return localStorage.getItem(KEY) || ""; } catch { return ""; } };

export function Who() {
  const [v, setV] = useState("");
  useEffect(() => setV(readWho()), []);
  return (
    <label className="pn-who" title="Imię zapisuje się w historii przy każdej akcji">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></svg>
      <input value={v} placeholder="Kto obsługuje?" maxLength={30} aria-label="Kto obsługuje" onChange={(e) => {
        setV(e.target.value);
        try { localStorage.setItem(KEY, e.target.value); } catch {}
        window.dispatchEvent(new Event(EVT));
      }} />
    </label>
  );
}

export function By() {
  const [v, setV] = useState("");
  useEffect(() => {
    const f = () => setV(readWho());
    f(); window.addEventListener(EVT, f); window.addEventListener("storage", f);
    return () => { window.removeEventListener(EVT, f); window.removeEventListener("storage", f); };
  }, []);
  return <input type="hidden" name="by" value={v} />;
}

export function Confirm({ children, text, className }: { children: React.ReactNode; text: string; className?: string }) {
  return <button className={className} type="submit" onClick={(e) => { if (!confirm(text)) e.preventDefault(); }}>{children}</button>;
}

/** Kwota realizacji: pole + „Całość”, przed wysłaniem pyta o potwierdzenie z kwotą. */
export function RedeemAmount({ balance }: { balance: number }) {
  const [v, setV] = useState("");
  const zl = (n: number) => `${(n / 100).toLocaleString("pl-PL")} zł`;
  return (
    <>
      <div className="pn-amount">
        <input name="amount" inputMode="decimal" placeholder="0" value={v} onChange={(e) => setV(e.target.value)} aria-label="Kwota w złotych" required />
        <span>zł</span>
      </div>
      <div className="pn-quick">
        <button type="button" className="pn-pill" onClick={() => setV(String(balance / 100))}>Całość: {zl(balance)}</button>
      </div>
      <input name="note" className="pn-input" placeholder="Zabieg lub notatka (opcjonalnie)" />
      <button className="pn-btn pn-btn--dark pn-btn--wide" type="submit" onClick={(e) => {
        const n = parseFloat(v.replace(",", "."));
        if (!(n > 0)) return;
        if (!confirm(`Zrealizować ${n.toLocaleString("pl-PL")} zł z tego bonu?`)) e.preventDefault();
      }}>Zrealizuj</button>
    </>
  );
}

type Kind = "kwota" | "zabieg" | "zestaw";

/** Nowy bon: rodzaj, wartość i zawartość. Zabiegi i zestawy z oferty bonów, można też wpisać własne. */
export function NewVoucherFields() {
  const [kind, setKind] = useState<Kind>("kwota");
  const [format, setFormat] = useState<"fizyczny" | "e">("fizyczny");
  const [value, setValue] = useState("300");
  const [pick, setPick] = useState("");
  const [title, setTitle] = useState("");
  const [items, setItems] = useState("");

  const choose = (k: Kind, id: string) => {
    setPick(id);
    if (k === "zabieg") { const t = TREATMENTS.find((x) => x.id === id); if (t) { setTitle(t.name); setValue(String(t.price)); setItems(`${t.name}; ${t.price}`); } }
    if (k === "zestaw") { const s = SETS.find((x) => x.id === id); if (s) { setTitle(s.name); setValue(String(setPrice(s))); setItems(s.items.map((i) => `${i.name}; ${i.price}`).join("\n")); } }
    if (id === "inny") { setTitle(""); setItems(""); setValue(""); }
  };
  const switchKind = (k: Kind) => { setKind(k); setPick(""); setTitle(""); setItems(""); setValue(k === "kwota" ? "300" : ""); };
  const list = kind === "zabieg" ? TREATMENTS.map((t) => [t.id, t.name, t.price] as const) : SETS.map((s) => [s.id, s.name, setPrice(s)] as const);

  return (
    <>
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="format" value={format} />
      <div className="pn-group">
        <p className="pn-label">Rodzaj</p>
        <div className="pn-seg">
          {([["kwota", "Kwota"], ["zabieg", "Zabieg"], ["zestaw", "Zestaw"]] as const).map(([k, l]) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => switchKind(k)}>{l}</button>
          ))}
        </div>
        <div className="pn-seg">
          {([["fizyczny", "Bon fizyczny"], ["e", "E-bon"]] as const).map(([k, l]) => (
            <button key={k} type="button" aria-pressed={format === k} onClick={() => setFormat(k)}>{l}</button>
          ))}
        </div>
      </div>

      {kind === "kwota" ? (
        <div className="pn-group">
          <p className="pn-label">Kwota</p>
          <div className="pn-quick">
            {AMOUNTS.map((a) => <button key={a} type="button" className="pn-pill" aria-pressed={value === String(a)} onClick={() => setValue(String(a))}>{a} zł</button>)}
          </div>
          <div className="pn-amount"><input name="value" inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value)} aria-label="Kwota w złotych" required /><span>zł</span></div>
        </div>
      ) : (
        <div className="pn-group">
          <p className="pn-label">{kind === "zabieg" ? "Zabieg" : "Zestaw"}</p>
          <div className="pn-options">
            {list.map(([id, name, price]) => (
              <button key={id} type="button" aria-pressed={pick === id} onClick={() => choose(kind, id)}><span>{name}</span><b>{price} zł</b></button>
            ))}
            <button type="button" aria-pressed={pick === "inny"} onClick={() => choose(kind, "inny")}><span>Inny, wpiszę sam</span></button>
          </div>
          {pick === "inny" && (
            <>
              <input name="title" className="pn-input" placeholder="Nazwa na bonie" value={title} onChange={(e) => setTitle(e.target.value)} required />
              <textarea name="items" className="pn-input" rows={kind === "zestaw" ? 3 : 1} value={items} onChange={(e) => setItems(e.target.value)} placeholder={kind === "zestaw" ? "Zabiegi: jeden w linii, np. Masaż Kobido; 280" : "Zabieg, np. Masaż Kobido"} required />
              <div className="pn-amount"><input name="value" inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Wartość" aria-label="Wartość w złotych" required /><span>zł</span></div>
            </>
          )}
          {pick && pick !== "inny" && (
            <>
              <input type="hidden" name="title" value={title} /><input type="hidden" name="items" value={items} /><input type="hidden" name="value" value={value} />
              {kind === "zestaw" && <p className="pn-picked"><b>W zestawie:</b> {items.split("\n").map((l) => l.split(";")[0]).join(", ")}</p>}
            </>
          )}
        </div>
      )}
    </>
  );
}

const CODE_RE = /PRV-?[A-Z0-9]{4}-?[A-Z0-9]{2}/i;

export function Scanner({ label = "Skanuj kod QR" }: { label?: string }) {
  const [open, setOpen] = useState(false);
  const [err, setErr] = useState(false);
  const [run, setRun] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    let stream: MediaStream | null = null, raf = 0, stop = false;
    const canvas = document.createElement("canvas"), ctx = canvas.getContext("2d", { willReadFrequently: true })!;
    setErr(false);
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
        const el = video.current!; el.srcObject = stream; await el.play();
        const tick = () => {
          if (stop) return;
          if (el.readyState >= 2 && el.videoWidth) {
            const w = 640, h = Math.round((el.videoHeight / el.videoWidth) * w);
            canvas.width = w; canvas.height = h; ctx.drawImage(el, 0, 0, w, h);
            const r = jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: "dontInvert" });
            const m = r?.data.toUpperCase().match(CODE_RE);
            if (m) {
              stop = true; navigator.vibrate?.(60); setOpen(false);
              router.push(`/panel/bon/${m[0].replace(/^PRV-?(\w{4})-?(\w{2})$/, "PRV-$1-$2")}`);
              return;
            }
          }
          raf = requestAnimationFrame(tick);
        };
        tick();
      } catch { setErr(true); }
    })();
    return () => { stop = true; cancelAnimationFrame(raf); stream?.getTracks().forEach((t) => t.stop()); };
  }, [open, run, router]);

  const typeCode = () => { setOpen(false); setTimeout(() => (document.querySelector<HTMLInputElement>("input[name=q]"))?.focus(), 50); };

  return (
    <>
      <button type="button" className="pn-btn pn-btn--dark" onClick={() => setOpen(true)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M7 12h10" /></svg>
        {label}
      </button>
      {open && (
        <div className="pn-scan" role="dialog" aria-modal="true" aria-label="Skanowanie kodu QR">
          <div className="pn-scan__bar">
            <b>Skanuj kod z bonu</b>
            <button type="button" className="pn-scan__x" onClick={() => setOpen(false)} aria-label="Zamknij">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          {err ? (
            <div className="pn-scan__err">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h2l1.5-2h6l1.5 2h2A2.5 2.5 0 0 1 21 7.5v10a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z" /><circle cx="12" cy="12.5" r="3.5" /><path d="M3 3l18 18" /></svg>
              <h2>Brak dostępu do kamery</h2>
              <p>Zezwól przeglądarce na użycie aparatu (ikona kłódki przy adresie strony) i spróbuj ponownie. Możesz też wpisać kod z bonu.</p>
              <div className="pn-scan__btns">
                <button type="button" className="pn-btn pn-btn--light" onClick={() => setRun((n) => n + 1)}>Spróbuj ponownie</button>
                <button type="button" className="pn-btn pn-btn--ghost" onClick={typeCode}>Wpisz kod ręcznie</button>
              </div>
            </div>
          ) : (
            <>
              <div className="pn-scan__view">
                <video ref={video} playsInline muted />
                <div className="pn-scan__frame" aria-hidden="true" />
              </div>
              <p className="pn-scan__hint">Ustaw kod QR w ramce. Bon otworzy się sam.</p>
            </>
          )}
        </div>
      )}
    </>
  );
}

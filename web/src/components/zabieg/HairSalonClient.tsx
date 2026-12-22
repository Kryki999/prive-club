"use client";
/* Interaktywne części działu Salon fryzjerski (układ v2): galeria, menu usług, ankieta. */
import { toView } from "@/lib/to-view";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Feature } from "@/data/kategorie";
import type { SalonLook, SalonPriceCard } from "@/data/fryzjer";
import { Ico } from "./HairPrice";
import { PhotoView, type Photo } from "./PhotoView";

const Ic = ({ id = "i-arrow" }: { id?: string }) => <svg aria-hidden="true"><use href={`#${id}`} /></svg>;
type Open = { items: Photo[]; at: number } | null;

/* ── Galeria ── */
const STEP = 8;
export function HairGallery({ looks }: { looks: SalonLook[] }) {
  const tags = ["Wszystkie", ...Array.from(new Set(looks.map((l) => l.tag)))];
  const [t, setT] = useState("Wszystkie");
  const [n, setN] = useState(STEP);
  const [v, setV] = useState<Open>(null);
  const list = t === "Wszystkie" ? looks : looks.filter((l) => l.tag === t);
  return (
    <div className="hgl">
      <div className="hgl__chips" role="group" aria-label="Filtruj fryzury">
        {tags.map((x) => <button key={x} type="button" aria-pressed={x === t} onClick={(e) => { setT(x); setN(STEP); toView(e.currentTarget); }}>{x}</button>)}
      </div>
      <div className={`hgl__grid${n === STEP ? " is-first" : ""}`}>
        {list.slice(0, n).map((l, k) => (
          <button type="button" className="hgl__item" key={l.img} onClick={() => setV({ items: list, at: k })} aria-label={`Powiększ zdjęcie: ${l.svc}, ${l.title}`}>
            <span className="hgl__img">
              <Image src={l.img} alt={`${l.svc}: ${l.title}`} fill sizes="(max-width: 760px) 50vw, 25vw" />
              {l.ba && <span className="slt__ba">Przed i po</span>}
              <span className="hgl__zoom"><Ic id="i-plus" /></span>
            </span>
            <span className="hgl__cap">{l.title}</span>
          </button>
        ))}
      </div>
      {list.length > n && <button type="button" className="btn btn-ghost sgl__more" onClick={() => setN(n + STEP)}>Pokaż więcej fryzur <span className="btn__ic"><Ic id="i-plus" /></span></button>}
      {v && <PhotoView {...v} onClose={() => setV(null)} />}
    </div>
  );
}

/* ── Menu usług: telefon = rozwijana lista, komputer = lista po lewej i szczegóły po prawej ── */
export type MenuItem = { slug: string; name: string; href: string; img: string; price: string; lead: string; chips: string[]; film: { title: string; dur?: string } | null; photos: Photo[] };

function Detail({ x, onPhoto }: { x: MenuItem; onPhoto: (at: number) => void }) {
  return (
    <div className="hmn__in">
      <div className={`hmn__pics hmn__pics--${Math.min(3, x.photos.length)}`}>
        {x.photos.slice(0, 3).map((p, k) => (
          <button type="button" className="hmn__pic" key={p.img} onClick={() => onPhoto(k)} aria-label={`Powiększ zdjęcie: ${p.title}`}>
            <Image src={p.img} alt={`${x.name}: ${p.title}`} fill sizes="(max-width: 900px) 60vw, 25vw" />
            {p.ba && <span className="slt__ba">Przed i po</span>}
            {k === 2 && x.photos.length > 3 ? <span className="hmn__more">+{x.photos.length - 3}</span> : <span className="hgl__zoom"><Ic id="i-plus" /></span>}
          </button>
        ))}
      </div>
      <p className="hmn__lead">{x.lead}</p>
      <ul className="hmn__chips">{x.chips.map((c) => <li key={c}><Ic id="i-check" />{c}</li>)}</ul>
      <div className="hmn__cta">
        <a className="btn btn-book" href="#kontakt" data-book="" data-book-src="Menu usług fryzjera" data-book-what={x.name}>Umów się <span className="btn__ic"><Ic id="i-cal" /></span></a>
        <a className="hmn__link" href={x.href}>Wszystko o usłudze <Ic /></a>
        {x.film && <a className="reel hmn__link hmn__film" href="#" data-reel="" data-title={x.film.title} data-cat="Salon fryzjerski"><Ic id="i-play" /> Film</a>}
      </div>
    </div>
  );
}

export function HairMenu({ items }: { items: MenuItem[] }) {
  const [a, setA] = useState(0);
  const [shut, setShut] = useState(false); // telefon: otwartą usługę można zwinąć; na komputerze zawsze któraś jest wybrana
  const [v, setV] = useState<Open>(null);
  const pick = (k: number, el: HTMLElement) => {
    if (k === a) { setShut(!shut); return; }
    setA(k); setShut(false);
    // telefon: poprzednia usługa zwija się nad palcem, więc pilnujemy, żeby wybrany wiersz został na ekranie
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const top = el.getBoundingClientRect().top;
      if (matchMedia("(max-width: 900px)").matches && (top < 80 || top > innerHeight * .5)) scrollTo({ top: scrollY + top - 84, behavior: "smooth" });
    }));
  };
  return (
    <div className="hmn">
      <ol className="hmn__list">
        {items.map((x, k) => {
          const on = k === a;
          return (
            <li key={x.slug} className={`${on ? "is-on" : ""}${on && !shut ? " is-open" : ""}`}>
              <button type="button" className="hmn__row" aria-expanded={on && !shut} onClick={(e) => pick(k, e.currentTarget)}>
                <span className="hmn__th"><Image src={x.img} alt="" fill sizes="64px" /></span>
                <span className="hmn__n">{x.name}</span>
                <span className="hmn__p">{x.price}</span>
                <span className="hmn__pm" aria-hidden="true" />
              </button>
              {on && !shut && <div className="hmn__fold"><Detail x={x} onPhoto={(at) => setV({ items: x.photos, at })} /></div>}
            </li>
          );
        })}
      </ol>
      <div className="hmn__panel" aria-live="polite">
        <div key={items[a].slug} className="hmn__pan">
          <p className="hmn__t">{items[a].name}<span>{items[a].price}</span></p>
          <Detail x={items[a]} onPhoto={(at) => setV({ items: items[a].photos, at })} />
        </div>
      </div>
      {v && <PhotoView {...v} onClose={() => setV(null)} />}
    </div>
  );
}

/* ── Ankieta: problem → długość włosów → usługa z ceną ── */
type F = Extract<Feature, { kind: "needs" }>;
const LEN = ["Krótkie", "Średnie", "Długie", "Bardzo długie"];
const ROW: Record<string, string[]> = { // które wiersze cennika pokazać w wyniku
  puszenie: ["Prostowanie keratynowe"], zniszczone: ["Rekonstrukcja włosów"], koncowki: ["Polerowanie Split-Ender"],
  kolor: ["Jeden kolor", "Sombre i ombre"], objetosc: ["Flising i trwała"], zmiana: ["Strzyżenie", "Modelowanie"],
};
export function HairQuiz({ f, prices }: { f: F; prices: SalonPriceCard[] }) {
  const [id, setId] = useState<string | null>(null);
  const [len, setLen] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const x = f.list.find((q) => q.id === id);
  const noLen = id === "dlugosc"; // przedłużanie wyceniamy indywidualnie, długość nic nie zmienia
  const step = !x ? 1 : len === null && !noLen ? 2 : 3;
  const move = (fn: () => void) => { fn(); requestAnimationFrame(() => { const b = box.current; if (b && b.getBoundingClientRect().top < 70) scrollTo({ top: scrollY + b.getBoundingClientRect().top - 84, behavior: "smooth" }); }); };
  const rows = x && len !== null ? prices.flatMap((c) => c.rows).filter((r) => ROW[x.id]?.includes(r.name) && r.v[len]) : [];
  return (
    <div className="hqz" ref={box}>
      <div className="hqz__side">
        <h2 className="h2 tp-h">Nie wiesz, <em>co wybrać?</em></h2>
        <p className="tp-sub">Dwa pytania i podpowiemy usługę razem z ceną dla Twoich włosów.</p>
      </div>
      <div className="hqz__card">
        <div className="hqz__top">
          {step > 1 ? <button type="button" className="hqz__back" onClick={() => move(() => { if (step === 3 && !noLen) setLen(null); else { setId(null); setLen(null); } })}><Ic /> Wróć</button> : <span>Pytanie 1 z 2</span>}
          {step === 2 && <span>Pytanie 2 z 2</span>}
          {step === 3 && <button type="button" className="hqz__again" onClick={() => move(() => { setId(null); setLen(null); })}>Zacznij od nowa</button>}
        </div>
        <div className="hqz__prog" aria-hidden="true"><i style={{ width: `${step === 1 ? 33 : step === 2 ? 66 : 100}%` }} /></div>
        <div className="hqz__body" key={step} aria-live="polite">
          {step === 1 && <>
            <h3 className="hqz__q">Co chcesz zmienić we włosach?</h3>
            <div className="hqz__opts">
              {f.list.map((q) => (
                <button type="button" key={q.id} onClick={() => move(() => setId(q.id))}>
                  <span className="hqz__th"><Image src={q.img} alt="" fill sizes="64px" /></span><b>{q.label}</b><Ic />
                </button>
              ))}
            </div>
          </>}
          {step === 2 && <>
            <h3 className="hqz__q">Jakiej długości są Twoje włosy?</h3>
            <div className="hqz__len">
              {LEN.map((l, k) => <button type="button" key={l} onClick={() => move(() => setLen(k))}><Ico i={k} /><b>{l}</b></button>)}
            </div>
          </>}
          {step === 3 && x && (
            <div className="hqz__res">
              <span className="hqz__img"><Image src={x.img} alt={x.name} fill sizes="(max-width: 900px) 100vw, 30vw" /></span>
              <div className="hqz__txt">
                <p className="hqz__k">Dla Ciebie</p>
                <h3 className="hqz__t">{x.name}</h3>
                <p className="hqz__why">{x.why}</p>
                <div className="hqz__pr">
                  {rows.length ? rows.map((r) => <p key={r.name}><span>{rows.length > 1 ? r.name : "Cena"}, włosy {LEN[len!].toLowerCase()}</span><b>{r.v[len!]}</b></p>) : <p><span>Cena</span><b>{x.from ?? "na konsultacji"}</b></p>}
                </div>
                <div className="hmn__cta">
                  <a className="btn btn-book" href="#kontakt" data-book="" data-book-src={`Ankieta fryzjera: ${x.label}${len !== null ? `, włosy ${LEN[len].toLowerCase()}` : ""}`} data-book-what={x.name}>Umów się <span className="btn__ic"><Ic id="i-cal" /></span></a>
                  <a className="hmn__link" href={x.href}>Wszystko o usłudze <Ic /></a>
                </div>
                {x.alt && <a className="hnd__alt hqz__alt" href={x.alt.href}><span><b>Możesz też: {x.alt.name}</b>{x.alt.why}</span><Ic /></a>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

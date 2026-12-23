"use client";
/* Zgoda na cookies (baner) + wczytywanie narzędzi dopiero po zgodzie.
   - Google Analytics 4: NEXT_PUBLIC_GA_ID (np. G-XXXX), tylko po zgodzie „analityczne”.
   - Google Ads (pomiar konwersji): ADS_ID z lib/lead.ts, tylko po zgodzie „marketingowe”.
   - Piksel Meta: NEXT_PUBLIC_META_PIXEL_ID, tylko po zgodzie „marketingowe”.
   Domyślny stan zgód Google (Consent Mode v2: wszystko „denied”) ustawia skrypt w layout.tsx, zanim cokolwiek się wczyta.
   Wybór zapisujemy w localStorage (pv_consent) na 12 miesięcy. Link „Ustawienia cookies” w stopce otwiera baner ponownie. */
import { useEffect, useState } from "react";
import { ADS_ID, readSource } from "@/lib/lead";

type Choice = { analytics: boolean; marketing: boolean; ts: number; v: 1 };
const KEY = "pv_consent";
const YEAR = 365 * 24 * 3600 * 1000;
const GA = process.env.NEXT_PUBLIC_GA_ID;
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID;
type W = Window & { gtag?: (...a: unknown[]) => void; fbq?: ((...a: unknown[]) => void) & { q?: unknown[] }; _fbq?: unknown; dataLayer?: unknown[] };

function read(): Choice | null {
  try { const c = JSON.parse(localStorage.getItem(KEY) || "null"); return c && Date.now() - c.ts < YEAR ? c : null; } catch { return null; }
}
function script(src: string) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s);
}
/* brak zgody = usuwamy też cookies, które zostały po wcześniejszej zgodzie (Google i Meta zapisują je na domenie głównej) */
function clear(c: Choice) {
  const host = location.hostname, root = host.split(".").slice(-2).join(".");
  document.cookie.split(";").map((x) => x.split("=")[0].trim()).forEach((n) => {
    const an = /^(_ga|_gid|_gat)/.test(n), mk = /^(_fbp|_fbc|_gcl)/.test(n);
    if (!(an && !c.analytics) && !(mk && !c.marketing)) return;
    ["", `;domain=${host}`, `;domain=.${host}`, `;domain=.${root}`].forEach((d) => { document.cookie = `${n}=;path=/;max-age=0${d}`; });
  });
}
/* Zgoda wyrażona dopiero na kolejnej podstronie: w adresie nie ma już gclid, więc Google Ads nie wiedziałby, że to wejście z reklamy.
   Numer kliknięcia z pierwszej strony tej wizyty (pv_src) zapisujemy w tym samym pliku cookie, którego używa Google (_gcl_aw, 90 dni). Tylko po zgodzie marketingowej. */
function keepAdClick() {
  if (/[?&]gclid=/.test(location.search)) return; // jest w adresie: zapisze go sam skrypt Google
  const src = readSource(), id = src?.gclid;
  if (!src || !id || !/^[\w-]{10,300}$/.test(id)) return;
  const ts = Math.floor(Date.parse(src.ts) / 1000);
  const old = Number(document.cookie.match(/(?:^|; )_gcl_aw=GCL\.(\d+)\./)?.[1] ?? 0);
  if (!ts || old >= ts) return;
  const root = location.hostname.split(".").slice(-2).join(".");
  document.cookie = `_gcl_aw=GCL.${ts}.${id};path=/;max-age=${90 * 24 * 3600};SameSite=Lax${location.hostname === "localhost" ? "" : `;domain=.${root}`}`;
}
function apply(c: Choice) {
  clear(c);
  if (c.marketing) keepAdClick();
  const w = window as W;
  w.gtag?.("consent", "update", {
    analytics_storage: c.analytics ? "granted" : "denied",
    ad_storage: c.marketing ? "granted" : "denied",
    ad_user_data: c.marketing ? "granted" : "denied",
    ad_personalization: c.marketing ? "granted" : "denied",
  });
  // jeden skrypt Google dla obu narzędzi; które działają, decydują zgody
  const google = [GA && c.analytics && GA, c.marketing && ADS_ID].filter(Boolean) as string[];
  if (google.length) {
    script(`https://www.googletagmanager.com/gtag/js?id=${google[0]}`);
    w.gtag?.("js", new Date());
    // Google Ads: tylko konwersje, bez wysyłania listy oglądanych podstron
    google.forEach((id) => (id === ADS_ID ? w.gtag?.("config", id, { send_page_view: false }) : w.gtag?.("config", id)));
  }
  if (PIXEL && c.marketing && !w.fbq) {
    const f = function (...a: unknown[]) { (f.q ||= []).push(a); } as ((...a: unknown[]) => void) & { q?: unknown[]; queue?: unknown[]; callMethod?: unknown; loaded?: boolean; version?: string; push?: unknown };
    f.queue = f.q = []; f.loaded = true; f.version = "2.0"; f.push = f;
    w.fbq = f; w._fbq = f;
    script("https://connect.facebook.net/en_US/fbevents.js");
    w.fbq("init", PIXEL); w.fbq("track", "PageView");
  }
}

export function Consent() {
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [an, setAn] = useState(false);
  const [mk, setMk] = useState(false);

  useEffect(() => {
    if (location.pathname.startsWith("/panel")) return; // panel bonów: bez banera i bez narzędzi
    const c = read();
    if (c) { apply(c); setAn(c.analytics); setMk(c.marketing); } else setOpen(true);
    const reopen = (e: Event) => { e.preventDefault(); const c2 = read(); setAn(!!c2?.analytics); setMk(!!c2?.marketing); setMore(true); setOpen(true); };
    const onClick = (e: MouseEvent) => { if ((e.target as Element)?.closest?.("[data-cookies]")) reopen(e); };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const save = (analytics: boolean, marketing: boolean) => {
    const prev = read();
    const c: Choice = { analytics, marketing, ts: Date.now(), v: 1 };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {}
    apply(c);
    // wycofanie zgody: narzędzia już wczytane przestają działać dopiero po przeładowaniu strony
    if (prev && ((prev.analytics && !analytics) || (prev.marketing && !marketing))) setTimeout(() => location.reload(), 50);
    setOpen(false); setMore(false);
  };

  if (!open) return null;
  return (
    <div className={more ? "ck" : "ck ck--mini"} role="dialog" aria-label="Ustawienia plików cookies" aria-live="polite">
      <p className="ck__t">Pliki cookies</p>
      <p className="ck__p">Niezbędne pliki działają zawsze. Analityczne i marketingowe (Google, Meta) włączymy tylko za Twoją zgodą. Pomagają nam ulepszać stronę i mierzyć skuteczność reklam. <a href="/polityka-prywatnosci#s7">Więcej w polityce prywatności</a></p>
      {/* telefon: krótki pasek, żeby nie zasłaniał tytułu i przycisków; pełny opis po „Ustawienia” */}
      <p className="ck__p ck__p--s">Za Twoją zgodą używamy cookies Google i Meta do statystyk i mierzenia reklam. <a href="/polityka-prywatnosci#s7">Polityka</a> · <button type="button" onClick={() => setMore(true)}>Ustawienia</button></p>
      {more && (
        <div className="ck__opts">
          <label className="ck__opt is-off"><span><b>Niezbędne</b>Zapamiętują Twój wybór i działanie formularza.</span><input type="checkbox" checked disabled /></label>
          <label className="ck__opt"><span><b>Analityczne</b>Google Analytics: jak korzystasz ze strony.</span><input type="checkbox" checked={an} onChange={(e) => setAn(e.target.checked)} /></label>
          <label className="ck__opt"><span><b>Marketingowe</b>Piksel Meta i reklamy Google: skuteczność reklam.</span><input type="checkbox" checked={mk} onChange={(e) => setMk(e.target.checked)} /></label>
        </div>
      )}
      <div className="ck__btns">
        <button type="button" className="ck__b ck__b--main" onClick={() => save(true, true)}>Akceptuję wszystkie</button>
        <button type="button" className="ck__b" onClick={() => save(false, false)}>Odrzucam</button>
        {more
          ? <button type="button" className="ck__b ck__b--link" onClick={() => save(an, mk)}>Zapisz wybór</button>
          : <button type="button" className="ck__b ck__b--link" onClick={() => setMore(true)}>Ustawienia</button>}
      </div>
    </div>
  );
}

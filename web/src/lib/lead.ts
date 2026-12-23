/* Pozyskiwanie klientów: wspólne dane i logika po stronie przeglądarki.
   - godziny otwarcia salonu (czas warszawski) → „Otwarte do 20:00” / „Otwieramy jutro o 8:00”;
   - źródło wejścia (pierwsza strona w sesji, UTM, fbclid, gclid, referrer) → trafia do maila ze zgłoszeniem;
   - zdarzenia do analityki (gtag dla Google, fbq dla Pixela Meta), jeśli są na stronie. */

import { pageview } from "@vercel/analytics";

export const PHONE = "+48506815708";
export const PHONE_L = "506 815 708";
export const BOOKSY = "https://booksy.com/pl-pl/98864_prive-beauty-hair_salon-kosmetyczny_20383_gdansk";

/* Oferta konsultacji: jedno miejsce na słowa. „Bezpłatna” dopiszemy, gdy salon potwierdzi. */
export const OFFER = {
  title: "Umów konsultację",
  short: "Konsultacja",
  sub: "Zostaw numer. Oddzwonimy, doradzimy zabieg i dobierzemy termin.",
};

/* pon.–pt. 8–20, sob. 8–16, niedz. zamknięte */
const HOURS: Record<number, [number, number] | null> = { 0: null, 1: [8, 20], 2: [8, 20], 3: [8, 20], 4: [8, 20], 5: [8, 20], 6: [8, 16] };
const DAYS = ["w niedzielę", "w poniedziałek", "we wtorek", "w środę", "w czwartek", "w piątek", "w sobotę"];

export function warsawNow() {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Warsaw", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
  const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.find((x) => x.type === "weekday")!.value);
  const h = Number(p.find((x) => x.type === "hour")!.value) % 24;
  const m = Number(p.find((x) => x.type === "minute")!.value);
  return { wd, t: h + m / 60 };
}

export type Hours = { open: boolean; label: string; callback: string };
export function salonHours(): Hours {
  const { wd, t } = warsawNow();
  const today = HOURS[wd];
  if (today && t >= today[0] && t < today[1]) return { open: true, label: `Otwarte do ${today[1]}:00`, callback: "Oddzwonimy najszybciej, jak to możliwe, zwykle tego samego dnia." };
  if (today && t < today[0]) return { open: false, label: `Otwieramy dziś o ${today[0]}:00`, callback: `Salon jest jeszcze zamknięty. Zadzwonimy dziś od ${today[0]}:00.` };
  for (let k = 1; k <= 7; k++) {
    const d = (wd + k) % 7, h = HOURS[d];
    if (h) {
      const when = k === 1 ? "jutro" : DAYS[d];
      return { open: false, label: `Otwieramy ${when} o ${h[0]}:00`, callback: `Salon jest teraz zamknięty. Zadzwonimy ${when} od ${h[0]}:00.` };
    }
  }
  return { open: false, label: "", callback: "" };
}

/* źródło wejścia: zapisane przy pierwszej stronie w sesji, żeby zgłoszenie z trzeciej podstrony dalej wiedziało, z jakiej reklamy przyszło */
export type Source = { landing: string; ref: string; utm: Record<string, string>; fbclid?: string; gclid?: string; ts: string };
const KEY = "pv_src";
export function captureSource() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(location.search);
    const utm: Record<string, string> = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((k) => { const v = q.get(k); if (v) utm[k] = v; });
    const s: Source = { landing: location.pathname + location.search, ref: document.referrer, utm, fbclid: q.get("fbclid") ?? undefined, gclid: q.get("gclid") ?? undefined, ts: new Date().toISOString() };
    sessionStorage.setItem(KEY, JSON.stringify(s));
  } catch { /* prywatny tryb: bez źródła */ }
}
export function readSource(): Source | null {
  try { const v = sessionStorage.getItem(KEY); return v ? JSON.parse(v) : null; } catch { return null; }
}

/* Google Ads, konto PRIVE: identyfikator i etykiety działań powodujących konwersję (Cele → Konwersje → działanie → fragment kodu zdarzenia).
   Są jawne, nie są hasłami. Pusta etykieta = tego działania jeszcze nie wysyłamy. Nie mylić z kontem kliniki. */
export const ADS_ID = "AW-992486955";
const ADS_LABELS: Record<"lead" | "phone" | "booksy", string> = {
  lead: "Gz6-CL67w74dEKvMoNkD", // „Formularz”
  phone: "nOGMCLi7w74dEKvMoNkD", // „Kliknięcia/kopia - telefon”
  booksy: "qhw0CMG7w74dEKvMoNkD", // „Booksy”
};

/* Licznik kontaktów w Vercel Analytics (bez cookies, więc liczy też osoby bez zgody): umowna strona /licznik-kontakt-<co>-<skąd>.
   Wysyłamy tylko rodzaj kontaktu i ogólne źródło; żadnego numeru kliknięcia ani nazwy zabiegu. Raz na otwarcie strony dla danego rodzaju. */
const counted = new Set<string>();
function countOnce(name: string) {
  if (counted.has(name)) return;
  counted.add(name);
  const s = readSource(), q = s?.landing ?? "";
  const from = s?.gclid || /[?&](gclid|gbraid|wbraid|gad_source|gad_campaignid)=/.test(q) ? "google-ads"
    : s?.fbclid || /facebook\.com|instagram\.com/.test(s?.ref ?? "") ? "meta" : "inne";
  const path = `/licznik-${name}-${from}`;
  pageview({ route: path, path });
}
const countContact = (event: "lead" | "phone" | "booksy") => countOnce(`kontakt-${{ lead: "formularz", phone: "telefon", booksy: "booksy" }[event]}`);

/* Droga do kontaktu, te same zasady co wyżej:
     umow-1-otwarcie          → otwarto panel „Umów się”,
     umow-2-wybor-<co>        → co wybrano w panelu (telefon, booksy, formularz; przycisk prowadzący od razu do formularza też liczy się jako wybór formularza),
     umow-3-formularz-zaczety → zaczęto wypełniać formularz (w panelu albo na dole strony).
   Koniec drogi to kontakt-<co>: liczy każdy telefon, Booksy i wysłany formularz, także kliknięte poza panelem. */
export function countStep(step: "umow-1-otwarcie" | "umow-2-wybor-telefon" | "umow-2-wybor-booksy" | "umow-2-wybor-formularz" | "umow-3-formularz-zaczety") {
  try { countOnce(step); } catch {}
}

/* zdarzenia dla Google Analytics (generate_lead, contact, book_open) i Pixela Meta (Lead, Contact).
   Nazwy zabiegu nie wysyłamy (może zdradzać coś o zdrowiu). Do Analytics tylko po zgodzie analitycznej, do Google Ads i Pixela tylko po zgodzie marketingowej. */
type W = Window & { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };
export function track(event: "lead" | "phone" | "booksy" | "book_open") {
  const w = window as W;
  try { if (event !== "book_open") countContact(event); } catch {}
  let ok: { analytics?: boolean; marketing?: boolean } | null = null;
  try { ok = JSON.parse(localStorage.getItem("pv_consent") || "null"); } catch {}
  try {
    const GA = process.env.NEXT_PUBLIC_GA_ID;
    if (ok?.analytics && GA) {
      // send_to: zdarzenia Analytics idą tylko do Analytics, nie do Google Ads
      if (event === "lead") w.gtag?.("event", "generate_lead", { method: "formularz", send_to: GA });
      else if (event === "book_open") w.gtag?.("event", "book_open", { send_to: GA });
      else w.gtag?.("event", "contact", { method: event === "phone" ? "telefon" : "booksy", send_to: GA });
    }
  } catch {}
  try {
    const label = event === "book_open" ? "" : ADS_LABELS[event];
    if (ok?.marketing && label) w.gtag?.("event", "conversion", { send_to: `${ADS_ID}/${label}`, value: 1.0, currency: "PLN" });
  } catch {}
  try {
    if (event === "lead") w.fbq?.("track", "Lead");
    if (event === "phone" || event === "booksy") w.fbq?.("track", "Contact", { content_name: event });
  } catch {}
}

/* gdzie na stronie kliknięto: data-book-src najbliżej przycisku, inaczej nagłówek sekcji */
export function placeOf(el: Element | null): string {
  if (!el) return "";
  const own = el.closest("[data-book-src]")?.getAttribute("data-book-src");
  if (own) return own;
  const sec = el.closest("section, header, footer, .mobile-cta, .mpm, .rp");
  if (!sec) return "";
  if (sec.matches(".mobile-cta")) return "Pasek na dole ekranu";
  if (sec.matches(".mpm")) return "Konfigurator zabiegów";
  if (sec.matches(".rp")) return "Odtwarzacz filmów";
  if (sec.matches("header")) return "Menu";
  const h = sec.querySelector("h1, h2");
  return h ? `Sekcja: ${h.textContent?.replace(/\s+/g, " ").trim()}` : "";
}

/* czego dotyczy: data-book-what, a na podstronie zabiegu nazwa z nagłówka strony */
export function whatOf(el: Element | null): string {
  const own = el?.closest("[data-book-what]")?.getAttribute("data-book-what");
  if (own) return own;
  if (el?.closest(".rp")) return document.querySelector(".rp [data-rp-title]")?.textContent?.trim() ?? "";
  // strona główna i strony ogólne (kontakt, o nas, dokumenty, 404): temat zostaje pusty, klientka wpisze sama
  if (location.pathname === "/" || document.querySelector("main[data-book-generic]")) return "";
  return document.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim() ?? "";
}

/* temat zgłoszenia ze strony; „Nie wiem jeszcze, chcę porady” i „Konsultacja i plan zabiegów” to brak tematu */
export const topicOf = (what: string): string => (/^(nie wiem|konsultacja i plan)/i.test(what.trim()) ? "" : what.trim());

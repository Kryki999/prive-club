/* Zgłoszenie konsultacji → mail do salonu.
   Wysyłka przez Resend (https://resend.com), gdy w Vercelu są ustawione:
     RESEND_API_KEY   klucz API,
     LEAD_TO          adres salonu (można kilka po przecinku),
     LEAD_FROM        nadawca z domeny zweryfikowanej w Resend, np. "Strona Privé <strona@prive-club.pl>".
   Bez klucza (lokalnie) zgłoszenie trafia tylko do logu serwera, a strona dostaje odpowiedź „ok”, żeby dało się testować. */
import { NextResponse } from "next/server";

type Src = { landing?: string; ref?: string; utm?: Record<string, string>; fbclid?: string; gclid?: string; ts?: string } | null;
type Body = { name?: string; phone?: string; what?: string; when?: string; consent?: boolean; hp?: string; place?: string; page?: string; pageTitle?: string; source?: Src; device?: string; elapsed?: number };

const esc = (s: unknown) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const clip = (s: unknown, n: number) => String(s ?? "").slice(0, n);

/* skąd przyszła osoba — po ludzku */
function origin(s: Src) {
  if (!s) return "brak danych";
  const u = s.utm ?? {};
  const src = (u.utm_source || "").toLowerCase();
  let who = "Wejście bezpośrednie";
  if (s.fbclid || /facebook|instagram|^fb$|^ig$|meta/.test(src)) who = "Reklama lub post Meta (Facebook / Instagram)";
  else if (s.gclid || /google/.test(src) && /cpc|ppc|paid/.test(u.utm_medium || "")) who = "Reklama Google";
  else if (src) who = `Źródło: ${u.utm_source}`;
  else if (s.ref && /google\./.test(s.ref)) who = "Wyszukiwarka Google";
  else if (s.ref && /facebook|instagram/.test(s.ref)) who = "Facebook / Instagram";
  else if (s.ref) who = `Odesłanie z: ${s.ref}`;
  const camp = [u.utm_campaign && `kampania: ${u.utm_campaign}`, u.utm_content && `reklama: ${u.utm_content}`].filter(Boolean).join(", ");
  return camp ? `${who} (${camp})` : who;
}

export async function POST(req: Request) {
  let b: Body;
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }

  // boty: wypełnione ukryte pole albo formularz wysłany w mniej niż 2 s — udajemy sukces, nic nie wysyłamy
  if (b.hp || (b.elapsed ?? 0) < 2000) return NextResponse.json({ ok: true });

  const name = clip(b.name, 60).trim();
  const phone = clip(b.phone, 20).trim();
  const digits = phone.replace(/\D/g, "");
  if (!name || digits.length < 9 || digits.length > 13 || !b.consent) return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  const what = clip(b.what, 120).trim() || "nie podano (chce porady)";
  const page = clip(b.page, 400);
  const when = new Intl.DateTimeFormat("pl-PL", { timeZone: "Europe/Warsaw", dateStyle: "full", timeStyle: "short" }).format(new Date());
  const rows: [string, string][] = [
    ["Imię", esc(name)],
    ["Telefon", `<a href="tel:${esc(digits)}">${esc(phone)}</a>`],
    ["Czego dotyczy", esc(what)],
    ["Kiedy dzwonić", esc(clip(b.when, 40))],
    ["Miejsce na stronie", esc(clip(b.place, 160) || "nie ustalono")],
    ["Podstrona", `<a href="${esc(page)}">${esc(clip(b.pageTitle, 160) || page)}</a>`],
    ["Skąd przyszła osoba", esc(origin(b.source ?? null))],
    ["Pierwsza strona w tej wizycie", esc(clip(b.source?.landing, 300))],
    ["Urządzenie", esc(clip(b.device, 20))],
    ["Wysłano", esc(when)],
  ];
  const html = `<div style="font:15px/1.5 -apple-system,Segoe UI,Arial,sans-serif;color:#1b1219">
<h2 style="margin:0 0 6px">Nowe zgłoszenie: konsultacja</h2>
<p style="margin:0 0 16px;color:#6e6169">Zadzwoń jak najszybciej. Zgłoszenia z reklam szybko stygną.</p>
<table style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#6e6169;vertical-align:top">${k}</td><td style="padding:6px 0"><b>${v}</b></td></tr>`).join("")}</table>
<p style="margin:16px 0 0;color:#6e6169;font-size:13px">Osoba zgodziła się na kontakt telefoniczny w sprawie zgłoszenia.</p></div>`;
  const unesc = (v: string) => v.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
  const text = rows.map(([k, v]) => `${k}: ${unesc(v)}`).join("\n");
  const subject = `Konsultacja: ${what} · ${name}`;

  const key = process.env.RESEND_API_KEY;
  const to = (process.env.LEAD_TO || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!key || !to.length) {
    // na produkcji brak konfiguracji = zgłoszenie by przepadło, więc formularz pokazuje błąd (z numerem telefonu)
    if (process.env.VERCEL_ENV === "production") {
      console.error("[lead] BRAK RESEND_API_KEY / LEAD_TO na produkcji. Zgłoszenie:\n" + subject + "\n" + text);
      return NextResponse.json({ ok: false }, { status: 503 });
    }
    console.log("[lead] (bez wysyłki, brak RESEND_API_KEY / LEAD_TO)\n" + subject + "\n" + text);
    return NextResponse.json({ ok: true, dev: true });
  }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.LEAD_FROM || "Strona Privé <onboarding@resend.dev>", to, subject, html, text }),
  });
  if (!r.ok) {
    console.error("[lead] Resend", r.status, await r.text());
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

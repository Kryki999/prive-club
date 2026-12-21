/* Zgłoszenie konsultacji → mail do salonu.
   Wysyłka przez Resend (https://resend.com), gdy w Vercelu są ustawione:
     RESEND_API_KEY   klucz API,
     LEAD_TO          adres salonu (można kilka po przecinku),
     LEAD_FROM        nadawca z domeny zweryfikowanej w Resend, np. "Strona Privé <strona@prive-club.pl>".
   Bez klucza (lokalnie) zgłoszenie trafia tylko do logu serwera, a strona dostaje odpowiedź „ok”, żeby dało się testować. */
import { NextResponse } from "next/server";
import { leadMail, type Src } from "@/lib/lead-mail";

type Body = { name?: string; phone?: string; what?: string; msg?: string; when?: string; consent?: boolean; hp?: string; place?: string; page?: string; pageTitle?: string; source?: Src; device?: string; elapsed?: number };

const clip = (s: unknown, n: number) => String(s ?? "").slice(0, n);

export async function POST(req: Request) {
  let b: Body;
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }

  // boty: wypełnione ukryte pole albo formularz wysłany w mniej niż 2 s — udajemy sukces, nic nie wysyłamy
  if (b.hp || (b.elapsed ?? 0) < 2000) return NextResponse.json({ ok: true });

  const name = clip(b.name, 60).trim();
  const phone = clip(b.phone, 20).trim();
  const digits = phone.replace(/\D/g, "");
  if (!name || digits.length < 9 || digits.length > 13 || !b.consent) return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  const { subject, html, text } = leadMail({
    name, phone,
    what: clip(b.what, 120).trim(),
    msg: clip(b.msg, 500).trim(),
    when: clip(b.when, 40).trim(),
    place: clip(b.place, 160).trim(),
    page: clip(b.page, 400),
    pageTitle: clip(b.pageTitle, 160),
    source: b.source ?? null,
    device: clip(b.device, 20),
    origin: new URL(req.url).origin,
  });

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

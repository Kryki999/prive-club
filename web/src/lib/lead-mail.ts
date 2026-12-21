/* Mail do salonu ze zgłoszeniem ze strony: treść i wygląd.
   Układ na tabelach i style w atrybutach, bo tylko to działa tak samo w Gmailu, Outlooku, Titanie i na telefonie.
   Kolory jak na stronie: atrament #1b1219, płótno #f3f4f6. */
import { CATS, KATALOG } from "@/data/katalog";

export type Src = { landing?: string; ref?: string; utm?: Record<string, string>; fbclid?: string; gclid?: string; ts?: string } | null;
export type LeadMail = { name: string; phone: string; what: string; msg?: string; when: string; place: string; page: string; pageTitle: string; source: Src; device: string; origin: string; now?: Date };

export const esc = (s: unknown) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/* „/” → „Strona główna”, „/laseroterapia/tradzik” → „Trądzik i trądzik różowaty” */
const PAGES: Record<string, string> = {
  "/": "Strona główna", "/kontakt": "Kontakt", "/o-nas": "O nas", "/zabiegi-dla-panow": "Zabiegi dla panów", "/peelingi-chemiczne": "Peelingi chemiczne",
  "/regulamin": "Regulamin", "/regulamin-strony": "Regulamin strony", "/polityka-prywatnosci": "Polityka prywatności",
  ...Object.fromEntries(Object.values(CATS).filter((c) => c.name !== "Peelingi chemiczne").map((c) => [c.href, c.name])),
  ...Object.fromEntries(Object.values(KATALOG).filter((e) => e.page).map((e) => [e.page!, e.name])),
};
function pathOf(url?: string): string {
  if (!url) return "";
  try { return new URL(url, "https://prive-club.pl").pathname.replace(/\/+$/, "") || "/"; } catch { return ""; }
}
function pageName(path: string, title = ""): string {
  return PAGES[path] ?? (title.split(" | ")[0].trim() || path);
}

/* skąd przyszła osoba, po ludzku */
export function origin(s: Src): string {
  if (!s) return "Nie wiadomo";
  const u = s.utm ?? {};
  const src = String(u.utm_source || "").toLowerCase();
  if (s.fbclid || /facebook|instagram|^fb$|^ig$|meta/.test(src)) return "Facebook lub Instagram (reklama albo post)";
  if (s.gclid || (/google/.test(src) && /cpc|ppc|paid/.test(String(u.utm_medium || "")))) return "Reklama Google";
  if (src) return String(u.utm_source);
  if (s.ref && /google\./.test(s.ref)) return "Wyszukiwarka Google";
  if (s.ref && /facebook|instagram/.test(s.ref)) return "Facebook lub Instagram";
  if (s.ref) { try { return `Link ze strony ${new URL(s.ref).hostname.replace(/^www\./, "")}`; } catch { return "Link z innej strony"; } }
  return "Wejście bezpośrednie (wpisany adres lub zapisany link)";
}

/* 506815708 → „506 815 708” i link tel: z +48 */
function phoneParts(raw: string) {
  const d = raw.replace(/\D/g, "").replace(/^00/, "");
  const pl = d.length === 9 ? d : d.length === 11 && d.startsWith("48") ? d.slice(2) : "";
  return pl ? { label: pl.replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3"), href: `+48${pl}` } : { label: raw, href: `+${d}` };
}

export function leadMail(m: LeadMail): { subject: string; html: string; text: string } {
  const tel = phoneParts(m.phone);
  const now = m.now ?? new Date();
  const sent = new Intl.DateTimeFormat("pl-PL", { timeZone: "Europe/Warsaw", weekday: "short", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(now);
  const path = pathOf(m.page);
  const first = pathOf(m.source?.landing);
  const u = m.source?.utm ?? {};

  /* etykiety bezosobowe (piszą też panowie); puste i powtarzające się informacje pomijamy */
  const visit: [string, string][] = [["Źródło", origin(m.source)]];
  if (u.utm_campaign) visit.push(["Kampania", u.utm_campaign]);
  if (u.utm_content) visit.push(["Reklama", u.utm_content]);
  if (first && first !== path) visit.push(["Pierwsza strona", pageName(first)]);
  if (path) visit.push(["Podstrona", pageName(path, m.pageTitle)]);
  if (m.place) visit.push(["Miejsce na stronie", m.place.replace(/^Sekcja: (.*)$/, "„$1”")]);
  if (m.device) visit.push(["Urządzenie", m.device.charAt(0).toUpperCase() + m.device.slice(1)]);
  const rows = visit.map(([k, v]) => [k, String(v).slice(0, 160)] as const);
  const topicOut = m.what || "Prosi o poradę";

  const F = "font-family:Archivo,'Helvetica Neue',Helvetica,Arial,sans-serif;";
  const cell = (k: string, v: string) =>
    `<td width="48%" valign="top" style="padding:16px 18px;background:#f3f4f6;border-radius:14px;${F}"><div style="font-size:13px;line-height:18px;color:#6e6169">${k}</div><div style="padding-top:3px;font-size:16px;line-height:22px;font-weight:600;color:#1b1219">${v}</div></td>`;

  const html = `<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>Nowe zgłoszenie</title></head>
<body style="margin:0;padding:0;background:#f3f4f6">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(topicOut)}. Telefon ${esc(tel.label)}, dzwonić: ${esc(m.when || "dowolnie")}.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f3f4f6" style="background:#f3f4f6"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px">
<tr><td align="center" bgcolor="#1b1219" style="background:#1b1219;border-radius:20px 20px 0 0;padding:26px 24px">
<img src="${esc(m.origin)}/brand/prive-logo-mail.png" width="128" height="62" alt="PRIVÉ Beauty &amp; Hair" style="display:block;border:0;color:#ffffff;${F}font-size:20px">
</td></tr>
<tr><td bgcolor="#ffffff" style="background:#ffffff;border-radius:0 0 20px 20px;padding:30px 24px 26px;${F}">
<div style="font-size:14px;line-height:20px;color:#6e6169">Nowa prośba o konsultację</div>
<h1 style="margin:6px 0 0;font-size:30px;line-height:36px;font-weight:800;color:#1b1219;${F}">${esc(m.name)}</h1>
<div style="padding-top:6px;font-size:18px;line-height:26px;color:#43373f">${esc(topicOut)}</div>
${m.msg ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:18px"><tr><td style="padding:16px 18px;background:#f3f4f6;border-radius:14px;${F}"><div style="font-size:13px;line-height:18px;color:#6e6169">Wiadomość</div><div style="padding-top:3px;font-size:16px;line-height:24px;color:#1b1219">${esc(m.msg).replace(/\r?\n/g, "<br>")}</div></td></tr></table>` : ""}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:22px"><tr><td align="center" bgcolor="#1b1219" style="background:#1b1219;border-radius:999px">
<a href="tel:${esc(tel.href)}" style="display:block;padding:17px 20px;font-size:18px;line-height:22px;font-weight:700;color:#ffffff;text-decoration:none;${F}">Zadzwoń: ${esc(tel.label)}</a>
</td></tr></table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:14px"><tr>
${cell("Kiedy dzwonić", esc(m.when || "Dowolnie"))}<td width="4%" style="font-size:0;line-height:0">&nbsp;</td>${cell("Wysłano", esc(sent))}
</tr></table>
<div style="padding:28px 0 4px;font-size:16px;line-height:22px;font-weight:700;color:#1b1219">Skąd to zgłoszenie</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${rows.map(([k, v], i) => { const b = i ? "border-top:1px solid #e9e6e8;" : ""; return `<tr><td valign="top" width="42%" style="${b}padding:10px 12px 10px 0;font-size:14px;line-height:20px;color:#6e6169;${F}">${esc(k)}</td><td valign="top" style="${b}padding:10px 0;font-size:14px;line-height:20px;color:#1b1219;${F}">${esc(v)}</td></tr>`; }).join("\n")}
</table>
</td></tr>
<tr><td align="center" style="padding:18px 20px 4px;font-size:13px;line-height:19px;color:#6e6169;${F}">Ta osoba zgodziła się na kontakt telefoniczny w sprawie zgłoszenia.</td></tr>
</table></td></tr></table></body></html>`;

  const text = [
    `Nowa prośba o konsultację`, ``, `${m.name}`, topicOut, ...(m.msg ? [`Wiadomość: ${m.msg}`] : []), ``, `Telefon: ${tel.label}`, `Kiedy dzwonić: ${m.when || "Dowolnie"}`, `Wysłano: ${sent}`, ``,
    `Skąd to zgłoszenie`, ...rows.map(([k, v]) => `${k}: ${v}`), ``, `Ta osoba zgodziła się na kontakt telefoniczny w sprawie zgłoszenia.`,
  ].join("\n");
  return { subject: `Zgłoszenie ze strony: ${m.name}${m.what ? `, ${m.what}` : ""}`.replace(/[\r\n]+/g, " "), html, text };
}

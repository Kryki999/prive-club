import Link from "next/link";
import { notFound } from "next/navigation";
import { requirePanel } from "@/lib/vouchers/auth";
import { normalizeCode } from "@/lib/vouchers/code";
import { getByCode, itemsText, statusOf, zl, type VEvent } from "@/lib/vouchers/repo";
import { cancelAction, extendAction, itemsAction, redeemAction } from "../../actions";
import { By, Confirm, RedeemAmount } from "../../client";
import { Back, Flash, Head, StatusNote, date, dateTime } from "../../ui";

const EV: Record<VEvent["type"], string> = {
  wystawiony: "Wystawiony", realizacja: "Zrealizowano", zmiana_zawartosci: "Zmiana zawartości",
  korekta: "Korekta", przedluzenie: "Przedłużono ważność", anulowanie: "Anulowano",
};
const KIND = { kwota: "Bon kwotowy", zabieg: "Bon na zabieg", zestaw: "Zestaw" } as const;

export default async function Bon({ params, searchParams }: { params: Promise<{ code: string }>; searchParams: Promise<{ ok?: string; err?: string; nowy?: string }> }) {
  await requirePanel();
  const raw = decodeURIComponent((await params).code);
  const code = normalizeCode(raw);
  if (!code) notFound();
  const data = await getByCode(code);
  const { ok, err, nowy } = await searchParams;

  if (!data) {
    return (
      <>
        <Head />
        <main className="pn-main">
          <Back />
          <div className="pn-empty">
            <b>Nie ma takiego bonu</b>
            <p>Kod {code} nie istnieje w systemie. Sprawdź, czy jest dobrze przepisany.</p>
          </div>
        </main>
      </>
    );
  }

  const { v, events } = data;
  const st = statusOf(v);
  const usable = st === "aktywny" || st === "czesciowo";
  const details: [string, React.ReactNode][] = [
    ["Kod", <span key="c" className="pn-mono">{v.code}</span>],
    ["Rodzaj", `${KIND[v.kind]} · ${v.format === "e" ? "e-bon" : "fizyczny"}`],
    ...(v.buyer_name || v.buyer_email ? [["Kupujący", [v.buyer_name, v.buyer_email].filter(Boolean).join(", ")] as [string, string]] : []),
    ...(v.recipient_email ? [["E-mail obdarowanej", v.recipient_email] as [string, string]] : []),
    ...(v.dedication ? [["Dedykacja", `„${v.dedication}”`] as [string, string]] : []),
    ["Wystawiony", date(v.issued_at)],
    ...(v.note ? [["Notatka", v.note] as [string, string]] : []),
  ];

  return (
    <>
      <Head />
      <main className="pn-main">
        <Back />
        <Flash ok={ok} err={err} />

        {nowy && (
          <div className="pn-card pn-new">
            <b>Bon wystawiony</b>
            <p>{v.format === "fizyczny" ? "Wydrukuj naklejkę z kodem QR i przyklej ją na odwrót bonu." : "Kod e-bonu jest gotowy."}</p>
            <Link className="pn-btn pn-btn--dark" href={`/panel/bon/${v.code}/naklejka`} target="_blank">Drukuj naklejkę</Link>
          </div>
        )}

        <section className="pn-hero">
          <p className="pn-hero__who">{v.recipient_name ? <>dla <b>{v.recipient_name}</b></> : KIND[v.kind]}</p>
          <h1>{v.title}</h1>
          <p className={`pn-hero__sum${usable ? "" : " is-off"}`}>{zl(v.balance_gr)}</p>
          <p className="pn-hero__sub">
            {v.balance_gr !== v.value_gr ? <>zostało z {zl(v.value_gr)} · </> : null}
            {st === "wygasly" ? <>wygasł {date(v.valid_until)}</> : <>ważny do {date(v.valid_until)}</>}
          </p>
          <StatusNote s={st} />
        </section>

        {usable && (
          <form action={redeemAction} className="pn-card pn-redeem">
            <h2>Realizacja</h2>
            <input type="hidden" name="code" value={v.code} /><By />
            <RedeemAmount balance={v.balance_gr} />
          </form>
        )}

        {v.items.length > 0 && (
          <section className="pn-card">
            <h2>Zawartość</h2>
            <ul className="pn-lines">{v.items.map((i, k) => <li key={k}><span>{i.name}</span>{i.price_gr ? <b>{zl(i.price_gr)}</b> : null}</li>)}</ul>
            {usable && (
              <details className="pn-more">
                <summary>Zmień zawartość</summary>
                <form action={itemsAction} className="pn-stack">
                  <input type="hidden" name="code" value={v.code} /><By />
                  <p className="pn-muted">Np. po konsultacji, gdy lepszy będzie inny zabieg o podobnej wartości. Jedna linia to jeden zabieg: „Nazwa; cena”. Saldo się nie zmienia.</p>
                  <textarea name="items" className="pn-input" rows={4} defaultValue={itemsText(v.items)} />
                  <input name="note" className="pn-input" placeholder="Powód zmiany, np. po diagnozie skóry" />
                  <button className="pn-btn pn-btn--wide" type="submit">Zapisz zawartość</button>
                </form>
              </details>
            )}
          </section>
        )}

        <section className="pn-card">
          <h2>Szczegóły</h2>
          <dl className="pn-dl">{details.map(([k, val]) => <div key={k}><dt>{k}</dt><dd>{val}</dd></div>)}</dl>
        </section>

        <section className="pn-card pn-list-actions">
          <Link href={`/panel/bon/${v.code}/naklejka`} target="_blank" className="pn-row-link">Drukuj naklejkę z kodem QR</Link>
          {st !== "anulowany" && (
            <details className="pn-more">
              <summary>Przedłuż ważność</summary>
              <form action={extendAction} className="pn-stack">
                <input type="hidden" name="code" value={v.code} /><By />
                <div className="pn-seg pn-seg--radio">
                  {[1, 3, 6, 12].map((m) => (
                    <label key={m}><input type="radio" name="months" value={m} defaultChecked={m === 3} /><span>+{m} mies.</span></label>
                  ))}
                </div>
                <button className="pn-btn pn-btn--wide" type="submit">Przedłuż</button>
              </form>
            </details>
          )}
          {st !== "anulowany" && (
            <details className="pn-more">
              <summary className="pn-danger">Anuluj bon</summary>
              <form action={cancelAction} className="pn-stack">
                <input type="hidden" name="code" value={v.code} /><By />
                <input name="note" className="pn-input" required placeholder="Powód, np. zwrot pieniędzy" />
                <Confirm className="pn-btn pn-btn--danger pn-btn--wide" text="Anulować ten bon? Tej zmiany nie da się cofnąć.">Anuluj bon</Confirm>
              </form>
            </details>
          )}
        </section>

        <details className="pn-card pn-hist">
          <summary><h2>Historia</h2><span>{events.length}</span></summary>
          <ol>
            {events.map((e) => (
              <li key={e.id}>
                <div><b>{EV[e.type]}{e.amount_gr && e.type === "realizacja" ? `: ${zl(e.amount_gr)}` : ""}</b><time>{dateTime(e.created_at)}</time></div>
                {e.type === "zmiana_zawartosci" && e.items_after && <p>Teraz: {e.items_after.map((i) => i.name).join(", ")}</p>}
                {e.note && <p>{e.note}</p>}
                {e.by_name && <p className="pn-muted">{e.by_name}</p>}
              </li>
            ))}
          </ol>
        </details>
      </main>
    </>
  );
}

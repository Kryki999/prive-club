import Link from "next/link";
import { requirePanel } from "@/lib/vouchers/auth";
import { listVouchers, stats, statusOf, zl, STATUS_LABEL, type Voucher } from "@/lib/vouchers/repo";
import { findAction } from "./actions";
import { Scanner } from "./client";
import { Head } from "./ui";

type F = "aktywne" | "wykorzystane" | "wszystkie";
const TABS: [F, string][] = [["aktywne", "Aktywne"], ["wykorzystane", "Wykorzystane"], ["wszystkie", "Wszystkie"]];

const keep = (v: Voucher, f: F) => {
  const s = statusOf(v);
  return f === "wszystkie" || (f === "aktywne" ? s === "aktywny" || s === "czesciowo" : s === "wykorzystany");
};

export default async function Panel({ searchParams }: { searchParams: Promise<{ q?: string; f?: F }> }) {
  await requirePanel();
  const { q = "", f = "aktywne" } = await searchParams;
  const [all, s] = await Promise.all([listVouchers({ q }), stats()]);
  const list = all.filter((v) => keep(v, f));

  return (
    <>
      <Head />
      <main className="pn-main">
        <h1 className="pn-title">Bony</h1>

        <form action={findAction} className="pn-search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
          <input name="q" defaultValue={q} placeholder="Kod bonu, imię albo e-mail" autoComplete="off" enterKeyHint="search" />
        </form>

        <div className="pn-actions">
          <Scanner />
          <Link href="/panel/nowy" className="pn-btn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>Nowy bon
          </Link>
        </div>

        <section className="pn-sum" aria-label="Podsumowanie">
          <div><span>Aktywne bony</span><b>{s.aktywny + s.czesciowo}</b></div>
          <div><span>Do wykorzystania</span><b>{zl(s.saldo_gr)}</b></div>
        </section>

        <nav className="pn-seg pn-seg--tabs" aria-label="Filtr">
          {TABS.map(([k, l]) => (
            <Link key={k} href={`/panel?${new URLSearchParams({ ...(q ? { q } : {}), f: k })}`} aria-current={f === k ? "page" : undefined}>{l}</Link>
          ))}
        </nav>

        {q && <p className="pn-muted">Wyniki dla „{q}” · <Link href="/panel" className="pn-a">wyczyść</Link></p>}

        {list.length ? (
          <ul className="pn-rows">
            {list.map((v) => {
              const st = statusOf(v);
              const usable = st === "aktywny" || st === "czesciowo";
              return (
                <li key={v.id}>
                  <Link href={`/panel/bon/${v.code}`}>
                    <span className="pn-rows__t">
                      <b>{v.recipient_name || v.title}</b>
                      <small>{v.recipient_name ? v.title : v.code}</small>
                    </span>
                    <span className={`pn-rows__v${usable ? "" : " is-off"}`}>{usable ? zl(v.balance_gr) : STATUS_LABEL[st]}</span>
                    <svg className="pn-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="pn-empty">
            <b>{q ? "Nic nie znaleziono" : f === "aktywne" ? "Brak aktywnych bonów" : "Pusto"}</b>
            <p>{q ? "Sprawdź pisownię albo wpisz sam kod bonu." : "Nowy bon dodasz przyciskiem „Nowy bon”."}</p>
          </div>
        )}
      </main>
    </>
  );
}

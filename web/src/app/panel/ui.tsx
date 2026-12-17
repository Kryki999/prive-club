/* Panel bonów: wspólne elementy stron (nagłówek, komunikaty, status, daty). */
import Link from "next/link";
import { logoutAction } from "./actions";
import { Who } from "./client";
import { STATUS_LABEL, type Status } from "@/lib/vouchers/repo";

export function Head() {
  return (
    <header className="pn-head">
      <Link href="/panel" className="pn-logo">PRIVÉ <span>Bony</span></Link>
      <div className="pn-head__r">
        <Who />
        <form action={logoutAction}>
          <button className="pn-icon" type="submit" aria-label="Wyloguj" title="Wyloguj">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14M10 16l-4-4 4-4M6 12h10" /></svg>
          </button>
        </form>
      </div>
    </header>
  );
}

export function Back({ href = "/panel", children = "Bony" }: { href?: string; children?: React.ReactNode }) {
  return (
    <Link href={href} className="pn-back">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>{children}
    </Link>
  );
}

export function Flash({ ok, err }: { ok?: string; err?: string }) {
  if (err) return <p className="pn-flash pn-flash--err" role="alert">{err}</p>;
  if (ok) return <p className="pn-flash" role="status">{ok}</p>;
  return null;
}

/** Status pokazujemy tylko wtedy, gdy bon NIE jest w pełni do użycia. Aktywny = brak etykiety. */
export const StatusNote = ({ s }: { s: Status }) =>
  s === "aktywny" || s === "czesciowo" ? null : <span className={`pn-status pn-status--${s}`}>{STATUS_LABEL[s]}</span>;

const TZ = { timeZone: "Europe/Warsaw" } as const;
export const date = (d: string | null) => (d ? new Date(d).toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric", ...TZ }) : "—");
export const dateTime = (d: string) => new Date(d).toLocaleString("pl-PL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", ...TZ });

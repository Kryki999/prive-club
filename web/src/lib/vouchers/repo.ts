/* Bony: odczyt i zmiany w bazie. Każda zmiana salda lub zawartości zapisuje wpis w historii (voucher_events). */
import "server-only";
import { sql } from "./db";
import { newCode } from "./code";
import { VOUCHER_VALID_MONTHS } from "./config";

export type Kind = "kwota" | "zabieg" | "zestaw";
export type Format = "e" | "fizyczny";
export type Item = { name: string; price_gr?: number | null };

export type Voucher = {
  id: string; code: string; kind: Kind; format: Format; source: "online" | "salon";
  value_gr: number; balance_gr: number; title: string; items: Item[];
  recipient_name: string | null; recipient_email: string | null; buyer_name: string | null; buyer_email: string | null;
  dedication: string | null; theme: string | null; send_at: string | null;
  issued_at: string; valid_until: string; cancelled_at: string | null; note: string | null; order_id: string | null;
};

export type VEvent = {
  id: string; type: "wystawiony" | "realizacja" | "zmiana_zawartosci" | "korekta" | "przedluzenie" | "anulowanie";
  amount_gr: number | null; items_before: Item[] | null; items_after: Item[] | null; note: string | null; by_name: string | null; created_at: string;
};

export type Status = "aktywny" | "czesciowo" | "wykorzystany" | "wygasly" | "anulowany";

export const STATUS_LABEL: Record<Status, string> = {
  aktywny: "Aktywny", czesciowo: "Częściowo wykorzystany", wykorzystany: "Wykorzystany", wygasly: "Wygasły", anulowany: "Anulowany",
};

export function statusOf(v: Pick<Voucher, "cancelled_at" | "balance_gr" | "value_gr" | "valid_until">): Status {
  if (v.cancelled_at) return "anulowany";
  if (v.balance_gr <= 0) return "wykorzystany";
  if (new Date(v.valid_until).getTime() < Date.now()) return "wygasly";
  return v.balance_gr < v.value_gr ? "czesciowo" : "aktywny";
}

/* ── kwoty ── */
export const zl = (gr: number) => (gr / 100).toLocaleString("pl-PL", { minimumFractionDigits: gr % 100 ? 2 : 0, maximumFractionDigits: 2 }) + " zł";
/** „300”, „300,50”, „300 zł” → grosze. Null, gdy nie da się odczytać. */
export function parseZl(s: string | null | undefined): number | null {
  if (!s) return null;
  const t = s.replace(/zł/gi, "").replace(/\s/g, "").replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(t)) return null;
  return Math.round(parseFloat(t) * 100);
}

/** Zabiegi z pola tekstowego: jedna linia = „Nazwa; cena” (cena opcjonalna). */
export function parseItems(s: string | null | undefined): Item[] {
  return (s || "").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const [name, price] = l.split(";").map((x) => x.trim());
    return { name, price_gr: parseZl(price) };
  });
}
export const itemsText = (items: Item[]) => items.map((i) => (i.price_gr ? `${i.name}; ${i.price_gr / 100}` : i.name)).join("\n");

/* ── odczyt ── */
export type ListFilter = { q?: string; status?: Status | "" };

export async function listVouchers(f: ListFilter = {}): Promise<Voucher[]> {
  const q = sql();
  const like = f.q ? `%${f.q.trim()}%` : null;
  const rows = (await q`select * from vouchers
    where (${like}::text is null or code ilike ${like} or recipient_name ilike ${like} or buyer_name ilike ${like}
           or buyer_email ilike ${like} or recipient_email ilike ${like} or title ilike ${like})
    order by issued_at desc limit 300`) as Voucher[];
  return f.status ? rows.filter((v) => statusOf(v) === f.status) : rows;
}

export async function getByCode(code: string): Promise<{ v: Voucher; events: VEvent[] } | null> {
  const q = sql();
  const [v] = (await q`select * from vouchers where code = ${code}`) as Voucher[];
  if (!v) return null;
  const events = (await q`select * from voucher_events where voucher_id = ${v.id} order by created_at desc`) as VEvent[];
  return { v, events };
}

export async function stats(): Promise<Record<Status, number> & { saldo_gr: number }> {
  const all = (await sql()`select cancelled_at, balance_gr, value_gr, valid_until from vouchers`) as Voucher[];
  const s = { aktywny: 0, czesciowo: 0, wykorzystany: 0, wygasly: 0, anulowany: 0, saldo_gr: 0 };
  for (const v of all) { const st = statusOf(v); s[st]++; if (st === "aktywny" || st === "czesciowo") s.saldo_gr += v.balance_gr; }
  return s;
}

/* ── zmiany ── */
export type NewVoucher = {
  kind: Kind; format: Format; source?: "online" | "salon"; value_gr: number; title: string; items: Item[];
  recipient_name?: string | null; recipient_email?: string | null; buyer_name?: string | null; buyer_email?: string | null;
  dedication?: string | null; theme?: string | null; note?: string | null; valid_months?: number; by_name?: string | null;
};

export async function createVoucher(n: NewVoucher): Promise<string> {
  const q = sql();
  const months = n.valid_months || VOUCHER_VALID_MONTHS;
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = newCode();
    try {
      await q`with v as (
          insert into vouchers (code, kind, format, source, value_gr, balance_gr, title, items, recipient_name, recipient_email,
                                buyer_name, buyer_email, dedication, theme, note, valid_until)
          values (${code}, ${n.kind}, ${n.format}, ${n.source || "salon"}, ${n.value_gr}, ${n.value_gr}, ${n.title},
                  ${JSON.stringify(n.items)}::jsonb, ${n.recipient_name || null}, ${n.recipient_email || null}, ${n.buyer_name || null},
                  ${n.buyer_email || null}, ${n.dedication || null}, ${n.theme || null}, ${n.note || null},
                  now() + make_interval(months => ${months}))
          returning id)
        insert into voucher_events (voucher_id, type, amount_gr, items_after, by_name)
        select id, 'wystawiony', ${n.value_gr}, ${JSON.stringify(n.items)}::jsonb, ${n.by_name || null} from v`;
      return code;
    } catch (e) {
      if (String((e as Error).message).includes("vouchers_code_key")) continue; // kod już był: losujemy jeszcze raz
      throw e;
    }
  }
  throw new Error("Nie udało się wylosować wolnego kodu.");
}

export type ActionResult = { ok: true } | { ok: false; error: string };

/** Realizacja: zdejmuje kwotę z salda. Jedno zapytanie, więc dwie osoby naraz nie zrealizują więcej niż saldo. */
export async function redeem(code: string, amount_gr: number, by: string | null, note: string | null): Promise<ActionResult> {
  if (!(amount_gr > 0)) return { ok: false, error: "Podaj kwotę większą od zera." };
  const rows = await sql()`with v as (
      update vouchers set balance_gr = balance_gr - ${amount_gr}
      where code = ${code} and cancelled_at is null and valid_until > now() and balance_gr >= ${amount_gr}
      returning id)
    insert into voucher_events (voucher_id, type, amount_gr, note, by_name)
    select id, 'realizacja', ${amount_gr}, ${note}, ${by} from v returning id`;
  if (rows.length) return { ok: true };
  const cur = await getByCode(code);
  if (!cur) return { ok: false, error: "Nie ma takiego bonu." };
  const st = statusOf(cur.v);
  if (st === "anulowany") return { ok: false, error: "Bon jest anulowany." };
  if (st === "wygasly") return { ok: false, error: "Bon jest po terminie ważności. Możesz go najpierw przedłużyć." };
  return { ok: false, error: `Na bonie zostało ${zl(cur.v.balance_gr)}, a chcesz zrealizować ${zl(amount_gr)}.` };
}

/** Zamiana zawartości (np. zestaw po konsultacji). Saldo bez zmian, różnica w cenie idzie do notatki. */
export async function changeItems(code: string, items: Item[], by: string | null, note: string | null): Promise<ActionResult> {
  if (!items.length) return { ok: false, error: "Wpisz co najmniej jeden zabieg." };
  const rows = await sql()`with old as (select id, items from vouchers where code = ${code} and cancelled_at is null),
    u as (update vouchers set items = ${JSON.stringify(items)}::jsonb from old where vouchers.id = old.id returning vouchers.id)
    insert into voucher_events (voucher_id, type, items_before, items_after, note, by_name)
    select old.id, 'zmiana_zawartosci', old.items, ${JSON.stringify(items)}::jsonb, ${note}, ${by} from old join u on u.id = old.id returning id`;
  return rows.length ? { ok: true } : { ok: false, error: "Nie można zmienić zawartości tego bonu." };
}

export async function extend(code: string, months: number, by: string | null, note: string | null): Promise<ActionResult> {
  if (!(months >= 1 && months <= 24)) return { ok: false, error: "Przedłużenie: od 1 do 24 miesięcy." };
  const rows = await sql()`with v as (
      update vouchers set valid_until = greatest(valid_until, now()) + make_interval(months => ${months})
      where code = ${code} and cancelled_at is null returning id)
    insert into voucher_events (voucher_id, type, note, by_name)
    select id, 'przedluzenie', ${`+${months} mies.` + (note ? ` · ${note}` : "")}, ${by} from v returning id`;
  return rows.length ? { ok: true } : { ok: false, error: "Nie można przedłużyć tego bonu." };
}

export async function cancel(code: string, by: string | null, note: string | null): Promise<ActionResult> {
  if (!note) return { ok: false, error: "Wpisz powód anulowania." };
  const rows = await sql()`with v as (
      update vouchers set cancelled_at = now() where code = ${code} and cancelled_at is null returning id)
    insert into voucher_events (voucher_id, type, note, by_name)
    select id, 'anulowanie', ${note}, ${by} from v returning id`;
  return rows.length ? { ok: true } : { ok: false, error: "Bon jest już anulowany." };
}

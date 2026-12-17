"use server";
/* Akcje panelu bonów. Każda sprawdza sesję, a po zmianie wraca na kartę bonu z komunikatem w adresie. */
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { login, logout, requirePanel } from "@/lib/vouchers/auth";
import { normalizeCode } from "@/lib/vouchers/code";
import { cancel, changeItems, createVoucher, extend, parseItems, parseZl, redeem, type Format, type Kind } from "@/lib/vouchers/repo";

const str = (f: FormData, k: string) => {
  const v = f.get(k);
  return typeof v === "string" && v.trim() ? v.trim() : null;
};
const back = (code: string, key: "ok" | "err", msg: string) =>
  redirect(`/panel/bon/${code}?${key}=${encodeURIComponent(msg)}`);

export async function loginAction(f: FormData) {
  const r = await login(String(f.get("password") || ""));
  if (r === "ok") redirect("/panel");
  redirect(`/panel/login?err=${r}`);
}

export async function logoutAction() {
  await logout();
  redirect("/panel/login");
}

/** Jedno pole: kod bonu → od razu karta bonu, cokolwiek innego → wyszukiwanie na liście. */
export async function findAction(f: FormData) {
  await requirePanel();
  const raw = str(f, "q") || "";
  const code = normalizeCode(raw);
  if (code) redirect(`/panel/bon/${code}`);
  redirect(raw ? `/panel?q=${encodeURIComponent(raw)}&f=wszystkie` : "/panel");
}

export async function redeemAction(f: FormData) {
  await requirePanel();
  const code = str(f, "code")!;
  const all = f.get("all") === "1";
  const amount = all ? Number(f.get("balance")) : parseZl(str(f, "amount"));
  const r = await redeem(code, amount ?? 0, str(f, "by"), str(f, "note"));
  revalidatePath("/panel");
  if (!r.ok) back(code, "err", r.error);
  back(code, "ok", "Zrealizowano.");
}

export async function itemsAction(f: FormData) {
  await requirePanel();
  const code = str(f, "code")!;
  const r = await changeItems(code, parseItems(str(f, "items")), str(f, "by"), str(f, "note"));
  if (!r.ok) back(code, "err", r.error);
  back(code, "ok", "Zmieniono zawartość bonu.");
}

export async function extendAction(f: FormData) {
  await requirePanel();
  const code = str(f, "code")!;
  const r = await extend(code, Number(f.get("months")), str(f, "by"), str(f, "note"));
  revalidatePath("/panel");
  if (!r.ok) back(code, "err", r.error);
  back(code, "ok", "Przedłużono ważność.");
}

export async function cancelAction(f: FormData) {
  await requirePanel();
  const code = str(f, "code")!;
  const r = await cancel(code, str(f, "by"), str(f, "note"));
  revalidatePath("/panel");
  if (!r.ok) back(code, "err", r.error);
  back(code, "ok", "Bon anulowany.");
}

export async function createAction(f: FormData) {
  await requirePanel();
  const kind = (str(f, "kind") || "kwota") as Kind;
  const format = (str(f, "format") || "fizyczny") as Format;
  const value = parseZl(str(f, "value"));
  const items = parseItems(str(f, "items"));
  const title = str(f, "title") || (kind === "kwota" && value ? `Bon ${value / 100} zł` : items[0]?.name || "");
  const fail = (m: string) => redirect(`/panel/nowy?err=${encodeURIComponent(m)}`);
  if (!["kwota", "zabieg", "zestaw"].includes(kind) || !["e", "fizyczny"].includes(format)) fail("Nieprawidłowy rodzaj bonu.");
  if (!value || value < 100) fail("Podaj wartość bonu w złotych.");
  if (kind !== "kwota" && !items.length) fail("Wpisz zabieg albo zabiegi zestawu.");
  if (!title) fail("Podaj nazwę bonu.");
  const code = await createVoucher({
    kind, format, source: "salon", value_gr: value!, title, items,
    recipient_name: str(f, "recipient_name"), recipient_email: str(f, "recipient_email"),
    buyer_name: str(f, "buyer_name"), buyer_email: str(f, "buyer_email"),
    dedication: str(f, "dedication"), note: str(f, "note"), by_name: str(f, "by"),
  });
  revalidatePath("/panel");
  redirect(`/panel/bon/${code}?nowy=1`);
}

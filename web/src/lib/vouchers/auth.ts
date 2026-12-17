/* Logowanie do panelu bonów: jedno wspólne hasło (PANEL_PASSWORD), sesja w podpisanym ciasteczku (PANEL_SECRET). */
import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { sql } from "./db";
import { LOGIN_MAX_FAILS, LOGIN_WINDOW_MIN, SESSION_COOKIE, SESSION_DAYS } from "./config";

function secret(): string {
  const s = process.env.PANEL_SECRET;
  if (!s || s.length < 32) throw new Error("Brak PANEL_SECRET (min. 32 znaki) w zmiennych środowiskowych.");
  return s;
}

const sign = (v: string) => createHmac("sha256", secret()).update(v).digest("base64url");

function safeEq(a: string, b: string): boolean {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export async function isLoggedIn(): Promise<boolean> {
  await connection(); // panel zawsze liczony na żądanie (sesja, czas, baza)
  const v = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!v) return false;
  const [exp, sig] = v.split(".");
  if (!exp || !sig || !safeEq(sig, sign(exp))) return false;
  return Number(exp) > Date.now();
}

/** Na każdej stronie i w każdej akcji panelu: bez sesji przenosi na logowanie. */
export async function requirePanel(): Promise<void> {
  if (!(await isLoggedIn())) redirect("/panel/login");
}

async function clientIp(): Promise<string> {
  const h = await headers();
  return (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "nieznany";
}

export type LoginResult = "ok" | "bad" | "blocked";

export async function login(password: string): Promise<LoginResult> {
  const q = sql(), ip = await clientIp();
  const [{ n }] = (await q`select count(*)::int as n from panel_login_attempts
    where ip = ${ip} and created_at > now() - make_interval(mins => ${LOGIN_WINDOW_MIN})`) as { n: number }[];
  if (n >= LOGIN_MAX_FAILS) return "blocked";
  const pass = process.env.PANEL_PASSWORD || "";
  if (!pass || !safeEq(password, pass)) {
    await q`insert into panel_login_attempts (ip) values (${ip})`;
    return "bad";
  }
  await q`delete from panel_login_attempts where ip = ${ip} or created_at < now() - interval '1 day'`;
  const exp = String(Date.now() + SESSION_DAYS * 864e5);
  (await cookies()).set(SESSION_COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/panel", maxAge: SESSION_DAYS * 86400,
  });
  return "ok";
}

export async function logout(): Promise<void> {
  (await cookies()).delete({ name: SESSION_COOKIE, path: "/panel" });
}

/* Kody bonów: PRV-XXXX-XX. Pięć losowych znaków + jeden kontrolny.
   Alfabet bez znaków, które łatwo pomylić przy przepisywaniu (0/O, 1/I/L). */
import { randomInt } from "node:crypto";

const ABC = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const N = ABC.length;

function check(body: string): string {
  let s = 0;
  for (let i = 0; i < body.length; i++) s += (i + 3) * ABC.indexOf(body[i]);
  return ABC[s % N];
}

export function newCode(): string {
  let body = "";
  for (let i = 0; i < 5; i++) body += ABC[randomInt(N)];
  const c = body + check(body);
  return `PRV-${c.slice(0, 4)}-${c.slice(4)}`;
}

/** Zamienia wpisany lub zeskanowany tekst na kod w postaci PRV-XXXX-XX. Zwraca null, gdy to nie jest poprawny kod. */
export function normalizeCode(input: string): string | null {
  if (!input) return null;
  const m = input.toUpperCase().match(/PRV[\s-]*([A-Z0-9]{4})[\s-]*([A-Z0-9]{2})/);
  const raw = m ? m[1] + m[2] : input.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^PRV/, "");
  if (raw.length !== 6) return null;
  // alfabet nie ma 0, 1, O, I, L: kod z nimi to na pewno literówka
  if ([...raw].some((ch) => !ABC.includes(ch))) return null;
  if (check(raw.slice(0, 5)) !== raw[5]) return null;
  return `PRV-${raw.slice(0, 4)}-${raw.slice(4)}`;
}

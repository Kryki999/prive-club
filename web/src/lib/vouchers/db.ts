/* Połączenie z bazą bonów (Neon Postgres). Adres w zmiennej DATABASE_URL. */
import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let client: NeonQueryFunction<false, false> | null = null;

export function sql() {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("Brak DATABASE_URL: dodaj adres bazy bonów w zmiennych środowiskowych.");
    client = neon(url);
  }
  return client;
}

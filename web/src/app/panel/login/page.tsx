import { redirect } from "next/navigation";
import { isLoggedIn } from "@/lib/vouchers/auth";
import { loginAction } from "../actions";

const MSG: Record<string, string> = {
  bad: "Nieprawidłowe hasło.",
  blocked: "Za dużo nieudanych prób. Spróbuj ponownie za 15 minut.",
};

export default async function Login({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  if (await isLoggedIn()) redirect("/panel");
  const { err } = await searchParams;
  return (
    <main className="pn-login">
      <form action={loginAction} className="pn-card">
        <p className="pn-logo">PRIVÉ <span>Bony</span></p>
        <h1>Panel bonów</h1>
        {err && <p className="pn-flash pn-flash--err" role="alert">{MSG[err] || "Nie udało się zalogować."}</p>}
        <label className="pn-field">
          <span>Hasło</span>
          <input type="password" name="password" autoComplete="current-password" required autoFocus />
        </label>
        <button className="pn-btn pn-btn--dark" type="submit">Zaloguj</button>
      </form>
    </main>
  );
}

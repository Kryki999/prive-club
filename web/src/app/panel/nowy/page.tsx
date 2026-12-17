import { requirePanel } from "@/lib/vouchers/auth";
import { VOUCHER_VALID_MONTHS } from "@/lib/vouchers/config";
import { createAction } from "../actions";
import { By, NewVoucherFields } from "../client";
import { Back, Flash, Head } from "../ui";

/* Ręczne wystawienie bonu: sprzedaż w salonie albo bon fizyczny (potem naklejka z QR na odwrót). */
export default async function Nowy({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  await requirePanel();
  const { err } = await searchParams;
  return (
    <>
      <Head />
      <main className="pn-main">
        <Back />
        <h1 className="pn-title">Nowy bon</h1>
        <p className="pn-muted">Np. bon kupiony w salonie. Ważny {VOUCHER_VALID_MONTHS} miesięcy. Po zapisaniu wydrukujesz naklejkę z kodem QR.</p>
        <Flash err={err} />
        <form action={createAction} className="pn-card pn-form">
          <By />
          <NewVoucherFields />
          <div className="pn-group">
            <p className="pn-label">Dla kogo</p>
            <input name="recipient_name" className="pn-input" placeholder="Imię osoby obdarowanej (opcjonalnie)" />
          </div>
          <details className="pn-more">
            <summary>Więcej: kupujący, dedykacja, notatka</summary>
            <div className="pn-stack">
              <input name="buyer_name" className="pn-input" placeholder="Kupujący: imię i nazwisko" />
              <input name="buyer_email" type="email" className="pn-input" placeholder="E-mail kupującego" />
              <input name="recipient_email" type="email" className="pn-input" placeholder="E-mail osoby obdarowanej" />
              <input name="dedication" className="pn-input" maxLength={140} placeholder="Dedykacja" />
              <input name="note" className="pn-input" placeholder="Notatka wewnętrzna, np. zapłacono kartą" />
            </div>
          </details>
          <button className="pn-btn pn-btn--dark pn-btn--wide" type="submit">Wystaw bon</button>
        </form>
      </main>
    </>
  );
}

import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { requirePanel } from "@/lib/vouchers/auth";
import { normalizeCode } from "@/lib/vouchers/code";
import { PANEL_BASE } from "@/lib/vouchers/config";
import { getByCode } from "@/lib/vouchers/repo";
import { date } from "../../../ui";
import { PrintButton } from "./print";


/* Naklejka na odwrót bonu fizycznego: duży QR, pod nim kod do przepisania i termin. Rozmiar 40 × 55 mm. */
export default async function Naklejka({ params }: { params: Promise<{ code: string }> }) {
  await requirePanel();
  const code = normalizeCode(decodeURIComponent((await params).code));
  const data = code ? await getByCode(code) : null;
  if (!data) notFound();
  const { v } = data;
  const qr = await QRCode.toString(`${PANEL_BASE}/bon/${v.code}`, { type: "svg", margin: 0, errorCorrectionLevel: "M" });
  return (
    <main className="pn-print">
      <div className="pn-sticker">
        <div className="pn-sticker__qr" dangerouslySetInnerHTML={{ __html: qr }} />
        <p className="pn-sticker__c">{v.code}</p>
        <p className="pn-sticker__d">ważny do {date(v.valid_until)}</p>
      </div>
      <p className="pn-print__hint pn-noprint">Naklejka 40 × 55 mm. Przy drukowaniu wybierz rozmiar papieru zgodny z etykietą.</p>
      <PrintButton />
    </main>
  );
}

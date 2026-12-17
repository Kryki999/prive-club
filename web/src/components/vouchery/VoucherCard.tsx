/* Podgląd e-bonu: ten sam układ w kreatorze, w potwierdzeniu i (docelowo) w PDF.
   Skaluje się z szerokością (container query), więc wygląda tak samo na telefonie i na komputerze. */
import type { Theme } from "@/data/vouchery";

export type CardData = {
  theme: Theme;
  main: string;          // „500 zł” albo nazwa zabiegu / zestawu
  isAmount: boolean;
  items?: string[];      // zabiegi zestawu
  to?: string;
  from?: string;
  message?: string;
  code?: string;
  validUntil?: string;
  qr?: string;           // SVG kodu QR (tylko w potwierdzeniu)
};

export function VoucherCard({ d }: { d: CardData }) {
  const t = d.theme;
  return (
    <div className={`vc${t.season ? " vc--season" : ""}`} style={{ "--vc-bg": t.bg, "--vc-ink": t.ink, "--vc-sub": t.sub, "--vc-line": t.line } as React.CSSProperties}>
      <div className="vc__in">
        <div className="vc__top">
          <img className="vc__logo" src={`/brand/prive-logo-${t.logo}.svg`} alt="Privé Beauty & Hair" />
          <span className="vc__kind">Bon podarunkowy</span>
        </div>
        <div className="vc__mid">
          {d.to ? <p className="vc__to">dla <em>{d.to}</em></p> : <p className="vc__to vc__to--ph">dla <em>…</em></p>}
          <p className={`vc__main${d.isAmount ? "" : " vc__main--name"}`}>{d.main}</p>
          {d.items && d.items.length > 0 && <p className="vc__items">{d.items.join(" · ")}</p>}
          {d.message && <p className="vc__msg">„{d.message}”</p>}
        </div>
        <div className="vc__bot">
          <span className="vc__from">{d.from ? <>od <em>{d.from}</em></> : ""}</span>
          <span className="vc__meta">
            {d.qr && <span className="vc__qr" dangerouslySetInnerHTML={{ __html: d.qr }} />}
            <span>
              <b>{d.code || "PRV-••••-••"}</b>
              <small>{d.validUntil ? `ważny do ${d.validUntil}` : "ważny 12 miesięcy"}</small>
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

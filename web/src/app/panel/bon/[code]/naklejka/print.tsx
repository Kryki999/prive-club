"use client";
export function PrintButton() {
  return <button className="pn-btn pn-btn--dark pn-noprint" type="button" onClick={() => window.print()}>Drukuj</button>;
}

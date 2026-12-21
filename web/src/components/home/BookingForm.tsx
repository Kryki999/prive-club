"use client";
/* Finał każdej strony: formularz konsultacji wprost na stronie (bez dodatkowego kliknięcia).
   Na podstronie zabiegu nazwa zabiegu z nagłówka strony trafia do dopisku „Pytasz o” i do maila. */
import { useEffect, useState } from "react";
import { ConsultForm } from "@/components/booking/ConsultForm";
import { whatOf } from "@/lib/lead";

export function BookingForm() {
  const [what, setWhat] = useState("");
  useEffect(() => { setWhat(whatOf(null)); }, []);
  return <div className="final__form reveal"><ConsultForm inline what={what} place="Sekcja: Umów swoją wizytę (dół strony)" /></div>;
}

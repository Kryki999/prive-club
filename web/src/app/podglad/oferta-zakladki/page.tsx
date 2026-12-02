import { redirect } from "next/navigation";

// Podgląd wycofany (oferta w zakładkach) — można usunąć cały folder src/app/podglad.
export default function PodgladZakladki() {
  redirect("/");
}

import { SalonWhere } from "@/components/contact/SalonWhere";

/** Strona główna: gdzie jesteśmy — centrum Gdańska, adres, godziny, dojazd i mapa (ten sam blok co na stronie Kontakt). */
export function Location() {
  return (
    <section className="tp-sec hm-loc" id="dojazd" aria-labelledby="hm-loc-t">
      <div className="tp-in">
        <div className="tp-head">
          <h2 className="h2 tp-h" id="hm-loc-t">W samym centrum <em>Gdańska</em></h2>
          <p className="tp-sub">Ul. Rajska 1, obok Galerii Madison, kilka minut pieszo od dworca Gdańsk Główny. Kosmetologia, laseroterapia, modelowanie sylwetki i fryzjer są pod jednym dachem, na 300 m².</p>
        </div>
        <SalonWhere />
      </div>
    </section>
  );
}

"use client";
import { useState } from "react";
import { SALON } from "@/data/salon";

/* Mapa Google wczytuje się dopiero po kliknięciu: bez zgody nie łączymy się z Google (pliki cookies Map).
   Do tego czasu jasna „makieta mapy” z pinezką (bez zdjęcia, żeby nie powtarzać kadru z banera). */
export function MapLoad() {
  const [on, setOn] = useState(false);
  return (
    <div className={`ct-map${on ? " is-on" : ""}`}>
      {on ? (
        <iframe src={SALON.mapEmbed} title="Mapa: Privé Beauty & Hair, ul. Rajska 1, Gdańsk" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <div className="ct-map__cover">
          <span className="ct-map__pin" aria-hidden="true"><svg><use href="#i-pin" /></svg></span>
          <b>{SALON.street}, {SALON.city}</b>
          <span className="ct-map__near">Obok Galerii Madison, kilka minut pieszo od dworca</span>
          <div className="ct-map__btns">
            <button type="button" className="btn btn-book" onClick={() => setOn(true)}>Pokaż mapę <span className="btn__ic"><svg><use href="#i-pin" /></svg></span></button>
            <a className="ct-map__route" href={SALON.map} target="_blank" rel="noopener">Wyznacz trasę</a>
          </div>
          <small>Mapa wczyta się z Google Maps.</small>
        </div>
      )}
    </div>
  );
}

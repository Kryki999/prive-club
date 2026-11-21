"use client";
/* Pigułka rezerwacji w finale. Na razie bez wysyłki — docelowo: server action / CRM albo przekierowanie do Booksy. */
export function BookingForm() {
  return (
    <form className="book reveal" onSubmit={(e) => e.preventDefault()}>
      <label className="book__f">
        <span className="sr">Usługa</span>
        <select defaultValue="Fryzjerstwo">
          <option>Fryzjerstwo</option>
          <option>Kosmetologia</option>
          <option>Trychologia</option>
          <option>Konsultacja</option>
          <option>Akademia</option>
        </select>
      </label>
      <label className="book__f book__f--grow">
        <span className="sr">Telefon</span>
        <input type="tel" placeholder="Twój numer telefonu" autoComplete="tel" />
      </label>
      <button className="btn btn-primary btn-sm" type="submit">
        Umów wizytę <span className="btn__ic"><svg><use href="#i-arrow" /></svg></span>
      </button>
    </form>
  );
}

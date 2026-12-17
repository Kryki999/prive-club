/* Bon w kopercie odtworzony w HTML/CSS: biała torebka Privé i dwa bony (czarny, biały) ułożone w wachlarz.
   Bez zdjęć, skaluje się z szerokością (container query). `top` = który kolor leży na wierzchu. */
export function PhysicalSet({ top = "czarny", withEbon }: { top?: "czarny" | "bialy"; withEbon?: React.ReactNode }) {
  const black = (
    <div className="ps-card ps-card--black" key="b">
      <img src="/brand/prive-logo-biale.svg" alt="" />
    </div>
  );
  const white = (
    <div className="ps-card ps-card--white" key="w">
      <img src="/brand/prive-logo-czarne.svg" alt="" />
    </div>
  );
  return (
    <div className="ps" role="img" aria-label="Bony Privé w czarnej i białej kopercie oraz biała torebka z logo">
      <div className="ps__bag">
        <svg className="ps__handle" viewBox="0 0 100 60" aria-hidden="true"><path d="M30 60 C30 10, 70 10, 70 60" /></svg>
        <div className="ps__bagbody"><img src="/brand/prive-logo-czarne.svg" alt="" /></div>
      </div>
      <div className="ps__cards">{top === "czarny" ? [white, black] : [black, white]}</div>
      {withEbon && <div className="ps__ebon">{withEbon}</div>}
    </div>
  );
}

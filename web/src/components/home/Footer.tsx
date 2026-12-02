import { BrandMark } from "@/components/BrandMark";

/** base = "/" na podstronach — kotwice prowadzą wtedy do strony głównej. */
export function Footer({ base = "" }: { base?: string }) {
  return (
    <>
      {/* ═══ STOPKA — ciemna, litery „wskakują” sprężyście ═══ */}
      <footer className="ft tone-dark" data-ft="">
        <div className="container">
          <p className="ft__big"><BrandMark className="pv--ft" enter /></p>
          <div className="ft__top">
            <div><p className="ft__claim">Zaawansowana kosmetologia, laser i modelowanie sylwetki w sercu Gdańska.</p></div>
            <a className="ft__contact" href={`${base}#kontakt`}>Kontakt</a>
          </div>
          <div className="ft__grid">
            <div><h4>Salon</h4><p>ul. Rajska 1/5F.G<br />80-850 Gdańsk</p><p>pon.–pt. 8:00–20:00<br />sob. 8:00–16:00</p><a href="mailto:book@prive-club.pl">book@prive-club.pl</a></div>
            <div><h4>Oferta</h4><a href="https://prive-club.pl/laseroterapia/">Laseroterapia</a><a href="https://prive-club.pl/modelowanie-sylwetki/">Modelowanie sylwetki</a><a href="https://prive-club.pl/kosmetologia-estetyczna/">Kosmetologia estetyczna</a><a href="https://prive-club.pl/makijaz-permanentny/">Makijaż permanentny</a><a href="https://prive-club.pl/zabiegi-dla-panow/">Dla panów</a><a href="#">Cennik</a></div>
            <div><h4>Privé</h4><a href={`${base}#ekspertka`}>Ekspertka</a><a href="https://permanentny-anastazja.pl/szkolenia-stacjonarne/">Szkolenia PMU</a><a href={`${base}#faq`}>Pytania i odpowiedzi</a><a href="https://hairclinicprive.pl/">Hair Clinic Privé</a><a href="https://permanentny-anastazja.pl/">Anastasia PMU</a></div>
            <div><h4>Social</h4><a href="https://www.instagram.com/prive_beauty_hair_official/">Instagram</a><a href="https://www.facebook.com/profile.php?id=61572550635968">Facebook</a><a href="https://www.youtube.com/@PrivebeautyhairGda%C5%84sk/featured">YouTube</a><a href="https://booksy.com/pl-pl/98864_prive-beauty-hair_salon-kosmetyczny_20383_gdansk">Booksy</a></div>
          </div>
          <div className="ft__base"><span>© 2026 Privé Beauty &amp; Hair</span><span>Polityka prywatności · Regulamin</span></div>
        </div>
      </footer>
    </>
  );
}

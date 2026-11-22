import { FAQ } from "@/data/home";

/* ═══ 10 · FAQ — ten sam UI co dawna sekcja akademii: tytuł po lewej (przyklejony), po prawej pastelowe karty
   z kropkami w rogach, które otwierają się przy przewijaniu (desktop) albo po kliknięciu. Tuż przed rezerwacją:
   odpowiada na wątpliwości, które blokują zapis. Szkolenia = ostatnie pytanie z linkiem do Anastasia PMU. ═══ */
const TONES = ["rose", "nude", "lilac"] as const;

function FaqHelp({ className }: { className: string }) {
  return (
    <div className={`faq__help ${className}`}>
      <p className="small">Nie ma tu Twojego pytania? Zadzwoń, chętnie odpowiemy.</p>
      <a className="btn btn-dark" href="tel:+48506815708">Zadzwoń: 506 815 708 <span className="btn__ic"><svg><use href="#i-phone" /></svg></span></a>
    </div>
  );
}

export function Faq() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="section acad faqs" id="faq">
      <div className="container acad__in">
        <div className="acad__side">
          <h2 className="h2">Zanim <em>przyjdziesz</em></h2>
          <p className="lead">Najczęstsze pytania klientek o konsultacje, zabiegi i dojazd do salonu.</p>
          <FaqHelp className="faq__help--side" />
        </div>
        <div className="acc acc--faq" data-acc="click">
          {FAQ.map((f, i) => (
            <article className={`acc__i acc__i--${TONES[i % 3]}${i === 0 ? " is-open" : ""}`} data-acc-i="" key={f.q}>
              <header className="acc__h"><h3 className="acc__t">{f.q}</h3></header>
              <div className="acc__b"><div className="acc__bi">
                <p className="acc__a">{f.a}</p>
                {f.link && (
                  <div className="acc__row">
                    <a className="btn btn-dark btn-sm" href={f.link[1]} target={f.link[1].startsWith("http") ? "_blank" : undefined} rel="noopener">
                      {f.link[0]} <span className="btn__ic"><svg><use href="#i-arrow-ur" /></svg></span>
                    </a>
                  </div>
                )}
              </div></div>
            </article>
          ))}
        </div>
        {/* telefon: „Nie ma tu Twojego pytania?” pod pytaniami (na komputerze stoi w lewej kolumnie pod tytułem) */}
        <FaqHelp className="faq__help--end" />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}

/* Promocje — kafelek w hero strony głównej + podstrona /promocje/[slug].
   Pierwsza promocja z listy (HERO_PROMO) pokazuje się w hero. Gdy nie ma żadnej aktualnej promocji, zostaw pustą tablicę —
   kafelek w hero po prostu zniknie.
   UWAGA: treść poniżej to przykład do potwierdzenia z salonem (zakres zabiegu, termin ważności, regulamin). */

export type Promo = {
  slug: string;
  /** mały napis nad tekstem kafelka */
  kicker: string;
  /** tekst kafelka w hero — jedno, dwa krótkie zdania */
  card: string;
  /** nagłówek podstrony; *gwiazdki* = słowo w kursywie */
  title: string;
  lead: string;
  price: string;
  /** podpis przy cenie, np. „konsultacja + zabieg” */
  priceNote?: string;
  oldPrice?: string;
  /** np. „do 30.11.2026” — pusty = bez daty */
  validUntil?: string;
  includes: string[];
  forWho: string[];
  image: string;
};

export const PROMOS: Promo[] = [
  {
    slug: "zabiegi-laserowe-twarz",
    kicker: "Aktualna promocja",
    card: "Zabiegi laserowe na twarz: konsultacja + zabieg za 549 zł.",
    title: "Zabiegi laserowe na *twarz*",
    lead: "Konsultacja ze specjalistką i zabieg laserowy w jednym pakiecie. Najpierw sprawdzamy, czego potrzebuje Twoja skóra, potem dobieramy laser do problemu.",
    price: "549 zł",
    priceNote: "konsultacja + zabieg",
    includes: [
      "Konsultacja kosmetologiczna i ocena stanu skóry",
      "Zabieg laserowy dobrany do problemu skóry",
      "Zalecenia pielęgnacyjne po zabiegu",
    ],
    forWho: ["Przebarwienia", "Naczynka i rumień", "Zmiany trądzikowe", "Pierwsze oznaki starzenia"],
    image: "/media/stills/peelingi-laser.jpg",
  },
];

export const HERO_PROMO: Promo | undefined = PROMOS[0];
export const promoBySlug = (slug: string) => PROMOS.find((p) => p.slug === slug);

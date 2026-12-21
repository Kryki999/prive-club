import { SITE, SITE_NAME } from "@/lib/seo";
import { BOOKSY, INSTAGRAM } from "@/data/home";

/* Dane strukturalne dla Google (schema.org, JSON-LD). Niewidoczne na stronie. */

export function Ld({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const SALON_ID = `${SITE}/#salon`;

/* Wizytówka salonu: ten sam adres, telefon i godziny co w stopce i w wizytówce Google. */
export const SALON_LD = {
  "@context": "https://schema.org",
  "@type": ["BeautySalon", "HairSalon"],
  "@id": SALON_ID,
  name: SITE_NAME,
  url: SITE,
  logo: `${SITE}/brand/prive-logo.png`,
  image: [`${SITE}/media/og/home.jpg`, `${SITE}/media/scenes/hero.jpg`],
  telephone: "+48506815708",
  email: "book@prive-club.pl",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ul. Rajska 1/5F.G",
    postalCode: "80-850",
    addressLocality: "Gdańsk",
    addressRegion: "pomorskie",
    addressCountry: "PL",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "20:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "16:00" },
  ],
  sameAs: [INSTAGRAM, "https://www.facebook.com/profile.php?id=61572550635968", "https://www.youtube.com/@PrivebeautyhairGda%C5%84sk", BOOKSY],
  areaServed: { "@type": "City", name: "Gdańsk" },
};

export function SalonLd() {
  return <Ld data={SALON_LD} />;
}

/* Działy: nazwa w okruszkach. Peelingi nie mają własnej strony działu, więc wiszą pod kosmetologią pielęgnacyjną. */
const DEPTS: Record<string, [string, string]> = {
  "laseroterapia": ["Laseroterapia", "/laseroterapia"],
  "kosmetologia-estetyczna": ["Kosmetologia estetyczna", "/kosmetologia-estetyczna"],
  "kosmetologia-pielegnacyjna": ["Kosmetologia pielęgnacyjna", "/kosmetologia-pielegnacyjna"],
  "peelingi-chemiczne": ["Kosmetologia pielęgnacyjna", "/kosmetologia-pielegnacyjna"],
  "modelowanie-sylwetki": ["Modelowanie sylwetki", "/modelowanie-sylwetki"],
  "leczenie-wypadajacych-wlosow": ["Leczenie wypadających włosów", "/leczenie-wypadajacych-wlosow"],
  "fryzjer": ["Salon fryzjerski", "/fryzjer"],
  "zabiegi-dla-panow": ["Zabiegi dla panów", "/zabiegi-dla-panow"],
};

/* `name` = nazwa podstrony bez „w Gdańsku”. */
/* Cena „od X zł” z podstrony → liczba do danych strukturalnych. „Wycena” i inne bez liczby: bez ceny. */
function priceFrom(from?: string): number | null {
  const m = from?.replace(/\s/g, "").match(/(\d+(?:[.,]\d+)?)zł/i);
  return m ? Number(m[1].replace(",", ".")) : null;
}

/* Okruszki, usługa (z ceną „od”) i pytania z sekcji FAQ podstrony.
   FAQ i cena pochodzą z tych samych danych, które widać na stronie (wymóg Google: dane strukturalne = treść strony). */
export function PageLd({ path, name, service = true, faq, price }: { path: string; name: string; service?: boolean; faq?: { q: string; a: string; todo?: boolean }[]; price?: string }) {
  const [seg, sub] = path.slice(1).split("/");
  const dept = DEPTS[seg];
  const crumbs: [string, string][] = [["Start", "/"]];
  if (dept && sub) crumbs.push(dept);
  crumbs.push([name, path]);
  const data: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + (u === "/" ? "" : u) })),
    },
  ];
  if (service) {
    const low = priceFrom(price);
    data.push({
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}${path}#usluga`,
      name,
      url: SITE + path,
      ...(low ? { offers: { "@type": "Offer", url: SITE + path, priceCurrency: "PLN", price: low, priceSpecification: { "@type": "PriceSpecification", minPrice: low, priceCurrency: "PLN" } } } : {}),
      ...(dept ? { category: dept[0] } : {}),
      provider: { "@id": SALON_ID, "@type": "BeautySalon", name: SITE_NAME },
      areaServed: { "@type": "City", name: "Gdańsk" },
    });
  }
  const qa = (faq ?? []).filter((f) => !f.todo && f.q && f.a);
  if (qa.length) {
    data.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: qa.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return <Ld data={data} />;
}

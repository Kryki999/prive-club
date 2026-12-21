import { SITE, SITE_NAME } from "@/lib/seo";
import { CATS, KATALOG, type CatKey } from "@/data/katalog";
import { SALON, HOURS_TABLE } from "@/data/salon";

/* /llms.txt — krótka ściągawka o salonie dla asystentów AI (ChatGPT, Claude, Gemini, Perplexity).
   Format: https://llmstxt.org. Budowana z tych samych danych co strona (katalog zabiegów, dane salonu),
   więc nowa podstrona zabiegu trafia tu sama. Generowana raz przy wdrożeniu. */

const ORDER: CatKey[] = ["laser", "estetyczna", "pielegnacja", "peelingi", "sylwetka", "wlosy", "fryzjer"];

function body(): string {
  const days = HOURS_TABLE.filter((h) => h.h && !/zamkni/i.test(h.h)).map((h) => `${h.day} ${h.h}`).join(", ");
  const lines: string[] = [
    `# ${SITE_NAME}`,
    "",
    `> Salon kosmetologii, laseroterapii, modelowania sylwetki i fryzjerstwa w Gdańsku (${SALON.street}, ${SALON.city}), kilka minut od dworca Gdańsk Główny. Założycielka: Anastazja Brusnitsena, kosmetolog i linergistka.`,
    "",
    "## Kontakt i rezerwacja",
    "",
    `- Adres: ${SALON.street}, ${SALON.city}`,
    ...SALON.phones.map((p) => `- Telefon: ${p.label}`),
    `- E-mail: ${SALON.email}`,
    ...(days ? [`- Godziny otwarcia: ${days}`] : []),
    `- [Rezerwacja online (Booksy)](${SALON.booksy})`,
    `- [Kontakt i dojazd](${SITE}/kontakt)`,
    `- [O salonie i zespole](${SITE}/o-nas)`,
  ];
  for (const cat of ORDER) {
    const seen = new Set<string>();
    const items = Object.values(KATALOG).filter((e) => e.cat === cat && e.page && !seen.has(e.page) && seen.add(e.page));
    if (!items.length) continue;
    lines.push("", `## ${CATS[cat].name}`, "");
    for (const e of items) lines.push(`- [${e.name}](${SITE}${e.page})`);
  }
  lines.push("", "## Uwagi", "", "- Ceny „od” i szczegóły zabiegów (przebieg, przeciwwskazania, efekty, FAQ) są na podstronach zabiegów.", "- Przed zabiegami estetycznymi salon zaprasza na konsultację z oceną skóry.", "");
  return lines.join("\n");
}

export function GET() {
  return new Response(body(), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}

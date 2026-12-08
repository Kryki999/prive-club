/* Dane salonu dla stron Kontakt i O nas (i sekcji zespołu na stronie głównej).
   Adres, godziny i telefony: z prive-club.pl. Do potwierdzenia przez salon: główny numer i jeden zapis adresu. */

export const SALON = {
  street: "ul. Rajska 1/5F.G",
  city: "80-850 Gdańsk",
  map: "https://maps.app.goo.gl/xtUBxEeYgvxcnSaU8",
  mapEmbed: "https://www.google.com/maps?q=Rajska+1,+80-850+Gda%C5%84sk&z=16&output=embed",
  phones: [
    { href: "tel:+48506815708", label: "+48 506 815 708" },
    { href: "tel:+48508856101", label: "+48 508 856 101" },
  ],
  email: "book@prive-club.pl",
  booksy: "https://booksy.com/pl-pl/98864_prive-beauty-hair_salon-kosmetyczny_20383_gdansk",
  social: [
    { id: "ig", name: "Instagram", handle: "@prive_beauty_hair_official", href: "https://www.instagram.com/prive_beauty_hair_official/", txt: "Efekty zabiegów, metamorfozy i kulisy salonu." },
    { id: "fb", name: "Facebook", handle: "Privé Beauty & Hair", href: "https://www.facebook.com/profile.php?id=61572550635968", txt: "Promocje, nowości i wiadomości do salonu." },
    { id: "yt", name: "YouTube", handle: "Privé Beauty & Hair Gdańsk", href: "https://www.youtube.com/@PrivebeautyhairGda%C5%84sk/featured", txt: "Filmy z zabiegów, które robimy w salonie." },
  ],
  /* dojazd: te same informacje co w FAQ na stronie głównej */
  getThere: [
    { k: "Pieszo i komunikacją", v: "Kilka minut od dworca Gdańsk Główny, obok Galerii Madison." },
    { k: "Samochodem", v: "Najwygodniej zostawić auto na parkingu Galerii Madison." },
  ],
};

/* Godziny: indeks dnia jak w Date.getDay() (0 = niedziela). Ta sama tabela jest w src/lib/lead.ts. */
export const HOURS_TABLE: { d: number; day: string; h: string }[] = [
  { d: 1, day: "Poniedziałek", h: "8:00–20:00" },
  { d: 2, day: "Wtorek", h: "8:00–20:00" },
  { d: 3, day: "Środa", h: "8:00–20:00" },
  { d: 4, day: "Czwartek", h: "8:00–20:00" },
  { d: 5, day: "Piątek", h: "8:00–20:00" },
  { d: 6, day: "Sobota", h: "8:00–16:00" },
  { d: 0, day: "Niedziela", h: "zamknięte" },
];

/* Zespół: zdjęcia i podpisy z materiałów salonu (tymczasowe, do zebrania pionowe portrety całego zespołu). */
export type Member = { name: string; role: string; img: string; pos?: string; team: "kosmetologia" | "fryzjer" | "recepcja" };
export const FOUNDER: Member = { name: "Anastazja Brusnitsena", role: "Założycielka · kosmetolog i linergistka", img: "/media/team/anastazja.jpg", team: "kosmetologia" };
export const TEAM: Member[] = [
  FOUNDER,
  { name: "Julia Płackowska", role: "mgr kosmetologii", img: "/media/team/julia-plackowska.jpg", team: "kosmetologia" },
  { name: "Monika Reszczyńska", role: "mgr kosmetologii", img: "/media/team/monika-reszczynska.jpg", team: "kosmetologia" },
  { name: "Małgorzata Kos", role: "mgr kosmetologii", img: "/media/team/malgorzata-kos.jpg", team: "kosmetologia" },
  { name: "Anna Kiełbińska", role: "Kosmetolog", img: "/media/team/anna-kielbinska.jpg", team: "kosmetologia" },
  { name: "Kasia", role: "Fryzjerka · managerka", img: "/media/team/kasia.jpg", team: "fryzjer" },
  { name: "Luda", role: "Fryzjerka", img: "/media/team/luda.jpg", team: "fryzjer" },
  { name: "Nikola", role: "Fryzjerka", img: "/media/team/nikola.jpg", team: "fryzjer" },
  { name: "Agata", role: "Fryzjerka", img: "/media/team/agata.jpg", team: "fryzjer" },
  { name: "Angelika", role: "Fryzjerka", img: "/media/team/angelika.jpg", team: "fryzjer" },
  { name: "Sofiia Zielińska", role: "Koordynatorka recepcji", img: "/media/team/sofiia-zielinska.jpg", team: "recepcja" },
];

/* Liczby salonu: te same co w sekcji zespołu i na podstronach zabiegów. */
export const SALON_FACTS: { v: string; k: string }[] = [
  { v: "2012", k: "rok otwarcia salonu" },
  { v: "48 000+", k: "klientów od 2012" },
  { v: "4,9", k: "średnia ocen w Booksy" },
  { v: "2 100+", k: "opinii klientów" },
];

/* Sprzęt (nazwy z prive-club.pl) z linkiem do zabiegu, w którym pracuje. */
export const GEAR: { name: string; what: string; href: string }[] = [
  { name: "DermoDetector AI Pro", what: "Analiza skóry", href: "/kosmetologia-pielegnacyjna/analiza-skory" },
  { name: "E-Light IPL+RF", what: "Naczynka, przebarwienia, trądzik", href: "/laseroterapia" },
  { name: "SHR Epil Motion", what: "Depilacja laserowa", href: "/laseroterapia/depilacja-laserowa" },
  { name: "Dermapen 4.0", what: "Mikronakłuwanie", href: "/kosmetologia-estetyczna/dermapen" },
  { name: "BTL X-Wave", what: "Cellulit i jędrność", href: "/modelowanie-sylwetki/fala-uderzeniowa" },
  { name: "Storz Medical", what: "Fala uderzeniowa", href: "/modelowanie-sylwetki/fala-uderzeniowa" },
  { name: "LPG Alliance", what: "Endermologia", href: "/modelowanie-sylwetki/endermologia-lpg" },
  { name: "Geneo", what: "Dotlenienie skóry", href: "/kosmetologia-pielegnacyjna/geneo" },
];

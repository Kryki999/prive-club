/* Dokumenty prawne strony. Dane firmy ze starej strony prive-club.pl (polityka prywatności i regulamin, 12.2026),
   potwierdzone przez zleceniodawcę jako aktualne. Teksty przygotowane do przejrzenia przez prawnika przed startem.
   Sekcja: h = nagłówek, body = akapity (string) albo listy (string[]). */

export const COMPANY = {
  owner: "Dawid Ponieważ",
  names: "„PRIVE” DAWID PONIEWAŻ oraz „PAY UP” DAWID PONIEWAŻ",
  seat: "ul. Ludwika Beethovena 181, 80-171 Gdańsk",
  salon: "ul. Rajska 1/5F.G, 80-850 Gdańsk",
  nip: "5832871216",
  email: "book@prive-club.pl",
  phones: "+48 506 815 708, +48 508 856 101",
  brand: "Privé Beauty & Hair",
};

export type LegalDoc = { slug: string; title: string; lead: string; updated: string; sections: { h: string; body: (string | string[])[] }[] };

const ADMIN = `${COMPANY.owner}, prowadzący działalność gospodarczą pod firmami ${COMPANY.names}, ${COMPANY.seat}, NIP ${COMPANY.nip}, prowadzący salon ${COMPANY.brand} przy ${COMPANY.salon}`;

export const PRIVACY: LegalDoc = {
  slug: "polityka-prywatnosci",
  title: "Polityka prywatności",
  lead: "Jak dbamy o Twoje dane, gdy korzystasz ze strony, wysyłasz zgłoszenie albo umawiasz wizytę.",
  updated: "22 grudnia 2026",
  sections: [
    { h: "1. Kto jest administratorem danych", body: [
      `Administratorem Twoich danych osobowych jest ${ADMIN} (dalej: „my”, „salon”).`,
      `W sprawach danych osobowych napisz do nas na ${COMPANY.email} albo zadzwoń: ${COMPANY.phones}.`,
    ] },
    { h: "2. Formularz konsultacji na stronie", body: [
      "Gdy wysyłasz formularz „Umów konsultację”, przetwarzamy:",
      ["imię i numer telefonu,", "informację, czego dotyczy konsultacja, i porę, w której możemy zadzwonić,", "treść wiadomości, jeśli wypełnisz pole „Chcesz coś dodać?”,", "dane techniczne zgłoszenia: podstronę i miejsce na stronie, z którego je wysłano, źródło wejścia na stronę (np. parametry kampanii reklamowej UTM, identyfikator kliknięcia reklamy fbclid lub gclid, adres strony, z której przyszłaś), rodzaj urządzenia oraz datę i godzinę."],
      "Cele i podstawy prawne:",
      ["kontakt z Tobą, doradzenie zabiegu i umówienie wizyty na Twoje żądanie, czyli działania przed zawarciem umowy (art. 6 ust. 1 lit. b RODO) oraz Twoja zgoda na kontakt telefoniczny (art. 6 ust. 1 lit. a RODO),", "ocena, które działania i reklamy przyprowadzają do nas klientów, na podstawie naszego prawnie uzasadnionego interesu (art. 6 ust. 1 lit. f RODO)."],
      "Dane ze zgłoszenia przechowujemy do 12 miesięcy od jego wysłania. Jeśli zostaniesz naszą klientką lub klientem, dalej przechowujemy je tak, jak dane klientów salonu (punkt 4).",
      "Podanie danych jest dobrowolne, ale bez numeru telefonu nie będziemy mogli oddzwonić.",
      "Pole „Chcesz coś dodać?” jest opcjonalne. Prosimy, nie wpisuj w nim informacji o zdrowiu: porozmawiamy o nich przez telefon albo w salonie. Jeśli mimo to je podasz, wykorzystamy je tylko do odpowiedzi na Twoje zgłoszenie, na podstawie Twojej wyraźnej zgody (art. 9 ust. 2 lit. a RODO).",
    ] },
    { h: "3. Kontakt telefoniczny, e-mail i media społecznościowe", body: [
      "Gdy dzwonisz, piszesz e-mail albo wiadomość na Facebooku lub Instagramie, przetwarzamy dane, które nam podasz, żeby odpowiedzieć i załatwić sprawę (art. 6 ust. 1 lit. b i f RODO). Przechowujemy je do czasu załatwienia sprawy, a potem nie dłużej niż 12 miesięcy, chyba że są potrzebne do obsługi wizyty.",
      "Na naszych profilach w serwisach Facebook i Instagram jesteśmy współadministratorem danych razem z Meta Platforms Ireland Ltd. Zasady przetwarzania danych przez Meta opisuje polityka prywatności Meta.",
    ] },
    { h: "4. Rezerwacje przez Booksy i wizyty w salonie", body: [
      "Rezerwacje online prowadzimy przez serwis Booksy. Dane, które podajesz w aplikacji Booksy, przetwarza Booksy International sp. z o.o. na zasadach opisanych w swojej polityce prywatności. My otrzymujemy dane potrzebne do obsługi rezerwacji i wykonania usługi (art. 6 ust. 1 lit. b RODO).",
      "Dane klientów salonu przechowujemy przez czas korzystania z naszych usług, a następnie przez okres wymagany przepisami podatkowymi i rachunkowymi oraz przez okres przedawnienia roszczeń.",
      "Dane zbierane bezpośrednio w salonie, w tym informacje o zdrowiu z wywiadu przed zabiegiem, przetwarzamy na zasadach opisanych w klauzuli informacyjnej, którą otrzymasz w salonie.",
      "Salon jest objęty monitoringiem wizyjnym w celu zapewnienia bezpieczeństwa osób i mienia (art. 6 ust. 1 lit. f RODO). Nagrania przechowujemy nie dłużej niż 3 miesiące, chyba że są potrzebne jako dowód w postępowaniu.",
    ] },
    { h: "5. Komu przekazujemy dane", body: [
      "Twoje dane mogą otrzymać wyłącznie podmioty, które pomagają nam prowadzić stronę i salon, na podstawie umów powierzenia lub jako odrębni administratorzy:",
      ["Vercel Inc. (hosting strony i zbiorcze statystyki odwiedzin bez plików cookies),", "Resend (wysyłka e-maili ze zgłoszeniami z formularza),", "Google Ireland Ltd. (Google Analytics i reklamy Google, tylko po Twojej zgodzie na cookies, oraz Mapy Google, gdy klikniesz „Pokaż mapę”),", "Meta Platforms Ireland Ltd. (Piksel Meta i reklamy na Facebooku i Instagramie, tylko po Twojej zgodzie na cookies),", "Booksy International sp. z o.o. (rezerwacje),", "biuro rachunkowe i dostawcy usług IT."],
      "Niektórzy z tych dostawców mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym, w szczególności w USA. W takim przypadku dane są chronione na podstawie decyzji Komisji Europejskiej (EU-U.S. Data Privacy Framework) albo standardowych klauzul umownych zatwierdzonych przez Komisję.",
    ] },
    { h: "6. Twoje prawa", body: [
      "Masz prawo do:",
      ["dostępu do swoich danych i otrzymania ich kopii,", "sprostowania danych,", "usunięcia danych,", "ograniczenia przetwarzania,", "przenoszenia danych,", "sprzeciwu wobec przetwarzania na podstawie prawnie uzasadnionego interesu,", "cofnięcia zgody w dowolnym momencie (bez wpływu na zgodność z prawem przetwarzania przed jej cofnięciem),", "wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa)."],
      `Żeby skorzystać z praw, napisz na ${COMPANY.email}.`,
      "Nie podejmujemy wobec Ciebie decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu, w tym profilowaniu. Jeśli zgodzisz się na cookies marketingowe, Google i Meta mogą dopasowywać do Ciebie reklamy na swoich zasadach.",
    ] },
    { h: "7. Pliki cookies i podobne technologie", body: [
      "Strona korzysta z plików cookies i pamięci przeglądarki. Dzielimy je na trzy grupy:",
      ["Niezbędne: zawsze włączone, bo bez nich strona nie działa poprawnie. Zapamiętują Twój wybór dotyczący cookies (pv_consent, pamięć przeglądarki, 12 miesięcy) oraz źródło wejścia na stronę w ramach jednej wizyty, żeby dołączyć je do zgłoszenia z formularza (pv_src, pamięć sesji, do zamknięcia karty).", "Analityczne: Google Analytics (np. _ga, _ga_*, do 2 lat). Pomagają nam zrozumieć, jak korzystasz ze strony. Włączamy je tylko po Twojej zgodzie.", "Marketingowe: Piksel Meta (np. _fbp, do 3 miesięcy) oraz narzędzia reklamowe Google (np. _gcl_au, _gcl_aw, do 3 miesięcy). Pozwalają mierzyć skuteczność reklam i pokazywać je osobom, które odwiedziły stronę. Włączamy je tylko po Twojej zgodzie."],
      "Mapa Google na stronie Kontakt wczytuje się dopiero po kliknięciu „Pokaż mapę”. Wtedy Twoja przeglądarka łączy się z Google, które może zapisać własne pliki cookies.",
      "Po wysłaniu formularza, za Twoją zgodą, przekazujemy do Google Analytics i Meta samą informację, że zgłoszenie zostało wysłane, bez jego treści, danych kontaktowych i nazwy zabiegu. Narzędzia te widzą też adresy odwiedzanych podstron.",
      "Gdy cofniesz zgodę, wyłączamy te narzędzia i usuwamy ich pliki cookies zapisane przez naszą stronę.",
      "Korzystamy też z Vercel Web Analytics. To zbiorcze statystyki odwiedzin (np. liczba wejść, podstrona, kraj, rodzaj urządzenia, strona, z której ktoś przyszedł, oraz to, czy wejście nastąpiło z reklamy Google). Liczymy też zbiorczo, ile razy otwarto panel „Umów się”, zaczęto wypełniać formularz (bez jego treści) oraz użyto telefonu, Booksy lub formularza, i z jakiego ogólnego źródła (Google, Meta, inne), bez ustalania, kto to zrobił. Nie zapisują plików cookies i nie służą do rozpoznawania konkretnych osób, dlatego działają bez zgody na cookies. Podstawą jest nasz prawnie uzasadniony interes: wiedza, jak działa strona (art. 6 ust. 1 lit. f RODO).",
      "Do czasu wyrażenia zgody Google Analytics i narzędzia marketingowe nie są wczytywane. Informację o Twoim wyborze przekazujemy do Google w trybie zgody (Consent Mode).",
      "Swój wybór możesz zmienić w każdej chwili przez link „Ustawienia cookies” w stopce strony. Cookies możesz też usunąć albo zablokować w ustawieniach przeglądarki.",
    ] },
    { h: "8. Zmiany polityki prywatności", body: [
      "Politykę możemy aktualizować, gdy zmienią się przepisy albo sposób działania strony. Aktualna wersja jest zawsze dostępna na tej stronie.",
    ] },
  ],
};

export const SALON_RULES: LegalDoc = {
  slug: "regulamin",
  title: "Regulamin salonu",
  lead: "Zasady korzystania z usług salonu Privé Beauty & Hair w Gdańsku.",
  updated: "8 grudnia 2026",
  sections: [
    { h: "§1. Postanowienia ogólne", body: [
      `Regulamin określa zasady korzystania z usług kosmetycznych, kosmetologicznych i fryzjerskich świadczonych w salonie ${COMPANY.brand}, ${COMPANY.salon}, prowadzonym przez ${COMPANY.owner} (${COMPANY.names}, ${COMPANY.seat}, NIP ${COMPANY.nip}).`,
      "Usługi są świadczone w salonie. Przed pierwszym zabiegiem prosimy o zapoznanie się z regulaminem.",
    ] },
    { h: "§2. Klienci", body: [
      "Z usług mogą korzystać osoby pełnoletnie. Osoby powyżej 13. roku życia mogą korzystać z usług za pisemną zgodą rodzica lub opiekuna prawnego.",
    ] },
    { h: "§3. Zespół", body: [
      "Zabiegi wykonują osoby z odpowiednim przygotowaniem i szkoleniami. Zespół dba o czystość stanowisk, przestrzega zasad higieny i bezpieczeństwa pracy.",
    ] },
    { h: "§4. Higiena", body: [
      ["Powierzchnie i stanowiska są dezynfekowane codziennie i po każdej klientce lub kliencie.", "Narzędzia wielorazowe są sterylizowane w autoklawie.", "Tam, gdzie to możliwe, używamy materiałów jednorazowych.", "Stosujemy wyłącznie dopuszczone do użytku środki dezynfekcyjne."],
    ] },
    { h: "§5. Zabiegi i wywiad", body: [
      "Przed zabiegiem wypełniasz wywiad dotyczący zdrowia. Prosimy o podanie wszystkich informacji, które mogą mieć znaczenie dla bezpieczeństwa zabiegu, np. o chorobach serca, ciąży, przyjmowanych lekach i alergiach. Po dłuższej przerwie między wizytami prosimy o potwierdzenie aktualności wywiadu.",
      "Na czas zabiegu prosimy o zdjęcie biżuterii z okolicy zabiegowej.",
      "Możemy odmówić wykonania zabiegu, jeśli zagrażałby on Twojemu zdrowiu, jeśli występują przeciwwskazania albo jeśli jesteś pod wpływem alkoholu lub innych środków odurzających.",
    ] },
    { h: "§6. Płatności", body: [
      ["Za usługi można zapłacić gotówką, kartą, BLIK-iem oraz online, także przez Booksy.", "Zmiana cennika nie dotyczy usług i pakietów opłaconych wcześniej.", "Promocje nie łączą się, chyba że ich warunki stanowią inaczej."],
    ] },
    { h: "§7. Odpowiedzialność", body: [
      "Salon jest objęty monitoringiem wizyjnym. Zasady przetwarzania nagrań opisuje polityka prywatności.",
      "Nie odpowiadamy za rzeczy pozostawione w szatni ani za wartościowe przedmioty pozostawione bez opieki. Nie odpowiadamy także za zabrudzenie odzieży preparatami fryzjerskimi, jeśli klientka lub klient nie skorzystał z okrycia ochronnego.",
      "Efekty zabiegów zależą od indywidualnych cech organizmu. Subiektywne niezadowolenie z efektu, przy prawidłowo wykonanym zabiegu, nie stanowi podstawy do reklamacji.",
    ] },
    { h: "§8. Rezerwacje", body: [
      ["Prosimy o przybycie około 5 minut przed umówioną godziną.", "Przy spóźnieniu powyżej 10 minut możemy skrócić zabieg albo odmówić jego wykonania, żeby nie opóźniać kolejnych wizyt.", "Zastrzegamy sobie prawo do odwołania lub przesunięcia wizyty z ważnych powodów, z wyprzedzeniem co najmniej 24 godzin, z wyjątkiem sytuacji nagłych."],
    ] },
    { h: "§9. Odwołanie wizyty i nieobecność", body: [
      "Wizytę można odwołać lub przesunąć bez kosztów najpóźniej 24 godziny przed jej terminem. Przy późniejszym odwołaniu albo nieobecności bez uprzedzenia możemy pobrać bezzwrotną opłatę w wysokości do 25% ceny usługi. O jej pobraniu decydujemy indywidualnie.",
    ] },
    { h: "§10. Reklamacje", body: [
      `Reklamację można zgłosić w ciągu 3 dni od wykonania usługi, osobiście w salonie albo e-mailem na ${COMPANY.email}. Rozpatrujemy ją w ciągu 14 dni. Przy uznanej reklamacji proponujemy poprawkę albo inną formę rekompensaty. Uznanie reklamacji nie oznacza zwrotu pieniędzy za wykonaną usługę.`,
    ] },
    { h: "§11. Vouchery", body: [
      ["Voucher jest ważny do daty na nim wskazanej.", "Voucher zamówiony online przekazujemy w ciągu do 3 dni roboczych od zaksięgowania płatności, z powiadomieniem elektronicznym."],
    ] },
    { h: "§12. Zasady pobytu w salonie", body: [
      "Na terenie salonu obowiązuje zakaz palenia tytoniu i e-papierosów oraz spożywania alkoholu i środków odurzających. Osoby pod ich wpływem nie zostaną obsłużone. Do salonu nie można wchodzić ze zwierzętami.",
    ] },
    { h: "§13. Pakiety zabiegów", body: [
      ["Pakiet jest imienny i nie można go przekazać innej osobie.", "Pakiet należy wykorzystać w ciągu 12 miesięcy od zakupu, a pakiet depilacji laserowej w ciągu 2 lat.", "Niewykorzystane zabiegi z pakietu nie podlegają zwrotowi.", "Dwie nieobecności bez odwołania wizyty traktujemy jako wykorzystanie zabiegów z pakietu.", "Jeśli z przyczyn zdrowotnych nie możesz kontynuować serii, możemy przedłużyć ważność pakietu albo zaproponować inny zabieg."],
    ] },
    { h: "§14. Postanowienia końcowe", body: [
      "Regulamin jest dostępny w salonie i na stronie internetowej. Możemy go zmienić, a zmiany nie dotyczą wizyt umówionych i pakietów kupionych przed ich wprowadzeniem. Spory staramy się rozwiązywać polubownie.",
    ] },
  ],
};

export const SITE_RULES: LegalDoc = {
  slug: "regulamin-strony",
  title: "Regulamin strony",
  lead: "Zasady korzystania ze strony prive-club.pl i formularza konsultacji (świadczenie usług drogą elektroniczną).",
  updated: "8 grudnia 2026",
  sections: [
    { h: "1. Usługodawca", body: [
      `Usługi drogą elektroniczną na stronie prive-club.pl świadczy ${ADMIN}, e-mail ${COMPANY.email}.`,
    ] },
    { h: "2. Jakie usługi świadczymy na stronie", body: [
      ["udostępnianie informacji o salonie, zabiegach, usługach i cenach,", "wyszukiwarka zabiegów i konfigurator zabiegów,", "formularz konsultacji, przez który możesz poprosić o kontakt telefoniczny."],
      "Usługi są bezpłatne. Umowa o korzystanie z informacji na stronie zostaje zawarta z chwilą wejścia na stronę i kończy się z chwilą jej opuszczenia. Umowa o korzystanie z formularza zostaje zawarta z chwilą jego wysłania i kończy się po obsłużeniu zgłoszenia.",
    ] },
    { h: "3. Wymagania techniczne", body: [
      "Do korzystania ze strony potrzebujesz urządzenia z dostępem do internetu i aktualnej przeglądarki z włączoną obsługą JavaScript. Formularz wymaga podania imienia i numeru telefonu.",
    ] },
    { h: "4. Zasady korzystania", body: [
      "Zabronione jest podawanie w formularzu treści bezprawnych, cudzych danych bez zgody tej osoby oraz działania zakłócające pracę strony.",
      "Opisy zabiegów i ceny na stronie mają charakter informacyjny i nie są ofertą w rozumieniu Kodeksu cywilnego. Ostateczny dobór zabiegu, jego przebieg i cenę ustalamy podczas konsultacji w salonie. Treści na stronie nie zastępują konsultacji ze specjalistą.",
    ] },
    { h: "5. Reklamacje", body: [
      `Reklamacje dotyczące działania strony można zgłaszać na ${COMPANY.email}. Odpowiadamy w ciągu 14 dni.`,
    ] },
    { h: "6. Dane osobowe", body: [
      "Zasady przetwarzania danych osobowych i plików cookies opisuje polityka prywatności.",
    ] },
    { h: "7. Postanowienia końcowe", body: [
      "Regulamin może zostać zmieniony z ważnych przyczyn, w szczególności zmiany przepisów lub funkcji strony. W sprawach nieuregulowanych stosuje się przepisy prawa polskiego.",
    ] },
  ],
};

export const LEGAL = [PRIVACY, SALON_RULES, SITE_RULES];

import { NextResponse, type NextRequest } from "next/server";

/* 1. Adresy po starym WordPressie, których nie przenosimy (spam kasynowy wstrzyknięty przy włamaniu, strony testowe, koszyk):
      kod 410 = „usunięte na stałe”, Google szybciej wyrzuca je z indeksu niż przy 404.
   2. Ukrycie przed Google wszystkiego, co nie jest domeną prive-club.pl (podgląd na Vercelu, localhost).
      Po podpięciu domeny strona sama zaczyna być widoczna dla Google, bez zmian w kodzie. */
const GONE = [
  /^\/pl\/casino/,
  /-a-\d{5,7}\/?$/, // fałszywy sklep po włamaniu (tysiące adresów typu „…-a-912345”)
  /^\/(shop|s)\/.+/,
  /^\/(test-y|body-female|body-male|body-section|cart|checkout|my-account|tytul-bloga-5-pl|2256-2)\/?$/,
  /^\/category\//,
  /^\/wp-(admin|content|includes|login\.php|json)/,
  /^\/(xmlrpc\.php|feed\/?|comments\/feed\/?|sitemap_index\.xml|(post|page|product|category|product_cat|bafg_gallery)-sitemap\.xml)$/,
];
const LIVE_HOSTS = new Set(["prive-club.pl"]);

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (GONE.some((r) => r.test(pathname))) {
    return new NextResponse("Ta strona została usunięta.", { status: 410, headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" } });
  }
  // „/adres/” → „/adres” (stare adresy WordPressa kończyły się ukośnikiem; przekierowania z mapy łapią obie wersje wcześniej)
  if (pathname.length > 1 && pathname.endsWith("/")) {
    const url = new URL(req.url);
    url.pathname = pathname.replace(/\/+$/, "");
    return NextResponse.redirect(url.toString(), 308);
  }
  const res = NextResponse.next();
  const host = (req.headers.get("host") || "").split(":")[0];
  if (!LIVE_HOSTS.has(host) || pathname.startsWith("/panel")) res.headers.set("x-robots-tag", "noindex, nofollow");
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|fonts/|media/|brand/).*)"],
};

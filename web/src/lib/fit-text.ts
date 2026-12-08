/* Nagłówki i nazwy na kartach nigdy nie łamią się w środku słowa („KOLORYZACJ / A”).
   Słowa łamiemy tylko na spacjach (CSS: overflow-wrap: normal). Gdy najdłuższe słowo nie mieści się w szerokości
   pola (wąska karta na telefonie), zmniejszamy czcionkę tego elementu krokami, aż słowo się zmieści (najwyżej do 55%).
   Działa na całej stronie: po załadowaniu, po wczytaniu fontów, przy zmianie rozmiaru i gdy dochodzą nowe elementy. */
export const FIT_SEL = [
  "h1", "h2", "h3", ".tp-h", ".lc-card__name", ".otile__t", ".otile__name", ".sq__t", ".vcard__t", ".rp__h", ".tp-hero__t",
  ".tp-dev__t", ".hnd__t", ".slt__t", ".ct-ch__h", ".on-gear b", ".fcm__t", ".lc-guide__k", ".bk__t", ".cf__t", ".ppk__qt",
].join(",");

function fit(el: HTMLElement) {
  if (el.style.fontSize && el.dataset.fit) el.style.fontSize = "";
  delete el.dataset.fit;
  const w = el.clientWidth;
  if (!w || el.scrollWidth <= w + 3) return;
  const base = parseFloat(getComputedStyle(el).fontSize);
  // Kursywa (różowe <em>) wystaje kilka px poza pole tekstu. To nie jest za długie słowo: jeśli nadmiar jest mały
  // i mieści się w rodzicu, zostawiamy pełny rozmiar (inaczej „Salon fryzjerski” spadał do 55%).
  const par = el.parentElement;
  if (par) {
    const ps = getComputedStyle(par);
    const room = par.clientWidth - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight);
    if (el.scrollWidth - w <= base * 0.2 && el.scrollWidth <= room + 1) return;
  }
  const step = Math.max(0.5, base * 0.04);
  let f = base;
  while (f > base * 0.55 && el.scrollWidth > el.clientWidth + 3) {
    f -= step;
    el.style.fontSize = `${f}px`;
  }
  el.dataset.fit = "1";
}

export function initFitText() {
  const run = (root: ParentNode = document) => root.querySelectorAll<HTMLElement>(FIT_SEL).forEach(fit);
  let raf = 0;
  const later = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => run()); };
  run();
  document.fonts?.ready.then(later);
  let t = 0;
  addEventListener("resize", () => { clearTimeout(t); t = window.setTimeout(later, 150); });
  new MutationObserver((ms) => { if (ms.some((m) => m.addedNodes.length)) later(); }).observe(document.body, { childList: true, subtree: true });
}

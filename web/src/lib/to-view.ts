/* Filtry w jednej linii: wybrany przycisk wjeżdża na środek paska (tylko w poziomie, strona się nie przewija). */
export function toView(el: HTMLElement) {
  const box = el.parentElement;
  if (!box || box.scrollWidth <= box.clientWidth) return;
  box.scrollTo({ left: el.offsetLeft - box.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
}

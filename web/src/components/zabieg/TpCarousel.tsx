"use client";
/* Karuzela na podstronie zabiegu: na telefonie przewijany rząd (CSS) + kropki jak na stronie głównej (.cdots).
   Na desktopie to zwykła siatka, kropki są ukryte. */
import { Children, useEffect, useRef, useState, type ReactNode } from "react";

export function TpCarousel({ className, label, children }: { className: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const n = Children.count(children);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    const t = ref.current;
    if (!t) return;
    const on = () => {
      const first = t.children[0] as HTMLElement | undefined;
      const step = (first?.offsetWidth ?? 300) + parseFloat(getComputedStyle(t).columnGap || "14");
      const end = t.scrollLeft >= t.scrollWidth - t.clientWidth - 4;
      setCur(end ? n - 1 : Math.round(t.scrollLeft / step));
    };
    t.addEventListener("scroll", on, { passive: true });
    return () => t.removeEventListener("scroll", on);
  }, [n]);
  const to = (k: number) => {
    const t = ref.current;
    const el = t?.children[k] as HTMLElement | undefined;
    if (t && el) t.scrollTo({ left: el.offsetLeft - t.offsetLeft - parseFloat(getComputedStyle(t).paddingLeft), behavior: "smooth" });
  };
  return (
    <>
      <div className={className} ref={ref}>{children}</div>
      {n > 1 && (
        <div className="cdots tp-dots" role="tablist" aria-label={label}>
          {Array.from({ length: n }, (_, k) => (
            <button key={k} type="button" role="tab" aria-selected={cur === k} aria-label={`${k + 1} z ${n}`} onClick={() => to(k)} />
          ))}
        </div>
      )}
    </>
  );
}

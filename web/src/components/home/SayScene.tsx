import Image from "next/image";
import { PANELS } from "@/data/home";

// Miniatury do skrótów działów (kadry z rolek; next/image zmniejsza je do ~40 px)
const THUMB: Record<string, string> = {
  wlosy: "/media/reels/koloryzacja-loop.jpg",
  twarz: "/media/reels/konsultacja-loop.jpg",
  cialo: "/media/reels/fala-loop.jpg",
  panowie: "/media/loops/strefa-meska.jpg",
};

export function SayScene() {
  return (
    <>
      {/* ═══ WEJŚCIE DO OFERTY — jasne tło (bez wideo: oddech po rolkach), zdanie „zapala się” scrollem, pod nim skróty do działów ═══ */}
      <section className="say say--light" data-say="">
        {/* bez przypinania — strona przewija się normalnie, a napis zapala się powoli przez cały przejazd przez ekran */}
        <div className="say__in">
          <h2 className="display say__text" data-say-text="">Zadbamy o&nbsp;Twoje włosy, twarz i&nbsp;<em>ciało</em>.</h2>
          <nav className="ochips" aria-label="Działy oferty">
            {PANELS.map((p, i) => (
              <a key={p.id} className="ochip" href={`#${p.id}`} data-oidx-link={p.id}>
                {THUMB[p.id] && <span className="ochip__img"><Image src={THUMB[p.id]} alt="" fill sizes="44px" /></span>}
                <span className="ochip__l">{p.cat}</span>
                <span className="ochip__n" aria-hidden="true">{p.n || String(i + 1).padStart(2, "0")}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}

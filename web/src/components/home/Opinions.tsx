import { BrandMark } from "@/components/BrandMark";
import { OPINIONS } from "@/data/home";
import { OpinionCard } from "./items";

export function Opinions() {
  return (
    <>
      {/* ═══ 06 · OPINIE — jak „An employee that never sleeps”: karty same przewijają się w oknie ═══ */}
      <section className="panel panel--rose ops" id="opinie">
        <div className="ops__track" data-ops=""><div className="ops__sticky">
          <h2 className="h1 ops__title"><span className="ops__a">Co mówią o nas</span> <span className="ops__b" data-ops-b="">nasze <em>klientki</em></span></h2>
          <div className="ops__win" data-ops-win="">
            <div className="ops__feed" data-ops-feed="">
      {OPINIONS.map((o, i) => <OpinionCard key={i} o={o} />)}
            </div>
          </div>
          <div className="ops__foot">
            <BrandMark className="pv--ops" enter />
          </div>
        </div></div>
      </section>
    </>
  );
}

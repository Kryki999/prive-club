import { VIDEOS } from "@/data/home";
import { VideoCard } from "./items";

export function Videos() {
  return (
    <>
      {/* ═══ 08 · REALIZACJE WIDEO — duże karty z play, otwierają odtwarzacz (jak MOTH) ═══ */}
      <section className="section vids-sec" id="realizacje">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-head__main"><h2 className="h2">Zobacz, jak <em>pracujemy</em></h2></div>
            <div className="section-head__aside"><a className="btn btn-ghost btn-sm" href="#">Zobacz więcej <span className="btn__ic"><svg><use href="#i-arrow" /></svg></span></a></div>
          </div>
          <div className="vids reveal">
      {VIDEOS.map((v) => <VideoCard key={v.title} {...v} />)}
          </div>
        </div>
      </section>
    </>
  );
}

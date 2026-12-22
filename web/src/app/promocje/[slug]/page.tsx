import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconSprite } from "@/components/IconSprite";
import { SiteRuntime } from "@/components/SiteRuntime";
import { Rich } from "@/components/Rich";
import { Nav } from "@/components/home/Nav";
import { Footer } from "@/components/home/Footer";
import { BookingSheet } from "@/components/booking/BookingSheet";
import { BOOKSY, PHONE } from "@/data/home";
import { PROMOS, promoBySlug } from "@/data/promos";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return PROMOS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = promoBySlug(slug);
  if (!p) return {};
  return pageMeta(`/promocje/${slug}`, { title: `${p.title.replace(/\*/g, "")}: promocja | Privé Beauty & Hair`, description: `${p.card.replace(/\*/g, "").replace(/[.\s]*$/, "")}. Promocja w salonie Privé Beauty & Hair w centrum Gdańska, ul. Rajska 1.` });
}

export default function PromoPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <>
      <IconSprite />
      <Nav base="/" />
      <main className="pr">
        <Suspense fallback={null}>
          <PromoBody params={params} />
        </Suspense>
      </main>
      <Footer base="/" />
      <BookingSheet />
      <SiteRuntime />
    </>
  );
}

async function PromoBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = promoBySlug(slug);
  if (!p) notFound();

  return (
      <div className="container pr__in">
        <Link className="pr__back" href="/"><svg><use href="#i-arrow-l" /></svg>Strona główna</Link>
        <div className="pr__grid">
          <div className="pr__media">
            <Image src={p.image} alt="" fill priority sizes="(max-width: 900px) 100vw, 50vw" />
            <span className="pr__badge">{p.kicker}</span>
          </div>
          <div className="pr__body">
            <span className="kicker">Promocja{p.validUntil ? ` · ważna ${p.validUntil}` : ""}</span>
            <h1 className="h1 pr__t"><Rich text={p.title} /></h1>
            <p className="lead pr__lead">{p.lead}</p>
            <div className="pr__price">
              <b>{p.price}</b>
              {p.oldPrice && <s>{p.oldPrice}</s>}
              {p.priceNote && <span>{p.priceNote}</span>}
            </div>
            <div className="pr__block">
              <h2 className="pr__h">W pakiecie</h2>
              <ul className="pr__list">{p.includes.map((t) => <li key={t}><svg><use href="#i-check" /></svg>{t}</li>)}</ul>
            </div>
            <div className="pr__block">
              <h2 className="pr__h">Z czym pracujemy</h2>
              <div className="pr__tags">{p.forWho.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
            </div>
            <div className="pr__ctas">
              <a className="btn btn-primary" href={BOOKSY}>Zarezerwuj w Booksy <span className="btn__ic"><svg><use href="#i-arrow-ur" /></svg></span></a>
              <a className="btn btn-ghost" href="#kontakt" data-book="form" data-book-src="Strona promocji" data-book-what={`Promocja: ${p.title.replace(/\*/g, "")}`}>Zapytaj o promocję <span className="btn__ic"><svg><use href="#i-chat" /></svg></span></a>
              <a className="btn btn-ghost" href={PHONE.href}>Zadzwoń <span className="btn__ic"><svg><use href="#i-phone" /></svg></span></a>
            </div>
            <p className="pr__fine">Szczegóły i warunki promocji potwierdzisz przy rezerwacji lub telefonicznie.</p>
          </div>
        </div>
      </div>
  );
}

import type { ImageKey } from "../../data/images";
import { Picture } from "../Picture";
import { SplitText } from "../SplitText";

const DETAILS: { key: ImageKey; no: string; title: string; body: string; spec: string; wide?: boolean }[] = [
  {
    key: "rosette_macro",
    no: "01",
    title: "Leather",
    body: "Full-grain lambskin at 1.1 mm: soft enough to drape off the shoulder, dense enough to hold a deep emboss.",
    spec: "Lambskin · 1.1 mm · aniline finish",
    wide: true,
  },
  {
    key: "jacket_chest",
    no: "02",
    title: "Embossed rosettes",
    body: "The full coat is heat-pressed into the hide, tonal and unpainted. Flat light hides it; raking light pulls it out.",
    spec: "Heat emboss · no print · no dye",
  },
  {
    key: "product_cuff",
    no: "03",
    title: "Zip & cuff",
    body: "A heavy two-way matte zip and dense rib at collar, cuff and hem, built to take years of push-ups.",
    spec: "Two-way zip · 70/30 wool rib",
  },
  {
    key: "product_lining",
    no: "04",
    title: "Lining",
    body: "Diamond-quilted black satin with light wadding — warmth without bulk, and a numbered label inside.",
    spec: "Quilted satin · numbered label",
  },
  {
    key: "full_length",
    no: "05",
    title: "Fit & silhouette",
    body: "Boxy through the body with a dropped shoulder and a cropped, banded hem that sits at the hip.",
    spec: "Oversized · drop shoulder · hip length",
  },
];

export function Details() {
  return (
    <section id="details" className="details" aria-labelledby="details-title">
      <header className="details__head">
        <p className="mono mono--amber" data-reveal>
          Product details
        </p>
        <SplitText as="h2" id="details-title" className="details__title display" text={"Look\ncloser."} />
        <p className="lede" data-reveal>
          Five things you only notice up close.
        </p>
      </header>
      <ol className="details__grid">
        {DETAILS.map((d) => (
          <li key={d.no} className={`detail ${d.wide ? "detail--wide" : ""}`}>
            <div className="detail__media" data-clip="center">
              <Picture name={d.key} sizes={d.wide ? "(max-width: 900px) 100vw, 66vw" : "(max-width: 900px) 100vw, 33vw"} />
              <span className="detail__flare" aria-hidden="true" />
            </div>
            <div className="detail__text" data-reveal>
              <p className="mono mono--amber">{d.no}</p>
              <h3 className="display">{d.title}</h3>
              <p>{d.body}</p>
              <p className="mono detail__spec">{d.spec}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

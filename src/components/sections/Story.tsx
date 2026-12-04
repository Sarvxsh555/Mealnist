import { Picture } from "../Picture";
import { SplitText } from "../SplitText";

export function Story() {
  return (
    <section id="story" className="story" aria-labelledby="story-title">
      <div className="story__head">
        <p className="mono mono--amber" data-reveal>
          The story
        </p>
        <SplitText as="h2" id="story-title" className="story__title display" text={"Hidden in\nplain sight."} />
      </div>

      <div className="story__grid">
        <figure className="story__media" data-clip="up">
          <div className="story__parallax" data-parallax="14">
            <Picture name="story_shadow" sizes="(max-width: 900px) 100vw, 60vw" />
          </div>
        </figure>

        <div className="story__copy">
          <p className="story__big" data-reveal>
            MELANIST is named for the animal that taught us the idea: a leopard whose coat went dark but never lost its
            pattern.
          </p>
          <p className="lede" data-reveal>
            In daylight, a black leopard reads as one solid shape. Put it under a hard, low light and the rosettes come
            back — every one of them, black on black. Nothing is added; it was always there.
          </p>
          <p className="lede" data-reveal>
            That is the whole brief for Drop 01. A single jacket, cut from lambskin dark enough to look plain across a
            room, heat-embossed with a full leopard coat that only answers to a spotlight. You don't wear it loud. You
            wear it close.
          </p>
          <dl className="story__facts" data-reveal>
            <div>
              <dt className="mono">Pieces</dt>
              <dd className="display">300</dd>
            </div>
            <div>
              <dt className="mono">Colourways</dt>
              <dd className="display">1</dd>
            </div>
            <div>
              <dt className="mono">Restocks</dt>
              <dd className="display">0</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track display">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              Born black <i>●</i> The spots never left <i>●</i> Look closer <i>●</i> Drop 01 <i>●</i>{" "}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

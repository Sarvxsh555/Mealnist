import { useLayoutEffect, useRef } from "react";
import type { ImageKey } from "../../data/images";
import { gsap } from "../../lib/scroll";
import { Picture } from "../Picture";
import { SplitText } from "../SplitText";

const LOOKS: { key: ImageKey; no: string; title: string; note: string }[] = [
  { key: "portrait", no: "01", title: "Worn black.", note: "Unzipped over a black tee" },
  { key: "full_length", no: "02", title: "Boxy, drop shoulder.", note: "Straight black trouser, leather boot" },
  { key: "look_back", no: "03", title: "Catch the top light.", note: "Rosettes surface across the yoke" },
  { key: "model_walk", no: "04", title: "Walk it out.", note: "With company" },
];

/**
 * Desktop: the campaign pins and scrolls sideways like a contact sheet.
 * Mobile / reduced motion: a plain vertical editorial stack.
 */
export function Look01({ reduced }: { reduced: boolean }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr || reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", () => {
      const distance = () => tr.scrollWidth - window.innerWidth;
      const tween = gsap.to(tr, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      // each frame's image counter-drifts inside its mask: parallax within the pan
      gsap.utils.toArray<HTMLElement>(".look__card .pic", el).forEach((pic) => {
        gsap.fromTo(
          pic,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: pic.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          }
        );
      });
    });
    return () => mm.revert();
  }, [reduced]);

  return (
    <section id="look" className="look" ref={root} aria-labelledby="look-title">
      <div className="look__track" ref={track}>
        <div className="look__intro">
          <p className="mono mono--amber">Look 01 · Campaign</p>
          <SplitText as="h2" id="look-title" className="look__title display" text={"Worn\nblack."} />
          <p className="lede">
            Shot on a single crimson set with one hard key light — the only way the rosettes would show up on camera.
          </p>
          <p className="mono look__hint" aria-hidden="true">
            Scroll →
          </p>
        </div>
        {LOOKS.map((l) => (
          <figure className="look__card" key={l.key}>
            <div className="look__frame" data-clip="up">
              <Picture name={l.key} sizes="(max-width: 900px) 92vw, 34vw" />
            </div>
            <figcaption>
              <span className="mono mono--amber">Look {l.no}</span>
              <span className="look__card-title display">{l.title}</span>
              <span className="mono">{l.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

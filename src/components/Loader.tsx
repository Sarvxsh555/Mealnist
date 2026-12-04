import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "../lib/scroll";
import { preloadAll } from "../lib/preload";
import type { ImageKey } from "../data/images";

interface Props {
  critical: ImageKey[];
  reduced: boolean;
  onDone: () => void;
}

const WORD = "MELANIST";
const MAX_WAIT_MS = 9000; // never hold a visitor hostage on a slow network

/**
 * Brand loader. The percentage is driven by real asset loading (critical hero
 * frames + webfonts); the display only eases toward the true value.
 */
export function Loader({ critical, reduced, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const shown = useRef({ v: 0 });
  const target = useRef(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  // real progress: images (85%) + fonts (15%)
  useEffect(() => {
    let img = 0;
    let fonts = 0;
    const update = () => {
      target.current = img * 0.85 + fonts * 0.15;
    };
    const imgP = preloadAll(critical, (p) => {
      img = p;
      update();
    });
    const fontP = (document.fonts?.ready ?? Promise.resolve()).then(() => {
      fonts = 1;
      update();
    });
    const timeout = new Promise((r) => window.setTimeout(r, MAX_WAIT_MS));
    let cancelled = false;
    Promise.race([Promise.all([imgP, fontP]), timeout]).then(() => {
      if (cancelled) return;
      target.current = 1;
    });
    return () => {
      cancelled = true;
    };
  }, [critical]);

  // brand reveal + counter that chases the real value + exit
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const intro = gsap.timeline();
      if (!reduced) {
        intro
          .from(".loader__char", { yPercent: 110, duration: 1.0, ease: "expo.out", stagger: 0.055 })
          .from(".loader__meta", { opacity: 0, y: 8, duration: 0.6, ease: "power2.out" }, "-=0.55");
      }
      const minShow = reduced ? 0.2 : 1.5;
      let exiting = false;
      const started = performance.now();
      let last = started;

      const tick = () => {
        const s = shown.current;
        const now = performance.now();
        const dt = Math.min(0.5, (now - last) / 1000);
        last = now;
        // time-based easing: converges at the same speed on 30, 60 or 120 Hz (or a throttled tab)
        s.v += (target.current - s.v) * (reduced ? 1 : 1 - Math.exp(-dt * 7));
        if (target.current - s.v < 0.002) s.v = target.current;
        setPct(Math.round(s.v * 100));
        gsap.set(".loader__bar-fill", { scaleX: s.v });
        const elapsed = (performance.now() - started) / 1000;
        if (!exiting && s.v >= 1 && elapsed >= minShow) {
          exiting = true;
          gsap.ticker.remove(tick);
          const out = gsap.timeline({ onComplete: () => doneRef.current() });
          if (reduced) {
            out.to(el, { opacity: 0, duration: 0.2 });
          } else {
            out
              .to(".loader__meta, .loader__bar", { opacity: 0, duration: 0.35, ease: "power2.in" })
              .to(".loader__char", { yPercent: -110, duration: 0.7, ease: "expo.in", stagger: 0.03 }, "<0.05")
              .to(".loader__panel--top", { yPercent: -100, duration: 1.0, ease: "expo.inOut" }, "-=0.25")
              .to(".loader__panel--bottom", { yPercent: 100, duration: 1.0, ease: "expo.inOut" }, "<");
          }
        }
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <div className="loader" ref={root} role="status" aria-live="polite" aria-label={`Loading MELANIST Drop 01, ${pct} percent`}>
      <div className="loader__panel loader__panel--top" />
      <div className="loader__panel loader__panel--bottom" />
      <div className="loader__inner">
        <p className="loader__word display" aria-hidden="true">
          {[...WORD].map((c, i) => (
            <span className="loader__mask" key={i}>
              <span className="loader__char">{c}</span>
            </span>
          ))}
        </p>
        <div className="loader__meta mono">
          <span>Drop 01</span>
          <span className="loader__dot" aria-hidden="true" />
          <span>The Rosette Bomber</span>
          <span className="loader__pct" aria-hidden="true">
            {String(pct).padStart(3, "0")}
          </span>
        </div>
        <div className="loader__bar" aria-hidden="true">
          <div className="loader__bar-fill" />
        </div>
      </div>
    </div>
  );
}

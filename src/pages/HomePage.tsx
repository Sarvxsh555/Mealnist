import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Loader } from "../components/Loader";
import { Film } from "../components/film/Film";
import { ProductSection } from "../components/shop/ProductSection";
import { Story } from "../components/sections/Story";
import { OneInTen } from "../components/sections/OneInTen";
import { Look01 } from "../components/sections/Look01";
import { Details } from "../components/sections/Details";
import { Drop02 } from "../components/sections/Drop02";
import { hasImage, type ImageKey } from "../data/images";
import { resolveFrame } from "../data/film";
import { useIsMobile, useReducedMotion } from "../lib/hooks";
import { initReveals } from "../lib/reveals";
import { lockScroll, scrollToTarget, ScrollTrigger } from "../lib/scroll";

let seenLoader = false; // only on first visit of the session (SPA navigation skips it)

export function HomePage() {
  const reduced = useReducedMotion();
  const mobile = useIsMobile();
  const [ready, setReady] = useState(seenLoader);
  const root = useRef<HTMLDivElement>(null);
  const loc = useLocation();

  const critical = useMemo<ImageKey[]>(
    () => (reduced ? [resolveFrame("final")] : [mobile && hasImage("hero_stare_m") ? "hero_stare_m" : "hero_stare", resolveFrame("roar")]),
    [reduced, mobile]
  );

  // the loader holds the page still
  useEffect(() => {
    if (ready) return;
    return lockScroll();
  }, [ready]);

  const onLoaded = useCallback(() => {
    seenLoader = true;
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !root.current) return;
    const cleanup = initReveals(root.current, reduced);
    // deep link (e.g. /#bomber from another page)
    if (loc.hash) window.setTimeout(() => scrollToTarget(loc.hash, { immediate: true }), 60);
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      window.clearTimeout(t);
      cleanup();
    };
  }, [ready, reduced, loc.hash]);

  return (
    <>
      {!ready && <Loader critical={critical} reduced={reduced} onDone={onLoaded} />}
      <main id="main" ref={root} tabIndex={-1}>
        <Film ready={ready} reduced={reduced} />
        <ProductSection />
        <Story />
        <OneInTen />
        <Look01 reduced={reduced} />
        <Details />
        <Drop02 />
      </main>
    </>
  );
}

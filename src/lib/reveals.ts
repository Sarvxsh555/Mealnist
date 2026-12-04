import { gsap, ScrollTrigger } from "./scroll";

/**
 * One place for scroll-driven motion, so sections stay declarative:
 *   [data-reveal]        fade/rise in
 *   .split (in a section) chars rise out of their masks
 *   [data-clip]          image unmasks (clip-path) as it enters
 *   [data-parallax="n"]  drifts n% against the scroll
 * Returns a cleanup that kills every trigger it created.
 */
export function initReveals(root: HTMLElement, reduced: boolean) {
  const ctx = gsap.context(() => {
    if (reduced) return;

    gsap.utils.toArray<HTMLElement>("[data-reveal]", root).forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>("section .split:not(.film .split):not(.final .split)", root).forEach((el) => {
      const chars = el.querySelectorAll(".split__char");
      gsap.fromTo(
        chars,
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: Math.min(0.035, 0.6 / chars.length),
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-clip]", root).forEach((el) => {
      const dir = el.dataset.clip;
      const from =
        dir === "left" ? "inset(0 100% 0 0)" : dir === "right" ? "inset(0 0 0 100%)" : dir === "center" ? "inset(18% 18% 18% 18%)" : "inset(100% 0 0 0)";
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%", once: true } });
      tl.fromTo(el, { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" });
      const inner = el.querySelector(".pic");
      if (inner) tl.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0.1);
    });

    gsap.utils.toArray<HTMLElement>("[data-parallax]", root).forEach((el) => {
      const amt = parseFloat(el.dataset.parallax || "10");
      gsap.fromTo(
        el,
        { yPercent: -amt / 2 },
        {
          yPercent: amt / 2,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    });
  }, root);

  // Late-loading images, fonts and viewport changes all shift layout: whenever the
  // page height changes, recompute trigger positions (debounced).
  let timer = 0;
  let lastH = root.scrollHeight;
  const refresh = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => ScrollTrigger.refresh(), 180);
  };
  const ro = new ResizeObserver(() => {
    const h = root.scrollHeight;
    if (Math.abs(h - lastH) > 2) {
      lastH = h;
      refresh();
    }
  });
  ro.observe(root);
  document.fonts?.ready.then(refresh).catch(() => undefined);
  window.addEventListener("load", refresh);
  return () => {
    window.clearTimeout(timer);
    ro.disconnect();
    window.removeEventListener("load", refresh);
    ctx.revert();
  };
}

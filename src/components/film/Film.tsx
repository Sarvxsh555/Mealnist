import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { FILM, FILM_DURATION, FILM_FRAMES, resolveFrame, type CameraMove, type Scene, type Shot } from "../../data/film";
import { hasImage, type ImageKey } from "../../data/images";
import { BOMBER, formatPrice } from "../../data/product";
import { audio } from "../../lib/audio";
import { DustField } from "../../lib/particles";
import { preloadAll } from "../../lib/preload";
import { gsap, scrollToTarget } from "../../lib/scroll";
import { useFinePointer, useIsMobile } from "../../lib/hooks";
import { Picture } from "../Picture";
import { SplitText } from "../SplitText";
import { WakeButton } from "./WakeButton";

type Phase = "idle" | "playing" | "final";

interface FlatShot extends Shot {
  scene: Scene;
  sceneIndex: number;
  index: number;
  start: number; // seconds from film start
}

const INTRO_OUT = 0.7; // seconds the opening copy takes to clear

const SHOTS: FlatShot[] = (() => {
  let t = 0;
  let i = 0;
  return FILM.flatMap((scene, sceneIndex) =>
    scene.shots.map((shot) => {
      const s = { ...shot, scene, sceneIndex, index: i++, start: t };
      t += shot.duration;
      return s;
    })
  );
})();

function fmtDuration(sec: number) {
  const s = Math.round(sec + INTRO_OUT);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Start/end transforms for each art-directed camera move. */
function cameraMove(move: CameraMove): { from: gsap.TweenVars; to: gsap.TweenVars; ease: string } {
  switch (move) {
    case "slam":
      return { from: { scale: 1.02, xPercent: 0, yPercent: 0 }, to: { scale: 1.26, yPercent: 2 }, ease: "expo.out" };
    case "push":
      return { from: { scale: 1.06, xPercent: 0, yPercent: 0 }, to: { scale: 1.18, yPercent: 0 }, ease: "power1.inOut" };
    case "track-right":
      return { from: { scale: 1.1, xPercent: -3.5, yPercent: 0, transformOrigin: "50% 24%" }, to: { scale: 1.12, xPercent: 3.5 }, ease: "none" };
    case "track-left":
      return { from: { scale: 1.1, xPercent: 3.5, yPercent: 0, transformOrigin: "50% 24%" }, to: { scale: 1.12, xPercent: -3.5 }, ease: "none" };
    case "rise":
      return { from: { scale: 1.14, xPercent: 0, yPercent: 4, transformOrigin: "50% 22%" }, to: { scale: 1.04, yPercent: 0 }, ease: "expo.out" };
    case "tilt-down":
      return { from: { scale: 1.2, xPercent: 0, yPercent: 7 }, to: { scale: 1.16, yPercent: -6 }, ease: "power2.inOut" };
    case "drift":
    default:
      return { from: { scale: 1.08, xPercent: -1.5, yPercent: 0 }, to: { scale: 1.12, xPercent: 1.5 }, ease: "sine.inOut" };
  }
}

interface Props {
  ready: boolean; // loader has finished
  reduced: boolean;
}

export function Film({ ready, reduced }: Props) {
  const root = useRef<HTMLElement>(null);
  const camera = useRef<HTMLDivElement>(null);
  const parallax = useRef<HTMLDivElement>(null);
  const dustCanvas = useRef<HTMLCanvasElement>(null);
  const dust = useRef<DustField | null>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const idleTweens = useRef<gsap.core.Tween[]>([]);
  const timecode = useRef<HTMLSpanElement>(null);
  const wakeBtn = useRef<HTMLButtonElement>(null);
  const finalRef = useRef<HTMLDivElement>(null);

  const [phase, setPhase] = useState<Phase>(reduced ? "final" : "idle");
  const [scene, setScene] = useState<Scene | null>(null);
  const [filmProgress, setFilmProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const [paused, setPaused] = useState(false);
  const fine = useFinePointer();
  const mobile = useIsMobile();

  const idleKey: ImageKey = mobile && hasImage("hero_stare_m") ? "hero_stare_m" : "hero_stare";
  const duration = useMemo(() => fmtDuration(FILM_DURATION), []);

  // Reduced motion can change at runtime: honour it.
  useEffect(() => {
    if (reduced) {
      tl.current?.progress(1, true).pause();
      setPhase("final");
    }
  }, [reduced]);

  // Buffer the film's frames once the hero is up. Real progress drives the ring.
  useEffect(() => {
    if (!ready || reduced) return;
    let alive = true;
    preloadAll(FILM_FRAMES, (p) => alive && setFilmProgress(p));
    return () => {
      alive = false;
    };
  }, [ready, reduced]);

  // Dust field
  useEffect(() => {
    if (reduced || !dustCanvas.current) return;
    const d = new DustField(dustCanvas.current, mobile ? 34 : 70);
    dust.current = d;
    d.start();
    return () => {
      d.destroy();
      dust.current = null;
    };
  }, [reduced, mobile]);

  // Hero intro + idle "alive" motion (breathing, slow push, light flicker)
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const ctx = gsap.context(() => {
      gsap.set(".film__frame--shot", { autoAlpha: 0 });
      gsap.set(".film__letterbox", { scaleY: 0 });
      gsap.set(".film__hud, .film__progress, .film__skip, .film__caption .split__char", { autoAlpha: 0 });
      if (!ready) {
        gsap.set(".film__intro .split__char", { yPercent: 115 });
        gsap.set(".film__intro-fade, .wake", { autoAlpha: 0, y: 14 });
        gsap.set(".film__frame--idle .film__move", { scale: 1.14 });
        return;
      }
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .to(".film__frame--idle .film__move", { scale: 1.04, duration: 2.6, ease: "power3.out" }, 0)
        .to(".film__intro .split__char", { yPercent: 0, duration: 1.2, stagger: 0.035 }, 0.15)
        .to(".film__intro-fade, .wake", { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12 }, 0.6);

      // breathing: the chest rises a few pixels, the camera creeps in
      idleTweens.current = [
        gsap.to(".film__frame--idle .film__breath", {
          scaleY: 1.012,
          scaleX: 1.006,
          transformOrigin: "50% 80%",
          duration: 2.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        }),
        gsap.to(".film__frame--idle .film__move", { scale: 1.1, duration: 40, ease: "none", delay: 2.6 }),
        gsap.to(".film__keylight", { opacity: 0.75, duration: 3.4, ease: "sine.inOut", yoyo: true, repeat: -1 }),
      ];
    }, el);
    return () => ctx.revert();
  }, [ready, reduced]);

  // Mouse parallax (desktop, idle only)
  useEffect(() => {
    const el = root.current;
    const layer = parallax.current;
    if (!el || !layer || !fine || reduced || phase !== "idle") return;
    const xTo = gsap.quickTo(layer, "x", { duration: 1.2, ease: "power3.out" });
    const yTo = gsap.quickTo(layer, "y", { duration: 1.2, ease: "power3.out" });
    const cxTo = gsap.quickTo(".film__intro", "x", { duration: 1.4, ease: "power3.out" });
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      xTo(nx * -18);
      yTo(ny * -12);
      cxTo(nx * 10);
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      gsap.to(layer, { x: 0, y: 0, duration: 1.2, ease: "power3.out" });
    };
  }, [fine, reduced, phase]);

  const shake = useCallback((intensity: number) => {
    if (!camera.current || intensity <= 0) return;
    const amp = (mobile ? 9 : 16) * intensity;
    const steps = 14;
    const kf = Array.from({ length: steps }, (_, i) => {
      const decay = 1 - i / steps;
      return {
        x: (Math.random() - 0.5) * 2 * amp * decay,
        y: (Math.random() - 0.5) * 2 * amp * decay,
        rotation: (Math.random() - 0.5) * 0.6 * intensity * decay,
        duration: 0.05,
      };
    });
    gsap.to(camera.current, { keyframes: [...kf, { x: 0, y: 0, rotation: 0, duration: 0.25 }], ease: "none" });
  }, [mobile]);

  const playVideo = (index: number) => {
    const v = root.current?.querySelector<HTMLVideoElement>(`[data-video="${index}"]`);
    if (!v) return;
    try {
      v.currentTime = 0;
      void v.play().catch(() => v.classList.add("is-failed"));
    } catch {
      v.classList.add("is-failed");
    }
  };

  /** Build the film timeline from FILM data. */
  const build = useCallback(() => {
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const frames = q(".film__frame--shot");
    const moves = q(".film__frame--shot > .film__move");
    const flash = q(".film__flash")[0];
    const wipe = q(".film__wipe")[0];
    const light = q(".film__lightsweep")[0];
    const t = gsap.timeline({ paused: true, defaults: { ease: "none" } });

    // Act 0 — clear the opening copy, bring in the letterbox and HUD
    t.to(q(".film__intro .split__char"), { yPercent: -115, duration: 0.5, stagger: 0.012, ease: "power3.in" }, 0)
      .to(q(".film__intro-fade"), { autoAlpha: 0, y: -12, duration: 0.4, ease: "power2.in" }, 0)
      .to(q(".wake"), { autoAlpha: 0, scale: 0.7, duration: 0.45, ease: "back.in(2)" }, 0)
      .fromTo(q(".film__letterbox"), { scaleY: 0 }, { scaleY: 1, duration: 0.9, ease: "expo.inOut" }, 0.1)
      .fromTo(q(".film__hud, .film__progress, .film__skip"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0.4)
      .to(q(".film__frame--idle .film__move"), { scale: "+=0.05", duration: INTRO_OUT, ease: "power2.in" }, 0)
      .fromTo(q(".film__progress-fill"), { scaleX: 0 }, { scaleX: 1, duration: FILM_DURATION }, INTRO_OUT);

    let prev: Element = q(".film__frame--idle")[0];
    let z = 2;

    FILM.forEach((sc) => {
      const shots = SHOTS.filter((s) => s.scene === sc);
      const s0 = INTRO_OUT + shots[0].start;
      const sEnd = s0 + shots.reduce((a, b) => a + b.duration, 0);
      t.call(() => setScene(sc), [], s0);
      if (sc.cue) {
        const cue = sc.cue;
        t.call(() => void audio.play(cue, cue === "roar" ? 1 : 0.85), [], s0 + (sc.cueOffset ?? 0));
      }
      const capChars = q(`.film__caption[data-scene="${sc.id}"] .split__char`);
      if (capChars.length) {
        t.fromTo(capChars, { autoAlpha: 1, yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.03, ease: "expo.out" }, s0 + 0.35);
        t.to(capChars, { yPercent: -115, duration: 0.45, stagger: 0.015, ease: "power3.in" }, sEnd - 0.55);
      }

      shots.forEach((shot) => {
        const at = INTRO_OUT + shot.start;
        const frame = frames[shot.index];
        const mv = moves[shot.index];
        const cam = cameraMove(shot.move);
        const lead = shot.transition === "fade" || shot.transition === "iris" || shot.transition === "wipe" ? 0.45 : 0;
        t.set(frame, { zIndex: z++, clipPath: "none" }, at - lead - 0.01);

        switch (shot.transition) {
          case "cut":
            t.set(frame, { autoAlpha: 1 }, at);
            break;
          case "flash":
            t.fromTo(flash, { opacity: 0 }, { opacity: 0.92, duration: 0.09, ease: "power2.in" }, at - 0.09)
              .set(frame, { autoAlpha: 1 }, at)
              .to(flash, { opacity: 0, duration: 0.8, ease: "power2.out" }, at)
              .call(() => audio.impact(shot.shake ?? 0.6), [], at);
            break;
          case "fade":
            t.fromTo(frame, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9, ease: "power2.inOut" }, at - lead).call(
              () => audio.whoosh(1.0, 0.12),
              [],
              at - lead
            );
            break;
          case "wipe":
            t.set(wipe, { transformOrigin: "0% 50%" }, at - lead)
              .fromTo(wipe, { scaleX: 0 }, { scaleX: 1, duration: lead, ease: "expo.in" }, at - lead)
              .set(frame, { autoAlpha: 1 }, at)
              .set(wipe, { transformOrigin: "100% 50%" }, at)
              .to(wipe, { scaleX: 0, duration: 0.6, ease: "expo.out" }, at)
              .call(() => audio.whoosh(0.8, 0.22), [], at - lead);
            break;
          case "iris":
            t.fromTo(
              frame,
              { autoAlpha: 1, clipPath: "circle(0% at 50% 46%)" },
              { clipPath: "circle(80% at 50% 46%)", duration: 1.15, ease: "expo.inOut" },
              at - lead
            )
              .set(frame, { clipPath: "none" }, at - lead + 1.16)
              .call(() => audio.whoosh(1.1, 0.16), [], at - lead);
            break;
        }
        const prevFrame = prev;
        t.set(prevFrame, { autoAlpha: 0 }, at + (shot.transition === "iris" ? 0.75 : 0.5));
        prev = frame;

        t.fromTo(mv, cam.from, { ...cam.to, duration: shot.duration + lead + 0.6, ease: cam.ease }, at - lead);
        if (shot.video) t.call(() => playVideo(shot.index), [], at - lead);
        if (shot.shake) t.call(() => shake(shot.shake!), [], at + 0.05);
        if (shot.particles === "burst") t.call(() => dust.current?.burst(0.5, 0.42, mobile ? 40 : 80), [], at + 0.05);
        if (shot.particles === "drift") t.call(() => dust.current?.setIntensity(1), [], at);
        if (shot.lightSweep) {
          t.fromTo(
            light,
            { xPercent: -130, autoAlpha: 0 },
            { xPercent: 130, autoAlpha: 1, duration: shot.duration + 0.4, ease: "power1.inOut" },
            at - lead
          ).to(light, { autoAlpha: 0, duration: 0.4 }, at + shot.duration - 0.2);
        }
      });
    });

    const end = INTRO_OUT + FILM_DURATION;
    t.to(q(".film__letterbox"), { scaleY: 0, duration: 1.1, ease: "expo.inOut" }, end - 1.3)
      .to(q(".film__hud, .film__progress, .film__skip"), { autoAlpha: 0, duration: 0.5 }, end - 0.8)
      .call(() => setPhase("final"), [], end - 1.1)
      .call(() => audio.stopAmbience(), [], end + 3);
    return t;
  }, [mobile, shake]);

  // timecode readout while playing
  useEffect(() => {
    if (phase !== "playing") return;
    const tick = () => {
      const time = Math.max(0, (tl.current?.time() ?? 0) - INTRO_OUT);
      const s = Math.floor(time);
      const f = Math.floor((time - s) * 24);
      if (timecode.current) timecode.current.textContent = `00:${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [phase]);

  // pause the film if the visitor scrolls away mid-sequence; resume on return
  useEffect(() => {
    const el = root.current;
    if (!el || phase !== "playing") return;
    const io = new IntersectionObserver(
      ([e]) => {
        const t = tl.current;
        if (!t) return;
        if (e.intersectionRatio < 0.35 && !t.paused()) {
          t.pause();
          setPaused(true);
        } else if (e.intersectionRatio >= 0.35 && t.paused() && t.progress() < 1) {
          t.resume();
          setPaused(false);
        }
      },
      { threshold: [0, 0.35, 0.6] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [phase]);

  // final reveal choreography
  useLayoutEffect(() => {
    const el = finalRef.current;
    if (!el || phase !== "final") return;
    const ctx = gsap.context(() => {
      gsap.set(".final__inner", { autoAlpha: 1, y: 0 });
      if (reduced) return;
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .fromTo(".final__headline .split__char", { yPercent: 115 }, { yPercent: 0, duration: 1.2, stagger: 0.03 })
        .fromTo(".final__fade", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.5);
      // keep the last frame alive
      idleTweens.current.push(
        gsap.to(".film__frame--final .film__breath", {
          scaleY: 1.01,
          transformOrigin: "50% 85%",
          duration: 2.8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        })
      );
    }, el.closest(".film") ?? el);
    return () => ctx.revert();
  }, [phase, reduced]);

  const wake = useCallback(async () => {
    if (reduced) return;
    audio.unlock(); // inside the click: satisfies autoplay policy
    if (filmProgress < 1) {
      setBusy(true);
      await Promise.race([preloadAll(FILM_FRAMES), new Promise((r) => setTimeout(r, 4000))]);
      setBusy(false);
    }
    idleTweens.current.forEach((tw) => tw.kill());
    idleTweens.current = [];
    if (!tl.current) tl.current = build();
    audio.startAmbience();
    setPhase("playing");
    setPaused(false);
    dust.current?.setIntensity(0.6);
    tl.current.play(0);
  }, [build, filmProgress, reduced]);

  const replay = useCallback(() => {
    if (!tl.current) {
      void wake();
      return;
    }
    audio.unlock();
    audio.startAmbience();
    const el = root.current!;
    gsap.to(el.querySelectorAll(".final__inner"), {
      autoAlpha: 0,
      y: -12,
      duration: 0.4,
      ease: "power2.in",
      onComplete: () => {
        idleTweens.current.forEach((tw) => tw.kill());
        idleTweens.current = [];
        setScene(null);
        setPhase("playing");
        // seek past the opening copy (suppressing callbacks) so the replay starts on the leopard
        tl.current!.seek(INTRO_OUT - 0.2, true).play();
      },
    });
  }, [wake]);

  const skip = useCallback(() => {
    const t = tl.current;
    if (!t) return;
    t.progress(1, true).pause();
    gsap.set(root.current!.querySelectorAll(".film__letterbox"), { scaleY: 0 });
    gsap.set(root.current!.querySelectorAll(".film__hud, .film__progress, .film__skip"), { autoAlpha: 0 });
    audio.stopAmbience();
    setPhase("final");
  }, []);

  // Esc skips the film
  useEffect(() => {
    if (phase !== "playing") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") skip();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, skip]);

  useEffect(() => () => void tl.current?.kill(), []);

  const shop = () => scrollToTarget("#bomber", { offset: -10 });

  return (
    <section
      id="film"
      ref={root}
      className={`film is-${phase} ${reduced ? "is-reduced" : ""}`}
      aria-label="Born Black — the Drop 01 film"
    >
      <div className="film__stage">
        <div className="film__camera" ref={camera}>
          <div className="film__parallax" ref={parallax}>
            {/* idle frame: the leopard, waiting */}
            <div className={`film__frame film__frame--idle ${reduced ? "is-hidden" : ""}`} aria-hidden={phase !== "idle"}>
              <div className="film__move">
                <div className="film__breath">
                  <Picture name={idleKey} priority alt={phase === "idle" ? undefined : ""} sizes="100vw" />
                </div>
              </div>
            </div>

            {SHOTS.map((s) => (
              <div
                key={s.index}
                className={`film__frame film__frame--shot ${s.scene.id === "reveal" ? "film__frame--final" : ""} ${
                  reduced && s.scene.id === "reveal" ? "is-static" : ""
                }`}
                aria-hidden="true"
              >
                <div className="film__move">
                  <div className="film__breath">
                    <Picture name={resolveFrame(s.image)} alt="" sizes="100vw" priority={reduced && s.scene.id === "reveal"} />
                    {s.video && (
                      <video
                        className="film__video"
                        data-video={s.index}
                        muted
                        playsInline
                        preload="auto"
                        onError={(e) => e.currentTarget.classList.add("is-failed")}
                      >
                        {s.video.webm && <source src={s.video.webm} type="video/webm" />}
                        <source src={s.video.mp4} type="video/mp4" />
                      </video>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="film__keylight" aria-hidden="true" />
          <div className="film__lightsweep" aria-hidden="true" />
          <canvas className="film__dust" ref={dustCanvas} aria-hidden="true" />
          <div className="film__vignette" aria-hidden="true" />
          <div className="film__wipe" aria-hidden="true" />
          <div className="film__flash" aria-hidden="true" />
        </div>
        <div className="film__letterbox film__letterbox--top" aria-hidden="true" />
        <div className="film__letterbox film__letterbox--bottom" aria-hidden="true" />
      </div>

      {/* ── opening copy ── */}
      {!reduced && (
        <div className="film__intro" aria-hidden={phase !== "idle"}>
          <p className="film__eyebrow mono mono--amber film__intro-fade">Drop 01 · Limited edition</p>
          <SplitText as="h1" className="film__title display" text={"Born\nblack."} />
          <p className="film__desc film__intro-fade">
            About one leopard in ten is born black. The rosettes never leave the coat — they sit black on black,
            and only show when the light hits hard. You just have to get close enough.
          </p>
          <WakeButton ref={wakeBtn} progress={filmProgress} busy={busy} duration={duration} onWake={wake} />
        </div>
      )}

      {/* ── in-film UI ── */}
      <div className="film__hud mono" aria-hidden="true">
        <span>
          SC {scene?.number ?? "01"} — {scene?.title ?? "The Roar"}
        </span>
        <span className="film__rec">
          <i /> <span ref={timecode}>00:00:00</span>
        </span>
      </div>

      {FILM.filter((s) => s.caption).map((s) => (
        <div className="film__caption" data-scene={s.id} key={s.id} aria-hidden="true">
          <SplitText className="display" text={s.caption!} />
        </div>
      ))}

      <p className="sr-only" aria-live="polite">
        {phase === "playing" && scene ? `Scene ${scene.number}, ${scene.title}. ${scene.caption ?? ""}` : ""}
      </p>

      <div className="film__progress" aria-hidden="true">
        <div className="film__progress-track">
          <div className="film__progress-fill" />
          {SHOTS.filter((s) => s.scene.shots[0] === s && s.index > 0).map((s) => (
            <i key={s.index} className="film__tick" style={{ left: `${(s.start / FILM_DURATION) * 100}%` }} />
          ))}
        </div>
        <div className="film__progress-labels">
          {FILM.map((s) => (
            <span key={s.id} className={scene?.id === s.id ? "is-active" : ""}>
              {s.number}
            </span>
          ))}
        </div>
      </div>

      <button type="button" className="film__skip mono" onClick={skip} tabIndex={phase === "playing" ? 0 : -1}>
        {paused ? "Paused · " : ""}Skip film <span aria-hidden="true">→</span>
      </button>

      {/* ── final reveal ── */}
      <div className="final" ref={finalRef} hidden={phase !== "final"}>
        <div className="final__inner">
          <p className="mono mono--amber final__fade">
            {BOMBER.drop} · {BOMBER.edition} pieces
          </p>
          <SplitText as={reduced ? "h1" : "h2"} className="final__headline display" text={"He came\nfor you."} />
          <div className="final__product final__fade">
            <span className="display final__name">{BOMBER.name}</span>
            <span className="final__price mono">{formatPrice(BOMBER.price)}</span>
          </div>
          <div className="final__ctas final__fade">
            <button type="button" className="btn" onClick={shop} data-magnetic>
              Shop the bomber <span className="btn__arrow" aria-hidden="true">→</span>
            </button>
            {!reduced && (
              <button type="button" className="btn btn--ghost" onClick={replay} data-magnetic>
                <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
                Wake him again
              </button>
            )}
          </div>
        </div>
      </div>

      <a className="film__scroll mono" href="#bomber" onClick={(e) => (e.preventDefault(), shop())}>
        <span>Scroll</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}

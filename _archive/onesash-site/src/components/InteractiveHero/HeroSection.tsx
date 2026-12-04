import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { HeroParticleCanvas } from "./HeroParticleCanvas";
import {
  PHILOSOPHY_WORDS,
  type HeroEngineSnapshot,
} from "./particleEngine";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export function HeroSection() {
  const [isHolding, setIsHolding] = useState(false);
  const [selectedWordIndex, setSelectedWordIndex] = useState(0);
  const [triggerNonce, setTriggerNonce] = useState(0);
  const [snapshot, setSnapshot] = useState<HeroEngineSnapshot>({
    phase: "idle",
    activeWord: "BUILD",
    wordIndex: 0,
    activeParticleCount: 72,
    connectionCount: 0,
    chargeProgress: 0,
  });

  const emitterButtonRef = useRef<HTMLButtonElement>(null);
  const stageAreaRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const beginHold = useCallback(() => {
    setIsHolding(true);
  }, []);

  const stopHold = useCallback(() => {
    setIsHolding(false);
  }, []);

  // Spacebar keyboard interaction when focus isn't inside an input/link/button that uses Space differently
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== "Space" || e.repeat) return;
      const activeEl = document.activeElement as HTMLElement | null;
      const tag = activeEl?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || tag === "a") return;
      // Allow Space on our emitter button directly or anywhere on body while in hero
      if (window.scrollY > window.innerHeight * 0.75 && activeEl !== emitterButtonRef.current) return;
      e.preventDefault();
      beginHold();
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      stopHold();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", stopHold);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", stopHold);
    };
  }, [beginHold, stopHold]);

  const phaseLabelMap: Record<HeroEngineSnapshot["phase"], string> = {
    idle: "STANDBY",
    emitting: "EMITTING NODES",
    exploring: "FLOW ALIGNMENT",
    forming: `ASSEMBLED // ${snapshot.activeWord}`,
    dissolving: "RELEASING STREAM",
  };

  return (
    <section
      aria-label="Interactive Engineering Hero"
      className="relative min-h-[calc(100svh-4rem)] lg:min-h-[680px] bg-[#0A0C10] text-[#FAFAF7] overflow-hidden flex flex-col justify-between border-b border-white/10"
    >
      {/* Subtle Architectural Drafting Grid */}
      <div
        className="absolute inset-0 bg-drafting-grid-dark opacity-70 pointer-events-none"
        aria-hidden="true"
      />

      {/* Interactive Particle Engine Canvas */}
      <HeroParticleCanvas
        isHolding={isHolding}
        selectedWordIndex={selectedWordIndex}
        triggerNonce={triggerNonce}
        onSnapshot={setSnapshot}
        onWordChange={setSelectedWordIndex}
        emitterRef={emitterButtonRef}
        stageRef={stageAreaRef}
        onCanvasHoldStart={beginHold}
        onCanvasHoldEnd={stopHold}
      />

      {/* Top Subtle Telemetry Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pointer-events-none">
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-[#A1A8B5]">
          <div className="flex items-center gap-2.5">
            <span
              className={`w-2 h-2 rounded-full transition-colors ${
                isHolding
                  ? "bg-[#60A5FA] shadow-[0_0_10px_#3B82F6]"
                  : "bg-[#3B82F6]"
              }`}
              aria-hidden="true"
            />
            <span className="tracking-wider uppercase text-[#FAFAF7]">
              Ideas into Systems. Systems into Growth.
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-[#94A3B8]">
            <span>{phaseLabelMap[snapshot.phase]}</span>
            <span aria-hidden="true">/</span>
            <span>Chennai &amp; Bengaluru</span>
          </div>
        </div>
      </div>

      {/* Main Asymmetrical Editorial Stage */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center pointer-events-none">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-6 pointer-events-auto">
          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-display font-semibold tracking-tight text-[#FAFAF7] leading-[1.06]">
            We Turn Complex Ideas Into Powerful Digital Systems.
          </h1>

          <p className="text-base sm:text-lg text-[#B5BCC9] leading-relaxed max-w-xl">
            From custom software and applications to intelligent automation and cloud infrastructure, we engineer technology that helps businesses move forward.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#3B82F6] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              to="/work"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-white/20 bg-[#11141B]/80 text-[#FAFAF7] text-sm font-medium hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              <span>Explore Our Work</span>
            </Link>
          </div>

          {/* Interactive Word Philosophy Switcher */}
          <div className="pt-4 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#8C94A3] mr-1">
              Sequence:
            </span>
            {PHILOSOPHY_WORDS.map((word, idx) => {
              const active = snapshot.wordIndex === idx;
              return (
                <button
                  key={word}
                  type="button"
                  onClick={() => {
                    setSelectedWordIndex(idx);
                    setTriggerNonce((n) => n + 1);
                  }}
                  className={`px-2.5 py-1 rounded font-mono text-[11px] tracking-wider border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#3B82F6]/20 border-[#60A5FA] text-[#FAFAF7]"
                      : "bg-white/4 border-white/10 text-[#9CA3AF] hover:text-white hover:border-white/25"
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Interactive Core Stage */}
        <div
          ref={stageAreaRef}
          className="lg:col-span-6 flex flex-col items-center lg:items-end justify-end min-h-[195px] sm:min-h-[250px] lg:min-h-[360px] pointer-events-none"
        >
          <div className="mt-auto pointer-events-auto flex flex-col items-center gap-3">
            <button
              ref={emitterButtonRef}
              type="button"
              onPointerDown={(e) => {
                e.stopPropagation();
                beginHold();
              }}
              onPointerUp={(e) => {
                e.stopPropagation();
                stopHold();
              }}
              onPointerCancel={stopHold}
              onPointerLeave={() => {
                if (isHolding) stopHold();
              }}
              aria-pressed={isHolding}
              aria-label={`Hold to build interactive system words. Current word: ${snapshot.activeWord}`}
              className={`group relative inline-flex items-center gap-3.5 px-6 py-3.5 rounded-full border transition-all duration-200 select-none touch-none cursor-pointer ${
                isHolding
                  ? "bg-[#1D4ED8]/35 border-[#60A5FA] text-white shadow-[0_0_28px_rgba(59,130,246,0.35)] scale-[0.98]"
                  : "bg-[#11141B]/90 border-white/20 text-[#FAFAF7] hover:border-[#60A5FA]/70 hover:bg-[#171B24]"
              }`}
            >
              {/* Animated Core Ring */}
              <span className="relative flex items-center justify-center w-7 h-7">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  className="w-7 h-7"
                  aria-hidden="true"
                >
                  <circle
                    cx="16"
                    cy="16"
                    r="13"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1.25"
                  />
                  <circle
                    cx="16"
                    cy="16"
                    r="13"
                    stroke="#60A5FA"
                    strokeWidth="1.75"
                    strokeDasharray={81.68}
                    strokeDashoffset={
                      81.68 * (1 - (isHolding ? Math.max(0.2, snapshot.chargeProgress) : 0))
                    }
                    transform="rotate(-90 16 16)"
                    className="transition-[stroke-dashoffset] duration-150"
                  />
                  <path
                    d="M11 21V16.5L15 12.5H17.2V14.5L13.8 17.8V21H11Z"
                    fill="#FAFAF7"
                  />
                  <path
                    d="M21 11V15.5L17 19.5H14.8V17.5L18.2 14.2V11H21Z"
                    fill="#94A3B8"
                  />
                  <circle cx="16" cy="16" r="1.4" fill="#60A5FA" />
                </svg>
              </span>

              <span className="flex flex-col items-start text-left">
                <span className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[#FAFAF7]">
                  {isHolding ? `BUILDING ${snapshot.activeWord}...` : "HOLD TO BUILD"}
                </span>
                <span className="font-mono text-[10px] text-[#94A3B8]">
                  {reducedMotion
                    ? "Select a word above to inspect"
                    : "Press & hold · or hold SPACE"}
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Live Node Metadata Strip */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-5 pointer-events-none">
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#8C94A3]">
          <div className="flex flex-wrap items-center gap-5">
            <span>
              ACTIVE NODES:{" "}
              <strong className="text-[#FAFAF7] font-medium">
                {reducedMotion ? "STATIC" : snapshot.activeParticleCount}
              </strong>
            </span>
            <span>
              TOPOLOGY EDGES:{" "}
              <strong className="text-[#60A5FA] font-medium">
                {reducedMotion ? "READY" : snapshot.connectionCount}
              </strong>
            </span>
          </div>
          <span>Custom Software · Web &amp; Mobile · Automation · Cloud</span>
        </div>
      </div>
    </section>
  );
}

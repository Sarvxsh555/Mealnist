import { useEffect, useRef, useState } from "react";
import {
  HeroParticleEngine,
  PHILOSOPHY_WORDS,
  type HeroEngineSnapshot,
} from "./particleEngine";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface HeroParticleCanvasProps {
  isHolding: boolean;
  selectedWordIndex: number;
  triggerNonce: number;
  onSnapshot?: (snapshot: HeroEngineSnapshot) => void;
  onWordChange?: (index: number) => void;
  emitterRef?: React.RefObject<HTMLButtonElement | null>;
  stageRef?: React.RefObject<HTMLDivElement | null>;
  onCanvasHoldStart?: () => void;
  onCanvasHoldEnd?: () => void;
}

export function HeroParticleCanvas({
  isHolding,
  selectedWordIndex,
  triggerNonce,
  onSnapshot,
  onWordChange,
  emitterRef,
  stageRef,
  onCanvasHoldStart,
  onCanvasHoldEnd,
}: HeroParticleCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<HeroParticleEngine | null>(null);
  const reducedMotion = useReducedMotion();
  const [canvasUnavailable, setCanvasUnavailable] = useState(false);

  const lastWordIndexRef = useRef(selectedWordIndex);
  const lastNonceRef = useRef(triggerNonce);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setCanvasUnavailable(true);
      return;
    }

    if (reducedMotion) {
      return;
    }

    const engine = new HeroParticleEngine();
    engineRef.current = engine;

    const syncDimensions = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      engine.resize(rect.width, rect.height, dpr);

      if (stageRef?.current) {
        const stRect = stageRef.current.getBoundingClientRect();
        engine.setStageBounds(
          stRect.left - rect.left,
          stRect.top - rect.top,
          stRect.width,
          stRect.height
        );
      }

      if (emitterRef?.current) {
        const emRect = emitterRef.current.getBoundingClientRect();
        engine.setEmitterPosition(
          emRect.left - rect.left + emRect.width / 2,
          emRect.top - rect.top + emRect.height / 2
        );
      }
    };

    syncDimensions();

    const resizeObserver = new ResizeObserver(syncDimensions);
    resizeObserver.observe(container);
    if (stageRef?.current) resizeObserver.observe(stageRef.current);

    let rafId = 0;
    let isVisibleInViewport = true;
    let isTabVisible = typeof document !== "undefined" ? !document.hidden : true;
    let lastTime = performance.now();
    let telemetryAccumulator = 0;

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisibleInViewport = entries[0]?.isIntersecting ?? true;
        if (isVisibleInViewport && isTabVisible && rafId === 0) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isVisibleInViewport && isTabVisible && rafId === 0) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const tick = (now: number) => {
      if (!isVisibleInViewport || !isTabVisible) {
        rafId = 0;
        return;
      }

      const dt = (now - lastTime) / 1000;
      lastTime = now;

      engine.step(dt);
      engine.render(ctx);

      telemetryAccumulator += dt;
      if (telemetryAccumulator >= 0.12) {
        telemetryAccumulator = 0;
        const snap = engine.getSnapshot();
        onSnapshot?.(snap);
        if (snap.wordIndex !== lastWordIndexRef.current) {
          lastWordIndexRef.current = snap.wordIndex;
          onWordChange?.(snap.wordIndex);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      engineRef.current = null;
    };
  }, [reducedMotion]);

  // Sync hold prop with engine
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (isHolding) {
      if (emitterRef?.current && containerRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const emRect = emitterRef.current.getBoundingClientRect();
        engine.setEmitterPosition(
          emRect.left - containerRect.left + emRect.width / 2,
          emRect.top - containerRect.top + emRect.height / 2
        );
      }
      engine.startHold();
    } else {
      engine.endHold();
    }
  }, [isHolding, emitterRef]);

  // Sync manual word selection from pills
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (
      selectedWordIndex !== lastWordIndexRef.current ||
      triggerNonce !== lastNonceRef.current
    ) {
      lastWordIndexRef.current = selectedWordIndex;
      lastNonceRef.current = triggerNonce;
      engine.selectWord(selectedWordIndex, true);
    }
  }, [selectedWordIndex, triggerNonce]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || !engineRef.current) return;
    engineRef.current.setPointer(e.clientX - rect.left, e.clientY - rect.top, true);
  };

  const handlePointerLeave = () => {
    if (!engineRef.current) return;
    engineRef.current.setPointer(0, 0, false);
    if (isHolding) onCanvasHoldEnd?.();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow mouse click-and-hold directly on open canvas background; never block touch vertical scroll
    if (e.pointerType !== "mouse") return;
    const target = e.target as HTMLElement;
    if (target.closest("a, button, input, select, textarea")) return;
    onCanvasHoldStart?.();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    onCanvasHoldEnd?.();
  };

  if (reducedMotion || canvasUnavailable) {
    const activeWord = PHILOSOPHY_WORDS[selectedWordIndex % PHILOSOPHY_WORDS.length];
    return (
      <div
        ref={containerRef}
        className="absolute inset-0 pointer-events-none overflow-hidden select-none"
        aria-hidden="true"
      >
        <div className="hidden lg:flex absolute right-[8%] top-1/2 -translate-y-1/2 flex-col items-end gap-3 opacity-85">
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#60A5FA]">
            System State // Static Mode
          </span>
          <span className="font-display font-bold text-6xl xl:text-7xl tracking-[0.08em] text-[#FAFAF7]/20">
            {activeWord}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="absolute inset-0 overflow-hidden touch-pan-y"
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}

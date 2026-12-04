import { useEffect, useRef, useState, type RefObject } from "react";

function useMedia(query: string, fallback = false): boolean {
  const [match, setMatch] = useState<boolean>(() =>
    typeof window === "undefined" || !window.matchMedia ? fallback : window.matchMedia(query).matches
  );
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia(query);
    const on = (e: MediaQueryListEvent) => setMatch(e.matches);
    setMatch(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

/** QA override: append ?reduced-motion=1 to preview the reduced-motion experience. */
export const forcedReducedMotion = () =>
  typeof window !== "undefined" && new URLSearchParams(window.location.search).get("reduced-motion") === "1";

export const useReducedMotion = () => {
  const media = useMedia("(prefers-reduced-motion: reduce)");
  return media || forcedReducedMotion();
};
export const useFinePointer = () => useMedia("(hover: hover) and (pointer: fine)");
export const useIsMobile = () => useMedia("(max-width: 760px)");

/** Trap focus inside a dialog while it is open; restore focus on close. */
export function useFocusTrap(open: boolean, ref: RefObject<HTMLElement | null>, onClose: () => void) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const root = ref.current;
    const sel = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';
    const first = root?.querySelector<HTMLElement>("[data-autofocus]") ?? root?.querySelector<HTMLElement>(sel);
    window.setTimeout(() => first?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeRef.current();
        return;
      }
      if (e.key !== "Tab" || !root) return;
      const items = [...root.querySelectorAll<HTMLElement>(sel)].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const a = items[0];
      const b = items[items.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        b.focus();
      } else if (!e.shiftKey && document.activeElement === b) {
        e.preventDefault();
        a.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [open, ref]);
}

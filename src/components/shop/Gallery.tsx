import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent as RMouseEvent, type PointerEvent as RPointerEvent } from "react";
import type { GalleryImage } from "../../data/product";
import { hasImage, imageUrl } from "../../data/images";
import { gsap, lockScroll } from "../../lib/scroll";
import { useFinePointer, useFocusTrap } from "../../lib/hooks";
import { Picture } from "../Picture";

interface Props {
  images: GalleryImage[];
}

export function Gallery({ images }: Props) {
  const [index, setIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const current = images[index];
  const big = imageUrl(current.key, 2048);

  const go = useCallback(
    (next: number) => {
      const n = (next + images.length) % images.length;
      if (n === index) return;
      const el = stage.current?.querySelector(".gallery__slide");
      const dir = next > index ? 1 : -1;
      if (el) {
        gsap.fromTo(
          el,
          { clipPath: dir > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0 0 0%)", duration: 0.9, ease: "expo.out" }
        );
      }
      setIndex(n);
    },
    [images.length, index]
  );

  // re-run the clip reveal after React swaps the slide
  useEffect(() => {
    const el = stage.current?.querySelector(".gallery__slide .pic");
    if (el) gsap.fromTo(el, { scale: 1.08 }, { scale: 1, duration: 1.2, ease: "expo.out" });
  }, [index]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  // hover lens (desktop)
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (!fine || !lens.current || !big || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    lens.current.style.backgroundPosition = `${x}% ${y}%`;
    lens.current.style.left = `${e.clientX - r.left}px`;
    lens.current.style.top = `${e.clientY - r.top}px`;
  };

  // swipe (touch)
  const onDown = (e: RPointerEvent) => {
    if (e.pointerType === "mouse") return;
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e: RPointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <div className="gallery">
      <div
        className={`gallery__stage ${fine && big ? "has-lens" : ""}`}
        ref={stage}
        onPointerMove={onMove}
        onPointerDown={onDown}
        onPointerUp={onUp}
        role="group"
        aria-roledescription="carousel"
        aria-label={`Product images, ${index + 1} of ${images.length}: ${current.label}`}
        tabIndex={0}
        onKeyDown={onKey}
      >
        <div className="gallery__slide" key={current.key}>
          <Picture name={current.key} alt={current.alt} sizes="(max-width: 900px) 100vw, 56vw" priority={index === 0} />
        </div>
        {fine && big && (
          <div className="gallery__lens" ref={lens} aria-hidden="true" style={{ backgroundImage: `url(${big})` }} />
        )}
        <button
          type="button"
          className="gallery__zoom mono"
          onClick={() => setZoomOpen(true)}
          disabled={!hasImage(current.key)}
          data-cursor="Zoom"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6" stroke="currentColor" strokeWidth="2" />
          </svg>
          Zoom
        </button>
        <div className="gallery__count mono" aria-hidden="true">
          {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")} — {current.label}
        </div>
        <button type="button" className="gallery__arrow gallery__arrow--prev" onClick={() => go(index - 1)} aria-label="Previous image">
          ←
        </button>
        <button type="button" className="gallery__arrow gallery__arrow--next" onClick={() => go(index + 1)} aria-label="Next image">
          →
        </button>
      </div>

      <div className="gallery__thumbs" role="tablist" aria-label="Choose a product image">
        {images.map((img, i) => (
          <button
            key={img.key}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={img.label}
            className={`gallery__thumb ${i === index ? "is-active" : ""}`}
            onClick={() => go(i)}
          >
            <Picture name={img.key} alt="" sizes="120px" />
            <span className="mono">{img.label}</span>
          </button>
        ))}
      </div>

      {zoomOpen && big && <ZoomViewer src={big} alt={current.alt} onClose={() => setZoomOpen(false)} />}
    </div>
  );
}

function ZoomViewer({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const offset = useRef({ x: 0, y: 0 });
  useFocusTrap(true, ref, onClose);
  useEffect(() => lockScroll(), []);
  useEffect(() => {
    if (ref.current) gsap.fromTo(ref.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 });
  }, []);

  const apply = () => {
    if (!img.current) return;
    img.current.style.transform = zoomed
      ? `translate(${offset.current.x}px, ${offset.current.y}px) scale(2.4)`
      : "translate(0,0) scale(1)";
  };
  useEffect(apply);

  const toggle = (e: RMouseEvent) => {
    if (drag.current && (Math.abs(drag.current.ox - offset.current.x) > 4 || Math.abs(drag.current.oy - offset.current.y) > 4)) return;
    const r = img.current!.getBoundingClientRect();
    if (!zoomed) {
      // zoom toward the click point
      offset.current = {
        x: (r.left + r.width / 2 - e.clientX) * 1.4,
        y: (r.top + r.height / 2 - e.clientY) * 1.4,
      };
    } else offset.current = { x: 0, y: 0 };
    setZoomed((z) => !z);
  };

  return (
    <div className="zoom" ref={ref} role="dialog" aria-modal="true" aria-label="Zoomed product image">
      <button type="button" className="zoom__close mono" onClick={onClose} data-autofocus>
        Close ✕
      </button>
      <p className="zoom__hint mono" aria-hidden="true">
        {zoomed ? "Drag to look around · tap to zoom out" : "Tap or click to zoom in"}
      </p>
      <div
        className={`zoom__canvas ${zoomed ? "is-zoomed" : ""}`}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, y: e.clientY, ox: offset.current.x, oy: offset.current.y };
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!zoomed || !drag.current || !(e.buttons & 1)) return;
          offset.current = {
            x: drag.current.ox + (e.clientX - drag.current.x),
            y: drag.current.oy + (e.clientY - drag.current.y),
          };
          apply();
        }}
        onClick={toggle}
      >
        <img ref={img} src={src} alt={alt} draggable={false} />
      </div>
    </div>
  );
}

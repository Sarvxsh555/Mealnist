import { useEffect, useRef, useState, type CSSProperties } from "react";
import { IMAGES, imageInfo, srcSet, type ImageKey } from "../data/images";

interface Props {
  name: ImageKey;
  sizes?: string;
  alt?: string; // overrides the default alt from IMAGES; pass "" for decorative
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  style?: CSSProperties;
  focus?: string;
  onLoad?: () => void;
}

/**
 * Responsive <picture>: AVIF → WebP, blurred placeholder while loading,
 * and an on-brand fallback panel if the file is missing or fails.
 */
export function Picture({ name, sizes = "100vw", alt, className = "", imgClassName = "", priority, style, focus, onLoad }: Props) {
  const info = imageInfo(name);
  const [state, setState] = useState<"loading" | "loaded" | "error">(info ? "loading" : "error");
  const imgRef = useRef<HTMLImageElement>(null);
  const meta = IMAGES[name];
  const altText = alt ?? meta.alt;
  const objectPosition = focus ?? meta.focus;

  useEffect(() => {
    if (!info) {
      setState("error");
      return;
    }
    const img = imgRef.current;
    if (img?.complete) {
      setState(img.naturalWidth > 0 ? "loaded" : "error");
    } else {
      setState("loading");
    }
  }, [name, info]);

  return (
    <div
      className={`pic ${state === "loaded" ? "is-loaded" : ""} ${state === "error" ? "is-error" : ""} ${className}`}
      style={style}
    >
      {info && state !== "error" && (
        <>
          <img className="pic__lqip" src={info.lqip} alt="" aria-hidden="true" style={{ objectPosition }} />
          <picture>
            <source type="image/avif" srcSet={srcSet(name, "avif")} sizes={sizes} />
            <source type="image/webp" srcSet={srcSet(name, "webp")} sizes={sizes} />
            <img
              ref={imgRef}
              className={imgClassName}
              src={`/assets/img/${name}-${info.widths[Math.min(1, info.widths.length - 1)]}.webp`}
              width={info.w}
              height={info.h}
              alt={altText}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={priority ? "high" : "auto"}
              style={{ objectPosition }}
              onLoad={() => {
                setState("loaded");
                onLoad?.();
              }}
              onError={() => setState("error")}
            />
          </picture>
        </>
      )}
      {state === "error" && (
        <div className="pic__fallback" role={altText ? "img" : undefined} aria-label={altText || undefined}>
          <span className="mono">{altText ? "Image unavailable" : ""}</span>
        </div>
      )}
    </div>
  );
}

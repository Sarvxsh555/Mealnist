import { createElement, type ElementType } from "react";

interface Props {
  text: string; // use "\n" for line breaks
  as?: ElementType;
  className?: string;
  id?: string;
}

/**
 * Splits text into masked lines of characters for GSAP reveals.
 * Screen readers get the plain text via aria-label; the char spans are hidden.
 */
export function SplitText({ text, as = "span", className = "", id }: Props) {
  const lines = text.split("\n");
  return createElement(
    as,
    { className: `split ${className}`, "aria-label": text.replace(/\n/g, " "), id },
    lines.map((line, li) => (
      <span className="split__line" aria-hidden="true" key={li}>
        {[...line].map((ch, ci) => (
          <span className="split__char" key={ci}>
            {ch === " " ? " " : ch}
          </span>
        ))}
      </span>
    ))
  );
}

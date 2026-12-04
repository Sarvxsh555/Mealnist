import { useId, useRef, useState, type KeyboardEvent } from "react";
import { BOMBER, formatPrice, type Size } from "../../data/product";
import { MAX_QTY_PER_LINE, useCart } from "../../lib/cart";
import { Gallery } from "./Gallery";
import { SizeGuide } from "./SizeGuide";
import { SplitText } from "../SplitText";

export function ProductSection() {
  const { add, setOpen } = useCart();
  const [size, setSize] = useState<Size | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const [guide, setGuide] = useState(false);
  const sizeGroup = useRef<HTMLDivElement>(null);
  const errId = useId();

  const onAdd = () => {
    if (!size) {
      setError("Choose a size first.");
      sizeGroup.current?.querySelector<HTMLButtonElement>("button")?.focus();
      return;
    }
    add({ productId: BOMBER.id, name: BOMBER.name, size, unitPrice: BOMBER.price, image: "product_front" }, qty);
    setAdded(true);
    setOpen(true);
    window.setTimeout(() => setAdded(false), 2400);
  };

  const onSizeKey = (e: KeyboardEvent, i: number) => {
    const n = BOMBER.sizes.length;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % n;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + n) % n;
    if (next >= 0) {
      e.preventDefault();
      setSize(BOMBER.sizes[next]);
      setError("");
      sizeGroup.current?.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
    }
  };

  return (
    <section id="bomber" className="product" aria-labelledby="product-title">
      <div className="product__grid">
        <Gallery images={BOMBER.gallery} />

        <div className="product__info">
          <div className="product__sticky">
            <p className="mono mono--amber" data-reveal>
              {BOMBER.drop} · {BOMBER.edition} pieces · Numbered
            </p>
            <SplitText as="h2" id="product-title" className="product__title display" text={"The rosette\nbomber"} />
            <p className="product__price mono" data-reveal>
              {formatPrice(BOMBER.price)} <span>USD · Duties calculated at checkout</span>
            </p>
            <p className="product__desc" data-reveal>
              {BOMBER.description}
            </p>

            <div className="product__field" data-reveal>
              <div className="product__label-row">
                <span className="mono" id="size-label">
                  Size {size ? `— ${size}` : ""}
                </span>
                <button type="button" className="mono link-u product__guide-btn" onClick={() => setGuide(true)}>
                  Size guide
                </button>
              </div>
              <div
                className="sizes"
                role="radiogroup"
                aria-labelledby="size-label"
                aria-describedby={error ? errId : undefined}
                ref={sizeGroup}
              >
                {BOMBER.sizes.map((s, i) => (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={size === s}
                    tabIndex={size ? (size === s ? 0 : -1) : i === 0 ? 0 : -1}
                    className={`sizes__opt mono ${size === s ? "is-active" : ""}`}
                    onClick={() => {
                      setSize(s);
                      setError("");
                    }}
                    onKeyDown={(e) => onSizeKey(e, i)}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p className="product__fit mono">Cut oversized · take your usual size</p>
            </div>

            <div className="product__buy" data-reveal>
              <div className="qty" role="group" aria-label="Quantity">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease quantity">
                  −
                </button>
                <output aria-live="polite" aria-label={`Quantity ${qty}`}>
                  {qty}
                </output>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(MAX_QTY_PER_LINE, q + 1))}
                  disabled={qty >= MAX_QTY_PER_LINE}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <button type="button" className={`btn product__add ${added ? "is-added" : ""}`} onClick={onAdd} data-magnetic>
                {added ? "Added to bag ✓" : `Add to bag — ${formatPrice(BOMBER.price * qty)}`}
              </button>
            </div>
            <p className="product__error mono" id={errId} role="alert">
              {error}
            </p>
            <p className="product__limit mono">Limit {MAX_QTY_PER_LINE} per size · Ships in numbered box</p>

            <dl className="specs" data-reveal>
              {BOMBER.specs.map((s) => (
                <div key={s.label} className="specs__row">
                  <dt className="mono">{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="accordions" data-reveal>
              <details>
                <summary className="mono">Materials</summary>
                <ul>
                  {BOMBER.materials.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </details>
              <details>
                <summary className="mono">Care</summary>
                <ul>
                  {BOMBER.care.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </details>
              <details>
                <summary className="mono">Shipping & returns</summary>
                <p>
                  Each bomber ships in a numbered box. Returns accepted within 14 days, unworn with tags attached.{" "}
                  <a href="/shipping" className="link-u">
                    Full policy
                  </a>
                  .
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>
      {guide && <SizeGuide onClose={() => setGuide(false)} />}
    </section>
  );
}

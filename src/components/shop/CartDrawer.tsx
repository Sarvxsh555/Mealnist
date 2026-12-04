import { useEffect, useRef, useState } from "react";
import { formatPrice } from "../../data/product";
import type { ImageKey } from "../../data/images";
import { MAX_QTY_PER_LINE, useCart } from "../../lib/cart";
import { gsap, lockScroll, scrollToTarget } from "../../lib/scroll";
import { useFocusTrap } from "../../lib/hooks";
import { Picture } from "../Picture";

export function CartDrawer() {
  const { open, setOpen, lines, subtotal, count, setQty, remove } = useCart();
  const [mounted, setMounted] = useState(open);
  const root = useRef<HTMLDivElement>(null);
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  useEffect(() => {
    const el = root.current;
    if (!el || !mounted) return;
    if (open) {
      const release = lockScroll();
      gsap.fromTo(el.querySelector(".drawer__scrim"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 });
      gsap.fromTo(el.querySelector(".drawer__panel"), { xPercent: 100 }, { xPercent: 0, duration: 0.7, ease: "expo.out" });
      gsap.fromTo(el.querySelectorAll(".drawer__line"), { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.06, delay: 0.15, ease: "expo.out" });
      return release;
    }
    gsap.to(el.querySelector(".drawer__scrim"), { autoAlpha: 0, duration: 0.35 });
    gsap.to(el.querySelector(".drawer__panel"), {
      xPercent: 100,
      duration: 0.5,
      ease: "expo.in",
      onComplete: () => {
        setMounted(false);
        setNotice(false);
      },
    });
  }, [open, mounted]);

  useFocusTrap(open, root, () => setOpen(false));

  if (!mounted) return null;

  return (
    <div className="drawer" ref={root} role="dialog" aria-modal="true" aria-labelledby="bag-title">
      <div className="drawer__scrim" onClick={() => setOpen(false)} />
      <aside className="drawer__panel">
        <header className="drawer__head">
          <h2 id="bag-title" className="display">
            Bag <span className="mono">({count})</span>
          </h2>
          <button type="button" className="mono" onClick={() => setOpen(false)} data-autofocus>
            Close ✕
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="drawer__empty">
            <p className="display">Nothing here yet.</p>
            <p className="mono">He's waiting.</p>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setOpen(false);
                scrollToTarget("#bomber", { offset: -10 });
              }}
            >
              Shop the bomber
            </button>
          </div>
        ) : (
          <>
            <ul className="drawer__lines">
              {lines.map((l) => (
                <li key={`${l.productId}-${l.size}`} className="drawer__line">
                  <Picture name={l.image as ImageKey} alt="" sizes="96px" className="drawer__thumb" />
                  <div className="drawer__meta">
                    <p className="drawer__name">{l.name}</p>
                    <p className="mono">Size {l.size} · Black</p>
                    <div className="qty qty--sm" role="group" aria-label={`Quantity for ${l.name}, size ${l.size}`}>
                      <button type="button" onClick={() => setQty(l.productId, l.size, l.qty - 1)} aria-label="Decrease quantity">
                        −
                      </button>
                      <output aria-live="polite">{l.qty}</output>
                      <button
                        type="button"
                        onClick={() => setQty(l.productId, l.size, l.qty + 1)}
                        disabled={l.qty >= MAX_QTY_PER_LINE}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="drawer__right">
                    <p className="mono">{formatPrice(l.unitPrice * l.qty)}</p>
                    <button type="button" className="mono link-u drawer__remove" onClick={() => remove(l.productId, l.size)}>
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <footer className="drawer__foot">
              <div className="drawer__row">
                <span className="mono">Subtotal</span>
                <span className="drawer__subtotal">{formatPrice(subtotal)}</span>
              </div>
              <p className="drawer__small mono">Shipping & duties calculated at checkout.</p>
              <button type="button" className="btn btn--block" onClick={() => setNotice(true)} aria-expanded={notice} aria-controls="checkout-note">
                Checkout <span className="btn__arrow" aria-hidden="true">→</span>
              </button>
              <div id="checkout-note" className="drawer__notice" hidden={!notice} role="status">
                <p>
                  Checkout opens when Drop 01 releases. Your bag is saved on this device — get on the list and we'll
                  email you the moment ordering opens.
                </p>
                <button
                  type="button"
                  className="mono link-u"
                  onClick={() => {
                    setOpen(false);
                    scrollToTarget("#drop02");
                  }}
                >
                  Get release access →
                </button>
              </div>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}

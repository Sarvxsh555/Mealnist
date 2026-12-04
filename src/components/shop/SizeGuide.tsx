import { useEffect, useRef } from "react";
import { SIZE_GUIDE } from "../../data/product";
import { gsap, lockScroll } from "../../lib/scroll";
import { useFocusTrap } from "../../lib/hooks";

export function SizeGuide({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(true, ref, onClose);
  useEffect(() => lockScroll(), []);
  useEffect(() => {
    if (ref.current) gsap.fromTo(ref.current.querySelector(".modal__panel"), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "expo.out" });
  }, []);

  return (
    <div className="modal" ref={ref} role="dialog" aria-modal="true" aria-labelledby="sg-title" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__panel">
        <div className="modal__head">
          <h3 id="sg-title" className="display">
            Size guide
          </h3>
          <button type="button" className="mono" onClick={onClose} data-autofocus>
            Close ✕
          </button>
        </div>
        <p className="modal__note">
          Garment measurements in centimetres. The Rosette Bomber is cut boxy with a dropped shoulder — take your usual
          size for the intended fit, or size down for a closer line.
        </p>
        <div className="table-wrap">
          <table className="sg-table">
            <thead>
              <tr>
                <th scope="col">Size</th>
                <th scope="col">Chest (garment)</th>
                <th scope="col">Back length</th>
                <th scope="col">Sleeve</th>
                <th scope="col">Fits body</th>
              </tr>
            </thead>
            <tbody>
              {SIZE_GUIDE.map((r) => (
                <tr key={r.size}>
                  <th scope="row">{r.size}</th>
                  <td>{r.chest}</td>
                  <td>{r.length}</td>
                  <td>{r.sleeve}</td>
                  <td>{r.fits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="modal__note mono">How to measure: chest at its fullest point, arms relaxed.</p>
      </div>
    </div>
  );
}

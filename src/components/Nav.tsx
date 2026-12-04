import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../lib/cart";
import { audio } from "../lib/audio";
import { gsap, lockScroll, scrollToTarget } from "../lib/scroll";
import { useFocusTrap } from "../lib/hooks";

const LINKS = [
  { href: "#bomber", label: "The Bomber" },
  { href: "#story", label: "Story" },
  { href: "#melanism", label: "1 in 10" },
  { href: "#look", label: "Look 01" },
  { href: "#details", label: "Details" },
  { href: "#drop02", label: "Drop 02" },
];

export function Nav() {
  const { count, setOpen, lastAdded } = useCart();
  const [muted, setMuted] = useState(audio.muted);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const bagRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const loc = useLocation();
  const nav = useNavigate();
  const onHome = loc.pathname === "/";

  useEffect(() => audio.subscribe(setMuted), []);

  // hide on scroll down, show on scroll up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > window.innerHeight * 0.9 && y > last + 4 && !menu);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menu]);

  // bag pulse when something is added
  useEffect(() => {
    if (!lastAdded || !bagRef.current) return;
    setHidden(false);
    gsap.fromTo(bagRef.current, { scale: 1.18 }, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" });
  }, [lastAdded]);

  useEffect(() => {
    if (!menu) return;
    const release = lockScroll();
    const el = menuRef.current;
    if (el) {
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "expo.out" });
      gsap.fromTo(el.querySelectorAll(".menu__link"), { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.05, ease: "expo.out", delay: 0.1 });
    }
    return release;
  }, [menu]);
  useFocusTrap(menu, menuRef, () => setMenu(false));

  const go = (href: string) => {
    setMenu(false);
    if (onHome) scrollToTarget(href, { offset: href === "#bomber" ? -10 : 0 });
    else nav("/" + href);
  };

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""} ${hidden ? "is-hidden" : ""}`}>
        <Link to="/" className="nav__logo display" aria-label="MELANIST — home" onClick={() => onHome && scrollToTarget(0)}>
          Melanist
        </Link>
        <nav aria-label="Primary" className="nav__links">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={`/${l.href}`}
              className="mono link-u"
              onClick={(e) => {
                e.preventDefault();
                go(l.href);
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav__actions">
          <button
            type="button"
            className="nav__sound mono"
            onClick={() => audio.toggle()}
            aria-pressed={!muted}
            aria-label={muted ? "Sound is off. Turn sound on" : "Sound is on. Mute"}
          >
            <span className={`eq ${muted ? "is-muted" : ""}`} aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="nav__sound-label">{muted ? "Sound off" : "Sound on"}</span>
          </button>
          <button
            ref={bagRef}
            type="button"
            className="nav__bag mono"
            onClick={() => setOpen(true)}
            aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}
          >
            Bag <span className="nav__count">{count}</span>
          </button>
          <button
            type="button"
            className={`nav__burger ${menu ? "is-open" : ""}`}
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
          >
            <i />
            <i />
          </button>
        </div>
      </header>

      {menu && (
        <div className="menu" id="mobile-menu" ref={menuRef} role="dialog" aria-modal="true" aria-label="Menu">
          <ul>
            {LINKS.map((l, i) => (
              <li key={l.href} className="menu__item">
                <a
                  href={`/${l.href}`}
                  className="menu__link display"
                  onClick={(e) => {
                    e.preventDefault();
                    go(l.href);
                  }}
                >
                  <span className="mono">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="menu__foot mono">Drop 01 · The Rosette Bomber · 300 pieces</p>
        </div>
      )}
    </>
  );
}

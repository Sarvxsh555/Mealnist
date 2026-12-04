import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { SITE_CONFIG } from "../data/siteConfig";

export function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isHome = location.pathname === "/";
  const useDarkSurface = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isLinkActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 border-b ${
        useDarkSurface
          ? "bg-[#0A0C10]/82 border-white/10 text-[#FAFAF7] backdrop-blur-md"
          : "bg-[#FAFAF7]/94 border-[#E2E0D8] text-[#121418] backdrop-blur-md"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded focus:bg-[#1D4ED8] focus:text-white focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="OneSash — Return to Homepage"
          className="inline-flex items-center focus-visible:rounded"
        >
          <BrandMark variant={useDarkSurface ? "dark" : "light"} size="md" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {SITE_CONFIG.navigation.map((item) => {
            const active = isLinkActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-1.5 rounded-md text-xs font-medium tracking-wide transition-colors ${
                  active
                    ? useDarkSurface
                      ? "text-white bg-white/10"
                      : "text-[#121418] bg-[#E2E0D8]/70 font-semibold"
                    : useDarkSurface
                    ? "text-[#A1A8B5] hover:text-white hover:bg-white/6"
                    : "text-[#525760] hover:text-[#121418] hover:bg-[#F2F1EB]"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            to="/contact"
            className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold transition-colors ${
              useDarkSurface
                ? "bg-[#3B82F6] text-white hover:bg-[#2563EB]"
                : "bg-[#121418] text-[#FAFAF7] hover:bg-[#1D4ED8]"
            }`}
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border transition-colors ${
              useDarkSurface
                ? "border-white/15 text-[#FAFAF7] hover:bg-white/10"
                : "border-[#E2E0D8] text-[#121418] hover:bg-[#F2F1EB]"
            }`}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-[#0A0C10] text-[#FAFAF7] border-t border-white/10 overflow-y-auto z-40"
        >
          <div className="max-w-7xl mx-auto px-5 py-6 flex flex-col justify-between min-h-full gap-8">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {SITE_CONFIG.navigation.map((item) => {
                const active = isLinkActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-lg text-base font-display font-medium border transition-colors ${
                      active
                        ? "bg-white/8 border-[#3B82F6]/50 text-white"
                        : "border-transparent text-[#A1A8B5] hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="w-2 h-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="space-y-4 pt-6 border-t border-white/10">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md bg-[#3B82F6] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <div className="grid grid-cols-1 gap-2 text-xs text-[#A1A8B5] pt-2">
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="hover:text-white transition-colors"
                >
                  Email: {SITE_CONFIG.contact.email}
                </a>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  Phone: {SITE_CONFIG.contact.phoneDisplay}
                </a>
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}
                </a>
                <p className="text-[#6E7480] pt-1">Chennai &amp; Bengaluru, India</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

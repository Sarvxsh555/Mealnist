import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SEOHead } from "../components/SEOHead";
import { ProcessTimeline } from "../components/visuals/ProcessTimeline";
import { CTABanner } from "../components/CTABanner";
import { ABOUT_CONTENT, WHY_ONESASH } from "../data/about";
import { SITE_CONFIG } from "../data/siteConfig";

export function AboutPage() {
  return (
    <>
      <SEOHead
        title="About OneSash — Independent Software Engineering Studio | Chennai & Bengaluru"
        description="Learn how OneSash approaches custom software engineering, business systems, and maintainable architectures from Chennai and Bengaluru, India."
        path="/about"
      />

      <main className="bg-[#FAFAF7]">
        {/* Hero Header */}
        <section className="pt-14 pb-16 sm:pt-20 sm:pb-24 bg-[#0A0C10] text-[#FAFAF7] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#60A5FA] block">
              About OneSash
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.06] max-w-4xl">
              {ABOUT_CONTENT.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#B5BCC9] max-w-2xl leading-relaxed">
              {ABOUT_CONTENT.intro}
            </p>
          </div>
        </section>

        {/* Studio Narrative */}
        <section className="py-16 sm:py-24 border-b border-[#E2E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-[#1D4ED8] block">
                Studio Philosophy
              </span>
              <h2 className="text-3xl font-display font-semibold text-[#121418] leading-tight">
                An Engineering Partner—Not a Ticket Queue.
              </h2>
              <p className="text-sm text-[#525760] leading-relaxed">
                Every business problem has subtleties that packaged tools flatten out. We build software with direct technical accountability.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base text-[#121418] leading-relaxed">
              {ABOUT_CONTENT.story.map((paragraph, idx) => (
                <p key={idx} className={idx > 0 ? "text-[#525760]" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Core Engineering Principles */}
        <section className="py-16 sm:py-20 bg-[#F2F1EB] border-b border-[#E2E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#525760] block">
                How We Think
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#121418]">
                Three Principles Behind Every Codebase
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ABOUT_CONTENT.principles.map((p, idx) => (
                <div
                  key={p.title}
                  className="bg-white border border-[#E2E0D8] rounded-xl p-6 sm:p-8 space-y-3"
                >
                  <span className="font-mono text-xs text-[#1D4ED8] font-semibold block">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl font-display font-semibold text-[#121418]">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#525760] leading-relaxed">
                    {p.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Engineering Presence */}
        <section className="py-16 sm:py-20 border-b border-[#E2E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#1D4ED8] block">
                Presence
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#121418]">
                Rooted in Chennai &amp; Bengaluru
              </h2>
              <p className="text-sm text-[#525760] leading-relaxed">
                We collaborate across Tamil Nadu, Karnataka, and remotely with teams elsewhere in India and worldwide.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SITE_CONFIG.locations.map((loc) => (
                <div
                  key={loc.city}
                  className="bg-white border border-[#E2E0D8] rounded-xl p-6 space-y-3"
                >
                  <div className="flex items-center gap-2 text-[#121418]">
                    <MapPin className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                    <h3 className="font-display font-semibold text-lg">
                      {loc.displayCity}
                    </h3>
                  </div>
                  <p className="font-mono text-xs text-[#525760]">
                    {loc.region}, {loc.country}
                  </p>
                  <p className="text-sm text-[#525760] leading-relaxed">
                    {loc.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Engineering Process Preview */}
        <section className="py-16 sm:py-20 bg-[#F2F1EB] border-b border-[#E2E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[#525760] block">
                  Engineering Journey
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#121418]">
                  How Ideas Become Maintainable Systems
                </h2>
              </div>
              <Link
                to="/process"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#121418] transition-colors"
              >
                <span>Open Full Process Page</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <ProcessTimeline compact />
          </div>
        </section>

        {/* Why OneSash Summary */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#121418]">
              What Clients Can Expect From Working With Us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_ONESASH.map((item) => (
                <div
                  key={item.code}
                  className="p-6 bg-white border border-[#E2E0D8] rounded-xl space-y-2"
                >
                  <span className="font-mono text-xs text-[#1D4ED8] font-semibold">
                    {item.code}
                  </span>
                  <h3 className="font-display font-semibold text-base text-[#121418]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#525760] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTABanner />
      </main>
    </>
  );
}

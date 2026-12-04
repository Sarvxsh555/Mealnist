import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SEOHead } from "../components/SEOHead";
import { ProcessTimeline } from "../components/visuals/ProcessTimeline";
import { CTABanner } from "../components/CTABanner";
import { PROCESS_STAGES } from "../data/process";

export function ProcessPage() {
  return (
    <>
      <SEOHead
        title="Our Engineering Process | OneSash — Discover to Support"
        description="Explore OneSash's seven-stage software engineering process: Discover, Define, Design, Engineer, Validate, Launch, and Ongoing Support."
        path="/process"
      />

      <main className="bg-[#FAFAF7]">
        <section className="pt-14 pb-16 sm:pt-20 sm:pb-20 bg-[#0A0C10] text-[#FAFAF7] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#60A5FA] block">
              Engineering Process // 01 — 07
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.06] max-w-4xl">
              Structured Delivery From Discovery Through Support.
            </h1>
            <p className="text-base sm:text-lg text-[#B5BCC9] max-w-2xl leading-relaxed">
              Clear milestones, direct engineer communication, and transparent reviews keep projects predictable—without promising artificial timelines before understanding scope.
            </p>
          </div>
        </section>

        {/* Interactive Stage Switcher */}
        <section className="py-16 sm:py-20 bg-[#F2F1EB] border-b border-[#E2E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#525760] block">
                Interactive Timeline
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#121418]">
                Step Through Each Stage
              </h2>
            </div>
            <ProcessTimeline />
          </div>
        </section>

        {/* Complete Vertical Blueprint Sequence */}
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E0D8]">
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#121418]">
                Full Seven-Stage Breakdown
              </h2>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#121418] transition-colors"
              >
                <span>Begin Stage 01 Discovery</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="space-y-6">
              {PROCESS_STAGES.map((stage) => (
                <article
                  key={stage.id}
                  id={stage.id}
                  className="bg-white border border-[#E2E0D8] rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-2 flex items-center gap-3">
                    <span className="font-mono text-2xl font-semibold text-[#1D4ED8]">
                      {stage.number}
                    </span>
                    <span className="font-display text-xl font-semibold text-[#121418]">
                      {stage.title}
                    </span>
                  </div>

                  <div className="lg:col-span-6 space-y-2">
                    <h3 className="font-display font-medium text-lg text-[#121418]">
                      {stage.summary}
                    </h3>
                    <p className="text-sm text-[#525760] leading-relaxed">
                      {stage.description}
                    </p>
                  </div>

                  <div className="lg:col-span-4 bg-[#FAFAF7] border border-[#E2E0D8] rounded-lg p-4 space-y-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#525760] block">
                      Key Outputs
                    </span>
                    <ul className="space-y-1.5 text-xs text-[#121418]">
                      {stage.keyOutputs.map((out) => (
                        <li key={out} className="flex items-start gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] mt-1.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CTABanner
          headline="Ready to Start With Stage 01 — Discovery?"
          description="Share what you are building and we will arrange a focused technical conversation."
        />
      </main>
    </>
  );
}

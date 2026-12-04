import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SEOHead } from "../components/SEOHead";
import { SolutionDiagram } from "../components/visuals/SolutionDiagram";
import { CTABanner } from "../components/CTABanner";
import { SOLUTIONS_DATA } from "../data/solutions";

export function SolutionsPage() {
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleSolutions =
    selectedId === "all"
      ? SOLUTIONS_DATA
      : SOLUTIONS_DATA.filter((item) => item.id === selectedId);

  return (
    <>
      <SEOHead
        title="Software Solutions & Business Capabilities | OneSash"
        description="Explore OneSash software solution capabilities across business management systems, operations portals, ERP-style platforms, CRM systems, finance dashboards, workflow automation, and data integrations."
        path="/solutions"
      />

      <main className="bg-[#FAFAF7]">
        {/* Header */}
        <section className="pt-14 pb-16 sm:pt-20 sm:pb-20 bg-[#0A0C10] text-[#FAFAF7] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#60A5FA] block">
              Solution Blueprints // Capabilities
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.06] max-w-4xl">
              Practical Software Architectures for Everyday Business Bottlenecks.
            </h1>
            <p className="text-base sm:text-lg text-[#B5BCC9] max-w-2xl leading-relaxed">
              Each capability below illustrates how OneSash engineers digital systems to solve recurring operational challenges. Delivered client systems are documented separately under{" "}
              <Link to="/work" className="text-[#60A5FA] underline hover:text-white">
                Our Work
              </Link>
              .
            </p>

            {/* Interactive Category Filter */}
            <div className="pt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedId("all")}
                className={`px-3.5 py-2 rounded-md text-xs font-mono cursor-pointer transition-colors border ${
                  selectedId === "all"
                    ? "bg-[#3B82F6] border-[#3B82F6] text-white"
                    : "bg-white/5 border-white/15 text-[#D1D5DB] hover:border-white/35"
                }`}
              >
                All Capabilities ({SOLUTIONS_DATA.length})
              </button>
              {SOLUTIONS_DATA.map((sol) => (
                <button
                  key={sol.id}
                  type="button"
                  onClick={() => setSelectedId(sol.id)}
                  className={`px-3 py-2 rounded-md text-xs font-mono cursor-pointer transition-colors border ${
                    selectedId === sol.id
                      ? "bg-[#3B82F6] border-[#3B82F6] text-white"
                      : "bg-white/5 border-white/15 text-[#D1D5DB] hover:border-white/35"
                  }`}
                >
                  {sol.code} · {sol.title}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Solution Capability Entries */}
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {visibleSolutions.map((solution) => (
              <article
                key={solution.id}
                id={solution.id}
                className="scroll-mt-24 bg-white border border-[#E2E0D8] rounded-2xl p-6 sm:p-10 space-y-8"
              >
                <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-6 border-b border-[#E2E0D8] gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs text-[#1D4ED8] font-semibold">
                        {solution.code}
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-[#F2F1EB] border border-[#E2E0D8] font-mono text-[11px] text-[#525760]">
                        {solution.categoryTag}
                      </span>
                      <span className="font-mono text-[11px] text-[#525760]">
                        Solution Capability
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#121418]">
                      {solution.title}
                    </h2>
                    <p className="text-base text-[#525760]">{solution.headline}</p>
                  </div>

                  <Link
                    to="/contact"
                    state={{ preselectedService: solution.title }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#121418] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors shrink-0 self-start lg:self-auto"
                  >
                    <span>Discuss This Solution</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-6 space-y-5 text-sm">
                    <div>
                      <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#525760] mb-1.5">
                        The Business Challenge
                      </h3>
                      <p className="text-[#121418] leading-relaxed">
                        {solution.businessChallenge}
                      </p>
                    </div>

                    <div>
                      <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#1D4ED8] mb-1.5">
                        Proposed Digital Architecture
                      </h3>
                      <p className="text-[#525760] leading-relaxed">
                        {solution.proposedSolution}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div className="p-4 rounded-xl bg-[#FAFAF7] border border-[#E2E0D8] space-y-1.5">
                        <h4 className="font-mono text-[10px] uppercase tracking-wider text-[#525760]">
                          Daily Operations Support
                        </h4>
                        <p className="text-xs text-[#121418] leading-relaxed">
                          {solution.dailyOperationsSupport}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-[#F2F1EB] border border-[#E2E0D8] space-y-1.5">
                        <h4 className="font-mono text-[10px] uppercase tracking-wider text-[#525760]">
                          Why Build Custom
                        </h4>
                        <p className="text-xs text-[#121418] leading-relaxed">
                          {solution.whyCustomBuilt}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-5">
                    <SolutionDiagram
                      code={solution.code}
                      nodes={solution.diagramNodes}
                    />

                    <div className="p-5 rounded-xl bg-[#FAFAF7] border border-[#E2E0D8] space-y-3">
                      <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#525760]">
                        Core System Features
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#121418]">
                        {solution.importantFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] mt-1.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex justify-end">
                      <Link
                        to={`/services/${solution.relatedServiceSlug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#121418] transition-colors"
                      >
                        <span>Inspect Underlying Engineering Service</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <CTABanner
          headline="Planning a Custom Platform or Portal?"
          description="Share your operational challenge and we will help map out a clean, phased system architecture."
        />
      </main>
    </>
  );
}

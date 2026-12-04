import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SEOHead } from "../components/SEOHead";
import { ProjectSystemPreview } from "../components/visuals/ProjectSystemPreview";
import { CTABanner } from "../components/CTABanner";
import { WORK_ENTRIES } from "../data/work";

const FILTERS = [
  "All",
  "Verified Systems",
  "Custom Software",
  "Web & Real-Time",
  "Process Automation",
  "Capability Concepts",
] as const;

export function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>("All");

  const filteredEntries = WORK_ENTRIES.filter((entry) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Verified Systems") return entry.kind === "verified-system";
    if (activeFilter === "Capability Concepts") return entry.kind === "capability-concept";
    return entry.category === activeFilter;
  });

  return (
    <>
      <SEOHead
        title="Our Work & System Portfolio | OneSash — Chennai & Bengaluru"
        description="Explore verified software systems engineered by OneSash—including Apar Crown, Law Throne, QR Food Processing System, and PG Management System—plus architecture capability demonstrations."
        path="/work"
      />

      <main className="bg-[#FAFAF7]">
        {/* Header */}
        <section className="pt-14 pb-14 sm:pt-20 sm:pb-16 bg-[#0A0C10] text-[#FAFAF7] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#60A5FA] block">
              Project Archive &amp; Systems
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.06] max-w-4xl">
              Software Built for Daily Operations.
            </h1>
            <p className="text-base sm:text-lg text-[#B5BCC9] max-w-2xl leading-relaxed">
              Every verified system below presents the real operational problem, architecture, and verified stack. Concept capability models are clearly separated and labeled so nothing is overstated.
            </p>

            {/* Filter Controls */}
            <div className="pt-4 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 rounded-md text-xs font-mono cursor-pointer transition-colors border ${
                      active
                        ? "bg-[#3B82F6] border-[#3B82F6] text-white"
                        : "bg-white/5 border-white/15 text-[#D1D5DB] hover:border-white/35"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Entries Archive */}
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {filteredEntries.map((entry) => {
              const isConcept = entry.kind === "capability-concept";
              return (
                <article
                  key={entry.id}
                  id={entry.id}
                  className={`scroll-mt-24 rounded-2xl border p-6 sm:p-10 space-y-8 ${
                    isConcept
                      ? "bg-[#F2F1EB] border-[#E2E0D8]"
                      : "bg-white border-[#E2E0D8]"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-[#E2E0D8] gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded font-mono text-[11px] font-medium ${
                            isConcept
                              ? "bg-[#1D4ED8]/10 text-[#1D4ED8] border border-[#1D4ED8]/30"
                              : entry.status === "Active Deployment"
                              ? "bg-[#121418] text-white"
                              : "bg-[#F2F1EB] text-[#121418] border border-[#E2E0D8]"
                          }`}
                        >
                          {entry.status}
                        </span>
                        <span className="font-mono text-xs text-[#525760]">
                          {entry.category}
                        </span>
                        <span className="font-mono text-xs text-[#6E7480]">
                          · {entry.year}
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#121418]">
                        {entry.name}
                      </h2>
                      <p className="text-sm text-[#525760]">
                        {entry.subtitle} · {entry.clientType}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        to={`/work/${entry.slug}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#121418] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors"
                      >
                        <span>Open Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    <div className="lg:col-span-5 space-y-5">
                      <p className="text-sm sm:text-base text-[#121418] leading-relaxed">
                        {entry.summary}
                      </p>

                      <div>
                        <h3 className="font-mono text-[10px] uppercase tracking-wider text-[#525760] mb-1">
                          Challenge Addressed
                        </h3>
                        <p className="text-xs sm:text-sm text-[#525760] leading-relaxed">
                          {entry.businessProblem}
                        </p>
                      </div>

                      <div>
                        <h3 className="font-mono text-[10px] uppercase tracking-wider text-[#525760] mb-2">
                          Key Capabilities
                        </h3>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-[#121418]">
                          {entry.keyFeatures.slice(0, 4).map((feat) => (
                            <li key={feat} className="flex items-start gap-2">
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] mt-1.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {entry.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded bg-[#FAFAF7] border border-[#E2E0D8] font-mono text-[11px] text-[#121418]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <ProjectSystemPreview type={entry.previewType} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <CTABanner
          headline="Building Something Comparable for Your Operations?"
          description="Tell us which workflow is slowing your team down and let's explore the cleanest technical approach."
        />
      </main>
    </>
  );
}

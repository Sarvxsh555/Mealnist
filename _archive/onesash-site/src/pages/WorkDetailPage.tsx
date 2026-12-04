import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SEOHead } from "../components/SEOHead";
import { ProjectSystemPreview } from "../components/visuals/ProjectSystemPreview";
import { CTABanner } from "../components/CTABanner";
import { WORK_ENTRIES, getWorkBySlug } from "../data/work";
import { NotFoundPage } from "./NotFoundPage";

export function WorkDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const entry = getWorkBySlug(slug);

  if (!entry) {
    return <NotFoundPage />;
  }

  const isConcept = entry.kind === "capability-concept";
  const related = WORK_ENTRIES.filter((item) => item.slug !== entry.slug).slice(0, 3);

  return (
    <>
      <SEOHead
        title={`${entry.name} — ${entry.subtitle} | OneSash`}
        description={entry.summary}
        path={`/work/${entry.slug}`}
      />

      <main className="bg-[#FAFAF7]">
        {/* Header */}
        <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 bg-[#0A0C10] text-[#FAFAF7] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Our Work</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`px-2.5 py-0.5 rounded font-mono text-[11px] font-medium ${
                  isConcept
                    ? "bg-[#3B82F6]/20 text-[#93C5FD] border border-[#60A5FA]/40"
                    : "bg-[#3B82F6] text-white"
                }`}
              >
                {entry.status}
              </span>
              <span className="font-mono text-xs text-[#94A3B8]">
                {entry.category}
              </span>
              <span className="font-mono text-xs text-[#94A3B8]">
                · {entry.year}
              </span>
            </div>

            <div className="max-w-4xl space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.06]">
                {entry.name}
              </h1>
              <p className="text-lg sm:text-xl text-[#B5BCC9]">
                {entry.subtitle} — {entry.clientType}
              </p>
            </div>

            {isConcept && (
              <p className="max-w-3xl text-xs font-mono text-[#93C5FD] bg-[#1D4ED8]/15 border border-[#3B82F6]/40 rounded-lg px-4 py-3">
                Note: This entry is an engineering capability demonstration showing how OneSash structures systems in this domain—it is not presented as a delivered client engagement.
              </p>
            )}
          </div>
        </section>

        {/* Preview & Details */}
        <section className="py-16 sm:py-24 border-b border-[#E2E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <h2 className="font-mono text-xs uppercase tracking-wider text-[#525760]">
                    System Overview
                  </h2>
                  <p className="text-base text-[#121418] leading-relaxed">
                    {entry.summary}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white border border-[#E2E0D8] space-y-2">
                  <h2 className="font-mono text-xs uppercase tracking-wider text-[#525760]">
                    Problem Addressed
                  </h2>
                  <p className="text-sm text-[#121418] leading-relaxed">
                    {entry.businessProblem}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white border border-[#E2E0D8] space-y-2">
                  <h2 className="font-mono text-xs uppercase tracking-wider text-[#1D4ED8]">
                    Engineered Solution
                  </h2>
                  <p className="text-sm text-[#525760] leading-relaxed">
                    {entry.solution}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <ProjectSystemPreview type={entry.previewType} />

                <div className="bg-white border border-[#E2E0D8] rounded-xl p-6 space-y-4">
                  <h2 className="font-mono text-xs uppercase tracking-wider text-[#525760]">
                    Architecture Highlights
                  </h2>
                  <ul className="space-y-2.5 text-sm text-[#121418]">
                    {entry.architectureHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Deliverables, Features & Tech Stack */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border border-[#E2E0D8] rounded-xl p-6 space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#525760]">
                  Key Functional Modules
                </h2>
                <ul className="space-y-2 text-sm text-[#121418]">
                  {entry.keyFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#121418] mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-[#E2E0D8] rounded-xl p-6 space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#525760]">
                  System Deliverables
                </h2>
                <ul className="space-y-2 text-sm text-[#121418]">
                  {entry.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-[#E2E0D8] rounded-xl p-6 space-y-4">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#525760]">
                  Verified Technology Stack
                </h2>
                <div className="flex flex-wrap gap-2">
                  {entry.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded bg-[#FAFAF7] border border-[#E2E0D8] font-mono text-xs text-[#121418]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="pt-4 border-t border-[#E2E0D8]">
                  <Link
                    to="/contact"
                    state={{ preselectedService: entry.category }}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-[#121418] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors"
                  >
                    <span>Discuss a Similar System</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Systems */}
        <section className="py-16 bg-[#F2F1EB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#525760]">
              More From OneSash Archive
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/work/${item.slug}`}
                  className="p-5 rounded-xl bg-white border border-[#E2E0D8] hover:border-[#1D4ED8] transition-colors space-y-2 group"
                >
                  <span className="font-mono text-[11px] text-[#1D4ED8] block">
                    {item.status}
                  </span>
                  <h3 className="font-display font-semibold text-lg text-[#121418] group-hover:text-[#1D4ED8] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#525760]">{item.subtitle}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTABanner />
      </main>
    </>
  );
}

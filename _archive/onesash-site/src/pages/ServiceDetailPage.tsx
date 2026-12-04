import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SEOHead } from "../components/SEOHead";
import { CTABanner } from "../components/CTABanner";
import { SERVICES_DATA, getServiceBySlug } from "../data/services";
import { NotFoundPage } from "./NotFoundPage";

export function ServiceDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const otherServices = SERVICES_DATA.filter((item) => item.id !== service.id);

  return (
    <>
      <SEOHead
        title={`${service.title} | OneSash Engineering Services`}
        description={service.summary}
        path={`/services/${service.slug}`}
      />

      <main className="bg-[#FAFAF7]">
        {/* Hero Header */}
        <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 bg-[#0A0C10] text-[#FAFAF7] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Engineering Services</span>
            </Link>

            <div className="max-w-4xl space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-[#60A5FA] block">
                Service {service.code} // OneSash Capability
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.06]">
                {service.title}
              </h1>
              <p className="text-base sm:text-xl text-[#B5BCC9] leading-relaxed max-w-2xl">
                {service.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/contact"
                state={{ preselectedService: service.title }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#3B82F6] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors"
              >
                <span>{service.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/work"
                className="px-5 py-3.5 rounded-md border border-white/20 text-sm font-medium text-[#FAFAF7] hover:bg-white/10 transition-colors"
              >
                Explore Related Systems
              </Link>
            </div>
          </div>
        </section>

        {/* Deep Capability Breakdown */}
        <section className="py-16 sm:py-24 border-b border-[#E2E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#121418]">
                  What It Means For Your Business
                </h2>
                <p className="text-base text-[#525760] leading-relaxed">
                  {service.whatItMeans}
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-display font-semibold text-[#121418]">
                  Business Problems Addressed
                </h2>
                <ul className="space-y-3">
                  {service.businessProblems.map((problem) => (
                    <li
                      key={problem}
                      className="p-4 rounded-xl bg-white border border-[#E2E0D8] flex items-start gap-3 text-sm text-[#121418]"
                    >
                      <span
                        className="w-2 h-2 rounded-full bg-[#1D4ED8] mt-1.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{problem}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-display font-semibold text-[#121418]">
                  How OneSash Engineers It
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {service.approachSteps.map((step, i) => (
                    <div
                      key={step.phase}
                      className="p-5 rounded-xl bg-white border border-[#E2E0D8] space-y-2"
                    >
                      <span className="font-mono text-xs text-[#1D4ED8] font-semibold">
                        0{i + 1}
                      </span>
                      <h3 className="font-display font-semibold text-base text-[#121418]">
                        {step.phase}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#525760] leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E2E0D8] rounded-2xl p-6 sm:p-8 space-y-5">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#1D4ED8] font-semibold">
                  What Can Be Built
                </h2>
                <ul className="space-y-3 text-sm text-[#121418]">
                  {service.whatCanBeBuilt.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#121418] mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-5 border-t border-[#E2E0D8] space-y-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#525760] block">
                    Verified Technologies Used
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {service.verifiedTechnologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded bg-[#FAFAF7] border border-[#E2E0D8] font-mono text-xs text-[#121418]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-[#F2F1EB] border border-[#E2E0D8] rounded-2xl p-6 sm:p-8 space-y-4">
                <span className="font-mono text-xs uppercase tracking-wider text-[#525760] block">
                  Capability Examples
                </span>
                <div className="space-y-3">
                  {service.capabilityExamples.map((ex) => (
                    <div
                      key={ex.title}
                      className="p-4 rounded-xl bg-white border border-[#E2E0D8] space-y-2"
                    >
                      <h3 className="font-display font-semibold text-sm text-[#121418]">
                        {ex.title}
                      </h3>
                      <p className="text-xs text-[#525760]">{ex.context}</p>
                      {ex.referenceProjectSlug && (
                        <Link
                          to={`/work/${ex.referenceProjectSlug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:text-[#121418] transition-colors"
                        >
                          <span>Inspect System Reference</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Cross-Navigation to Other Services */}
        <section className="py-16 bg-[#F2F1EB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#525760]">
              Other Engineering Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherServices.map((item) => (
                <Link
                  key={item.id}
                  to={`/services/${item.slug}`}
                  className="p-5 rounded-xl bg-white border border-[#E2E0D8] hover:border-[#1D4ED8] transition-colors space-y-2 group"
                >
                  <span className="font-mono text-xs text-[#1D4ED8]">
                    {item.code}
                  </span>
                  <h3 className="font-display font-semibold text-base text-[#121418] group-hover:text-[#1D4ED8] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#525760] line-clamp-2">
                    {item.summary}
                  </p>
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

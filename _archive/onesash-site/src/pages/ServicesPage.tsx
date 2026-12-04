import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SEOHead } from "../components/SEOHead";
import { SystemSchematic } from "../components/visuals/SystemSchematic";
import { CTABanner } from "../components/CTABanner";
import { SERVICES_DATA } from "../data/services";

export function ServicesPage() {
  return (
    <>
      <SEOHead
        title="Software Engineering Services | OneSash — Chennai & Bengaluru"
        description="Explore OneSash software engineering services: Custom Software Development, Web Applications (React & TypeScript), Mobile App Development (iOS & Android), Business Automation, Cloud Infrastructure, and Software Maintenance."
        path="/services"
      />

      <main className="bg-[#FAFAF7]">
        {/* Header */}
        <section className="pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[#E2E0D8] bg-[#0A0C10] text-[#FAFAF7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#60A5FA] block">
              Engineering Services
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.06] max-w-4xl">
              Software Built Around Real Operational Problems.
            </h1>
            <p className="text-base sm:text-lg text-[#B5BCC9] max-w-2xl leading-relaxed">
              From bespoke internal platforms and responsive React &amp; TypeScript applications to mobile tools, workflow automation, cloud infrastructure, and long-term maintenance.
            </p>

            <div className="pt-4 flex flex-wrap gap-2">
              {SERVICES_DATA.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.slug}`}
                  className="px-3.5 py-2 rounded-md border border-white/15 bg-white/5 text-xs font-mono text-[#D1D5DB] hover:border-[#60A5FA] hover:text-white transition-colors"
                >
                  {service.code} · {service.shortTitle}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Connected System Architecture */}
        <section className="py-16 sm:py-20 border-b border-[#E2E0D8] bg-[#F2F1EB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#525760] block">
                Connected Stack
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#121418]">
                How Every Discipline Connects Into One Cohesive System
              </h2>
            </div>
            <SystemSchematic />
          </div>
        </section>

        {/* Detailed Service Sections */}
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {SERVICES_DATA.map((service) => (
              <article
                key={service.id}
                id={service.slug}
                className="scroll-mt-24 bg-white border border-[#E2E0D8] rounded-2xl p-6 sm:p-10 space-y-8"
              >
                <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-6 border-b border-[#E2E0D8] gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#1D4ED8] font-semibold block">
                      Service {service.code} // {service.shortTitle}
                    </span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-semibold text-[#121418]">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#525760]">
                      {service.tagline}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#121418] text-xs font-semibold text-[#121418] hover:bg-[#121418] hover:text-white transition-colors"
                    >
                      <span>Dedicated Service Page</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/contact"
                      className="px-4 py-2.5 rounded-md bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-[#1E40AF] transition-colors"
                    >
                      {service.ctaLabel}
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                  <div className="lg:col-span-6 space-y-6">
                    <div className="space-y-2">
                      <h3 className="font-mono text-xs uppercase tracking-wider text-[#525760]">
                        What This Service Means
                      </h3>
                      <p className="text-sm sm:text-base text-[#121418] leading-relaxed">
                        {service.whatItMeans}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="font-mono text-xs uppercase tracking-wider text-[#525760]">
                        Business Problems It Addresses
                      </h3>
                      <ul className="space-y-2 text-sm text-[#525760]">
                        {service.businessProblems.map((prob) => (
                          <li key={prob} className="flex items-start gap-2.5">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#121418] mt-2 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{prob}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-6">
                    <div className="p-5 rounded-xl bg-[#FAFAF7] border border-[#E2E0D8] space-y-3">
                      <h3 className="font-mono text-xs uppercase tracking-wider text-[#1D4ED8] font-semibold">
                        What Can Be Built
                      </h3>
                      <ul className="space-y-2 text-sm text-[#121418]">
                        {service.whatCanBeBuilt.map((item) => (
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

                    <div className="space-y-3">
                      <h3 className="font-mono text-xs uppercase tracking-wider text-[#525760]">
                        How OneSash Approaches It
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {service.approachSteps.map((step) => (
                          <div
                            key={step.phase}
                            className="p-3.5 rounded-lg border border-[#E2E0D8] bg-white space-y-1"
                          >
                            <span className="font-display font-semibold text-xs text-[#121418] block">
                              {step.phase}
                            </span>
                            <p className="text-xs text-[#525760] leading-relaxed">
                              {step.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E0D8]">
                      <div className="flex flex-wrap gap-1.5">
                        {service.verifiedTechnologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-[#F2F1EB] border border-[#E2E0D8] font-mono text-[11px] text-[#121418]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Relevant Capability Examples */}
                <div className="pt-6 border-t border-[#E2E0D8] grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.capabilityExamples.map((ex) => (
                    <div
                      key={ex.title}
                      className="p-4 rounded-xl bg-[#F2F1EB]/70 border border-[#E2E0D8] flex items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#525760] block">
                          Relevant Capability Example
                        </span>
                        <p className="font-display font-semibold text-sm text-[#121418]">
                          {ex.title}
                        </p>
                        <p className="text-xs text-[#525760]">{ex.context}</p>
                      </div>
                      {ex.referenceProjectSlug && (
                        <Link
                          to={`/work/${ex.referenceProjectSlug}`}
                          className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#E2E0D8] bg-white text-xs font-semibold text-[#121418] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
                        >
                          <span>Inspect</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <CTABanner
          headline="Need Help Scoping the Right Technical Stack?"
          description="Tell us what operational problem you are solving and our engineers will recommend a practical architecture."
        />
      </main>
    </>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { SEOHead } from "../components/SEOHead";
import { HeroSection } from "../components/InteractiveHero/HeroSection";
import { SystemSchematic } from "../components/visuals/SystemSchematic";
import { ProcessTimeline } from "../components/visuals/ProcessTimeline";
import { ProjectSystemPreview } from "../components/visuals/ProjectSystemPreview";
import { CTABanner } from "../components/CTABanner";
import { SERVICES_DATA } from "../data/services";
import { WORK_ENTRIES } from "../data/work";
import { WHY_ONESASH } from "../data/about";

const FEATURED_CAPABILITIES = [
  {
    code: "C-01",
    title: "Custom Operations Portals",
    detail:
      "Unified administrative workspaces tailored to branch roles, approval trees, and multi-department rules.",
    link: "/solutions#business-management",
  },
  {
    code: "C-02",
    title: "Business & Financial Dashboards",
    detail:
      "Clear daily visibility across billing cycles, receivables, expense categories, and operational logs.",
    link: "/solutions#finance-reporting",
  },
  {
    code: "C-03",
    title: "Workflow Management Systems",
    detail:
      "Structured ticketing, case lifecycles, dispatch queues, and escalation pipelines replacing ad-hoc chat.",
    link: "/solutions#operations-project",
  },
  {
    code: "C-04",
    title: "React & TypeScript Web Applications",
    detail:
      "Fast, type-safe browser applications and client portals engineered for responsive daily reliability.",
    link: "/services/web-development",
  },
  {
    code: "C-05",
    title: "iOS & Android Mobile Platforms",
    detail:
      "Mobile-first apps built for field operations and end customers with offline-capable sync and push alerts.",
    link: "/services/mobile-app-development",
  },
  {
    code: "C-06",
    title: "Automated Business Processes",
    detail:
      "Event-driven invoice generation, messaging hooks, PDF workflows, and deterministic document parsing.",
    link: "/services/business-automation",
  },
  {
    code: "C-07",
    title: "Cloud-Connected Infrastructure",
    detail:
      "Containerized environments, automated release pipelines, managed PostgreSQL backups, and security hygiene.",
    link: "/services/cloud-infrastructure",
  },
];

export function HomePage() {
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);
  const featuredWork = WORK_ENTRIES.filter((item) => item.featuredOnHome);
  const activeService = SERVICES_DATA[selectedServiceIndex];

  return (
    <>
      <SEOHead
        title="OneSash — Custom Software Engineering, Web Apps & Business Automation | Chennai & Bengaluru"
        description="OneSash is an independent custom software engineering studio in Chennai and Bengaluru, India. We build bespoke business portals, React & TypeScript web applications, mobile platforms, automation, and cloud systems."
        path="/"
        schema={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What does OneSash specialize in?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "OneSash engineers custom software systems, bespoke operations portals, React and TypeScript web applications, iOS and Android mobile apps, business process automation, and cloud infrastructure.",
              },
            },
            {
              "@type": "Question",
              name: "Where is OneSash located?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "OneSash operates from Chennai and Bengaluru (Bangalore), India, partnering directly with businesses in India and internationally.",
              },
            },
          ],
        }}
      />

      <main>
        {/* 2. Signature Interactive Particle Hero */}
        <HeroSection />

        {/* 3. Brand Introduction */}
        <section className="bg-[#FAFAF7] py-20 sm:py-28 border-b border-[#E2E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-6 space-y-4">
                <span className="font-mono text-xs uppercase tracking-widest text-[#1D4ED8] block">
                  About OneSash
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold tracking-tight text-[#121418] leading-[1.08]">
                  Engineering Digital Experiences That Move Businesses Forward.
                </h2>
              </div>

              <div className="lg:col-span-6 space-y-5 text-base sm:text-lg text-[#525760] leading-relaxed">
                <p className="text-[#121418] font-medium">
                  OneSash combines software engineering, thoughtful interface design, and grounded operational understanding to build technology businesses genuinely rely on every day.
                </p>
                <p>
                  Operating out of Chennai and Bengaluru, India, we work directly with founders and operational teams to replace disconnected spreadsheets and rigid software workarounds with clean, maintainable platforms owned by your company.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-6 text-sm font-medium">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 text-[#121418] hover:text-[#1D4ED8] transition-colors"
                  >
                    <span>Explore our studio philosophy</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/process"
                    className="inline-flex items-center gap-1.5 text-[#525760] hover:text-[#121418] transition-colors"
                  >
                    <span>See how we work</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Services Overview + Interactive Selection */}
        <section className="bg-[#F2F1EB] py-20 sm:py-28 border-b border-[#E2E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E2E0D8]">
              <div className="space-y-3 max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-widest text-[#525760] block">
                  Engineering Disciplines
                </span>
                <h2 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-[#121418]">
                  Focused Capabilities From Architecture to Ongoing Care
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#121418] text-[#FAFAF7] text-xs font-semibold hover:bg-[#1D4ED8] transition-colors shrink-0 self-start md:self-auto"
              >
                <span>View All Services</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Interactive Service Directory */}
              <div className="lg:col-span-5 divide-y divide-[#E2E0D8] border-y border-[#E2E0D8]">
                {SERVICES_DATA.map((service, idx) => {
                  const selected = idx === selectedServiceIndex;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setSelectedServiceIndex(idx)}
                      aria-pressed={selected}
                      className={`w-full text-left py-4 px-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        selected
                          ? "bg-white text-[#121418]"
                          : "hover:bg-white/60 text-[#525760]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`font-mono text-xs shrink-0 ${
                            selected ? "text-[#1D4ED8] font-semibold" : "text-[#6E7480]"
                          }`}
                        >
                          {service.code}
                        </span>
                        <span className="font-display font-medium text-base text-[#121418] truncate">
                          {service.title}
                        </span>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          selected ? "text-[#1D4ED8] translate-x-0.5" : "text-[#94A3B8]"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active Service Spotlight */}
              <div className="lg:col-span-7 bg-white border border-[#E2E0D8] rounded-xl p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#1D4ED8] font-semibold">
                    {activeService.code} // {activeService.shortTitle}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeService.verifiedTechnologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[#FAFAF7] border border-[#E2E0D8] font-mono text-[11px] text-[#525760]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-display font-semibold text-[#121418]">
                    {activeService.tagline}
                  </h3>
                  <p className="text-sm sm:text-base text-[#525760] leading-relaxed">
                    {activeService.whatItMeans}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#525760] block">
                    What Can Be Built
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#121418]">
                    {activeService.whatCanBeBuilt.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 bg-[#FAFAF7] border border-[#E2E0D8] rounded-lg p-3"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] mt-1.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="leading-snug text-xs sm:text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E2E0D8] flex flex-wrap items-center justify-between gap-4">
                  <Link
                    to={`/services/${activeService.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#121418] transition-colors"
                  >
                    <span>Explore {activeService.shortTitle} Details</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    className="px-4 py-2 rounded-md bg-[#121418] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors"
                  >
                    {activeService.ctaLabel}
                  </Link>
                </div>
              </div>
            </div>

            {/* Interactive Connected Architecture Preview */}
            <div className="pt-4">
              <SystemSchematic dark />
            </div>
          </div>
        </section>

        {/* 5. Featured Capabilities (Honest Capability Index) */}
        <section className="bg-[#0A0C10] text-[#FAFAF7] py-20 sm:py-28 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-3">
                <span className="font-mono text-xs uppercase tracking-widest text-[#60A5FA] block">
                  System Capabilities
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold tracking-tight leading-[1.08]">
                  Types of Digital Systems We Can Build for Your Team
                </h2>
              </div>
              <div className="lg:col-span-5 space-y-3">
                <p className="text-sm sm:text-base text-[#A1A8B5] leading-relaxed">
                  Below are core system architectures we are equipped to design and engineer around your operational model. Inspect delivered work separately in our portfolio below.
                </p>
                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#60A5FA] hover:text-white transition-colors"
                >
                  <span>Explore all 8 solution architectures</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {FEATURED_CAPABILITIES.map((cap) => (
                <Link
                  key={cap.code}
                  to={cap.link}
                  className="group py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center hover:bg-white/[0.03] px-3 -mx-3 rounded-lg transition-colors"
                >
                  <div className="md:col-span-1 font-mono text-xs text-[#60A5FA]">
                    {cap.code}
                  </div>
                  <div className="md:col-span-4 font-display text-lg sm:text-xl font-medium text-[#FAFAF7] group-hover:text-[#93C5FD] transition-colors">
                    {cap.title}
                  </div>
                  <div className="md:col-span-6 text-sm text-[#A1A8B5]">
                    {cap.detail}
                  </div>
                  <div className="md:col-span-1 flex md:justify-end">
                    <ArrowUpRight
                      className="w-4 h-4 text-[#94A3B8] group-hover:text-[#60A5FA] transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Why OneSash */}
        <section className="bg-[#FAFAF7] py-20 sm:py-28 border-b border-[#E2E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#525760] block">
                Why Businesses Partner With Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-[#121418]">
                Practical Engineering Discipline Over Agency Noise
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E0D8]">
              {WHY_ONESASH.map((item) => (
                <div
                  key={item.code}
                  className="p-6 sm:p-8 border-r border-b border-[#E2E0D8] bg-white/70 space-y-3"
                >
                  <span className="font-mono text-xs text-[#1D4ED8] font-semibold block">
                    {item.code}
                  </span>
                  <h3 className="text-lg font-display font-semibold text-[#121418]">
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

        {/* 7. Our Process */}
        <section className="bg-[#F2F1EB] py-20 sm:py-28 border-b border-[#E2E0D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-widest text-[#525760] block">
                  How We Work
                </span>
                <h2 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-[#121418]">
                  From First Discovery Conversation to Production Support
                </h2>
              </div>
              <Link
                to="/process"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#121418] transition-colors shrink-0"
              >
                <span>Inspect Full 7-Stage Process</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <ProcessTimeline compact />
          </div>
        </section>

        {/* 8. Featured Verified Work */}
        <section className="bg-[#FAFAF7] py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E2E0D8]">
              <div className="space-y-3 max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-widest text-[#1D4ED8] block">
                  Verified Portfolio
                </span>
                <h2 className="text-3xl sm:text-4xl font-display font-semibold tracking-tight text-[#121418]">
                  Real Systems Engineered for Real Operations
                </h2>
                <p className="text-sm sm:text-base text-[#525760]">
                  Transparent case records of systems built by OneSash—no fabricated logos, invented statistics, or placeholder claims.
                </p>
              </div>
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#121418] text-xs font-semibold text-[#121418] hover:bg-[#121418] hover:text-white transition-colors shrink-0 self-start md:self-auto"
              >
                <span>Explore Full Portfolio</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="space-y-12">
              {featuredWork.map((project, index) => (
                <article
                  key={project.id}
                  className="bg-white border border-[#E2E0D8] rounded-2xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
                >
                  <div className="lg:col-span-5 space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-[#525760]">
                        0{index + 1}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded font-mono text-[11px] font-medium ${
                          project.status === "Active Deployment"
                            ? "bg-[#121418] text-white"
                            : "bg-[#1D4ED8]/10 text-[#1D4ED8]"
                        }`}
                      >
                        {project.status}
                      </span>
                      <span className="font-mono text-[11px] text-[#525760]">
                        {project.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl sm:text-3xl font-display font-semibold text-[#121418]">
                        {project.name}
                      </h3>
                      <p className="text-sm text-[#525760] mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#525760] block mb-1">
                          Operational Challenge
                        </span>
                        <p className="text-[#121418] leading-relaxed">
                          {project.businessProblem}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#525760] block mb-1">
                          Engineered Solution
                        </span>
                        <p className="text-[#525760] leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded bg-[#FAFAF7] border border-[#E2E0D8] font-mono text-[11px] text-[#121418]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#121418] transition-colors"
                      >
                        <span>Read System Case Study</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <ProjectSystemPreview type={project.previewType} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Final CTA */}
        <CTABanner />
      </main>
    </>
  );
}

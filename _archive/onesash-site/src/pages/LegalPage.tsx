import { Link } from "react-router-dom";
import { SEOHead } from "../components/SEOHead";
import { CTABanner } from "../components/CTABanner";
import {
  PRIVACY_SECTIONS,
  SECURITY_SECTIONS,
  TERMS_SECTIONS,
  type LegalSection,
} from "../data/about";

interface LegalPageProps {
  kind: "privacy" | "terms" | "security";
}

const META_BY_KIND: Record<
  LegalPageProps["kind"],
  {
    title: string;
    description: string;
    path: string;
    heading: string;
    subtitle: string;
    sections: LegalSection[];
  }
> = {
  privacy: {
    title: "Privacy Policy | OneSash",
    description:
      "How OneSash handles contact inquiries, business details, and optional brief attachments.",
    path: "/privacy",
    heading: "Privacy Policy",
    subtitle: "Last updated: December 2026 · OneSash",
    sections: PRIVACY_SECTIONS,
  },
  terms: {
    title: "Terms of Service | OneSash",
    description:
      "Terms of service and engagement governance for OneSash (https://www.onesash.co.in/).",
    path: "/terms",
    heading: "Terms of Service",
    subtitle: "Last updated: December 2026 · OneSash",
    sections: TERMS_SECTIONS,
  },
  security: {
    title: "Security & Engineering Standards | OneSash",
    description:
      "Overview of OneSash secure engineering practices, validation, access boundaries, and file-handling standards.",
    path: "/security",
    heading: "Security & Engineering Standards",
    subtitle: "Applied engineering hygiene across portals, APIs, and deployments",
    sections: SECURITY_SECTIONS,
  },
};

export function LegalPage({ kind }: LegalPageProps) {
  const doc = META_BY_KIND[kind];

  return (
    <>
      <SEOHead title={doc.title} description={doc.description} path={doc.path} />

      <main className="bg-[#FAFAF7]">
        <section className="pt-14 pb-12 sm:pt-20 sm:pb-16 bg-[#0A0C10] text-[#FAFAF7] border-b border-white/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#60A5FA] block">
              Governance &amp; Policies
            </span>
            <h1 className="text-3xl sm:text-5xl font-display font-semibold tracking-tight">
              {doc.heading}
            </h1>
            <p className="font-mono text-xs text-[#94A3B8]">{doc.subtitle}</p>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="bg-white border border-[#E2E0D8] rounded-2xl p-6 sm:p-10 space-y-8">
              {doc.sections.map((section) => (
                <div key={section.heading} className="space-y-3">
                  <h2 className="text-xl font-display font-semibold text-[#121418]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="text-sm sm:text-base text-[#525760] leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2 pt-1 text-sm text-[#121418]">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] mt-2 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#525760]">
              <Link to="/privacy" className="hover:text-[#121418] underline">
                Privacy Policy
              </Link>
              <span>·</span>
              <Link to="/terms" className="hover:text-[#121418] underline">
                Terms of Service
              </Link>
              <span>·</span>
              <Link to="/security" className="hover:text-[#121418] underline">
                Security Standards
              </Link>
            </div>
          </div>
        </section>

        <CTABanner />
      </main>
    </>
  );
}

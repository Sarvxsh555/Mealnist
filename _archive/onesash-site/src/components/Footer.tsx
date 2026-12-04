import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MessageSquare, Phone } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { SITE_CONFIG } from "../data/siteConfig";
import { SERVICES_DATA } from "../data/services";

export function Footer() {
  return (
    <footer className="bg-[#0A0C10] text-[#FAFAF7] border-t border-white/10 relative overflow-hidden">
      <div
        className="absolute inset-0 bg-drafting-grid-dark opacity-45 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top Architectural Identity Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center" aria-label="OneSash Home">
              <BrandMark variant="dark" size="lg" />
            </Link>
            <p className="text-sm text-[#A1A8B5] leading-relaxed max-w-md">
              {SITE_CONFIG.summary}
            </p>
            <p className="font-mono text-xs text-[#60A5FA] tracking-wide">
              {SITE_CONFIG.creativeConcept}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Navigation */}
            <div className="space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#A1A8B5]">
                Studio
              </h2>
              <ul className="space-y-2.5 text-sm">
                {SITE_CONFIG.navigation.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-[#D1D5DB] hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#A1A8B5]">
                Engineering
              </h2>
              <ul className="space-y-2.5 text-sm">
                {SERVICES_DATA.map((service) => (
                  <li key={service.id}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="text-[#D1D5DB] hover:text-white transition-colors"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Presence */}
            <div className="space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#A1A8B5]">
                Direct Channels
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="inline-flex items-center gap-2 text-[#D1D5DB] hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="inline-flex items-center gap-2 text-[#D1D5DB] hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#D1D5DB] hover:text-white transition-colors"
                  >
                    <MessageSquare
                      className="w-3.5 h-3.5 text-[#60A5FA] shrink-0"
                      aria-hidden="true"
                    />
                    <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
                  </a>
                </li>
              </ul>

              <div className="pt-2 border-t border-white/10 space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#6E7480]">
                  Locations
                </p>
                <p className="text-xs text-[#D1D5DB]">Chennai, Tamil Nadu, India</p>
                <p className="text-xs text-[#D1D5DB]">Bengaluru, Karnataka, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Governance & Verified Links */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#A1A8B5]">
          <p>{SITE_CONFIG.copyrightNotice}</p>

          <div className="flex flex-wrap items-center gap-5">
            {SITE_CONFIG.footerLegalLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {SITE_CONFIG.verifiedSocialLinks.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

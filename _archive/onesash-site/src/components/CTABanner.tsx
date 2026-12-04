import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "../data/siteConfig";

interface CTABannerProps {
  headline?: string;
  description?: string;
}

export function CTABanner({
  headline = "Have an Idea? Let's Engineer It.",
  description = "Share what you are planning—whether it is a new operational platform, bespoke portal, automation workflow, or stabilizing an existing product. You speak directly with engineers.",
}: CTABannerProps) {
  return (
    <section className="relative bg-[#11141B] text-[#FAFAF7] py-20 sm:py-24 border-t border-white/10 overflow-hidden">
      <img
        src="/lattice-field.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0A0C10]/95 via-[#0A0C10]/85 to-[#0A0C10]/70 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#60A5FA] block">
              Start a Conversation
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold tracking-tight text-[#FAFAF7] leading-[1.08] max-w-2xl">
              {headline}
            </h2>
            <p className="text-base text-[#A1A8B5] leading-relaxed max-w-xl">
              {description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row flex-wrap gap-3 lg:justify-end">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#3B82F6] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={SITE_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md border border-white/20 bg-white/5 text-[#FAFAF7] text-sm font-medium hover:bg-white/10 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>

            <a
              href={SITE_CONFIG.contact.emailHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md border border-white/20 bg-white/5 text-[#FAFAF7] text-sm font-medium hover:bg-white/10 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

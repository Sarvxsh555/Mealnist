import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SEOHead } from "../components/SEOHead";

export function NotFoundPage() {
  return (
    <>
      <SEOHead
        title="Page Not Found | OneSash"
        description="The requested page could not be located on OneSash."
        path="/404"
        noIndex
      />

      <main className="bg-[#0A0C10] text-[#FAFAF7] min-h-[70vh] flex items-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#60A5FA] block">
            HTTP 404 // Route Not Found
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-semibold tracking-tight">
            This coordinate does not map to a page.
          </h1>
          <p className="text-base text-[#A1A8B5] leading-relaxed">
            The route you requested may have moved or does not exist. Return to the main studio overview or explore our services and work.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#3B82F6] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return to Homepage</span>
            </Link>
            <Link
              to="/contact"
              className="px-5 py-3 rounded-md border border-white/20 text-sm font-medium text-[#FAFAF7] hover:bg-white/10 transition-colors"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}

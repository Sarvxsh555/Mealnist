import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";

const HomePage = lazy(() =>
  import("./pages/HomePage").then((m) => ({ default: m.HomePage }))
);
const ServicesPage = lazy(() =>
  import("./pages/ServicesPage").then((m) => ({ default: m.ServicesPage }))
);
const ServiceDetailPage = lazy(() =>
  import("./pages/ServiceDetailPage").then((m) => ({
    default: m.ServiceDetailPage,
  }))
);
const SolutionsPage = lazy(() =>
  import("./pages/SolutionsPage").then((m) => ({ default: m.SolutionsPage }))
);
const WorkPage = lazy(() =>
  import("./pages/WorkPage").then((m) => ({ default: m.WorkPage }))
);
const WorkDetailPage = lazy(() =>
  import("./pages/WorkDetailPage").then((m) => ({ default: m.WorkDetailPage }))
);
const AboutPage = lazy(() =>
  import("./pages/AboutPage").then((m) => ({ default: m.AboutPage }))
);
const ProcessPage = lazy(() =>
  import("./pages/ProcessPage").then((m) => ({ default: m.ProcessPage }))
);
const ContactPage = lazy(() =>
  import("./pages/ContactPage").then((m) => ({ default: m.ContactPage }))
);
const LegalPage = lazy(() =>
  import("./pages/LegalPage").then((m) => ({ default: m.LegalPage }))
);
const NotFoundPage = lazy(() =>
  import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage }))
);

function RouteLoadingFallback() {
  return (
    <div className="min-h-[60vh] bg-[#FAFAF7] flex items-center justify-center">
      <div className="font-mono text-xs uppercase tracking-widest text-[#525760]">
        Loading OneSash...
      </div>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />

            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<WorkDetailPage />} />
            {/* Redirect legacy portfolio URL cleanly */}
            <Route path="/portfolio" element={<Navigate to="/work" replace />} />

            <Route path="/about" element={<AboutPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/contact" element={<ContactPage />} />

            <Route path="/privacy" element={<LegalPage kind="privacy" />} />
            <Route path="/terms" element={<LegalPage kind="terms" />} />
            <Route path="/security" element={<LegalPage kind="security" />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}

export default App;

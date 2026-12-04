import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "./lib/cart";
import { initSmoothScroll } from "./lib/scroll";
import { useFinePointer, useReducedMotion } from "./lib/hooks";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Cursor } from "./components/Cursor";
import { ScrollProgress } from "./components/ScrollProgress";
import { CartDrawer } from "./components/shop/CartDrawer";
import { HomePage } from "./pages/HomePage";

const InfoPage = lazy(() => import("./pages/InfoPage").then((m) => ({ default: m.InfoPage })));
const CreditsPage = lazy(() => import("./pages/CreditsPage").then((m) => ({ default: m.CreditsPage })));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })));

function Shell() {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  useEffect(() => initSmoothScroll(), [reduced]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <ScrollProgress />
      <Suspense fallback={<main id="main" className="page" />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shipping" element={<InfoPage kind="shipping" />} />
          <Route path="/care" element={<InfoPage kind="care" />} />
          <Route path="/privacy" element={<InfoPage kind="privacy" />} />
          <Route path="/terms" element={<InfoPage kind="terms" />} />
          <Route path="/credits" element={<CreditsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      <Footer />
      <CartDrawer />
      {fine && !reduced && <Cursor />}
      <div className="grain" aria-hidden="true" />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Shell />
      </CartProvider>
    </BrowserRouter>
  );
}

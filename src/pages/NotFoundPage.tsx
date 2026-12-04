import { useEffect } from "react";
import { Link } from "react-router-dom";

export function NotFoundPage() {
  useEffect(() => {
    document.title = "Not found — MELANIST";
  }, []);
  return (
    <main id="main" className="page page--404" tabIndex={-1}>
      <p className="mono mono--amber">404</p>
      <h1 className="page__title display">
        Nothing in
        <br />
        the dark.
      </h1>
      <p className="lede">This page doesn't exist. He's back on the main set.</p>
      <Link to="/" className="btn">
        Back to Drop 01
      </Link>
    </main>
  );
}

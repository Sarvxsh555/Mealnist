import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ASSET_MANIFEST } from "../data/assetManifest";

export function CreditsPage() {
  useEffect(() => {
    document.title = "Credits — MELANIST";
    window.scrollTo(0, 0);
    return () => {
      document.title = "MELANIST — The Rosette Bomber · Drop 01";
    };
  }, []);

  return (
    <main id="main" className="page" tabIndex={-1}>
      <p className="mono mono--amber">Studio</p>
      <h1 className="page__title display">Image & sound credits</h1>
      <p className="lede">
        Where every picture and sound on this site came from, and the licence it is used under. Campaign and product
        imagery is digitally generated; the two documentary photographs of real black leopards are credited below.
      </p>
      <div className="credits">
        {ASSET_MANIFEST.map((a) => (
          <article key={a.files} className="credit">
            <p className="mono mono--amber">{a.kind}</p>
            <h2 className="credit__files">{a.files}</h2>
            <dl>
              <div>
                <dt className="mono">Source</dt>
                <dd>
                  {a.sourceUrl ? (
                    <a className="link-u" href={a.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {a.source}
                    </a>
                  ) : (
                    a.source
                  )}
                </dd>
              </div>
              <div>
                <dt className="mono">Creator</dt>
                <dd>{a.creator}</dd>
              </div>
              <div>
                <dt className="mono">Licence</dt>
                <dd>
                  {a.licenceUrl ? (
                    <a className="link-u" href={a.licenceUrl} target="_blank" rel="noopener noreferrer">
                      {a.licence}
                    </a>
                  ) : (
                    a.licence
                  )}
                </dd>
              </div>
              <div>
                <dt className="mono">Notes</dt>
                <dd>{a.notes}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
      <Link to="/" className="btn btn--ghost">
        ← Back to Drop 01
      </Link>
    </main>
  );
}

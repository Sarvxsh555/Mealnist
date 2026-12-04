import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="footer">
      <p className="footer__word display" aria-hidden="true">
        Melanist
      </p>
      <div className="footer__grid">
        <div>
          <p className="mono mono--amber">Drop 01</p>
          <p>The Rosette Bomber. 300 numbered pieces. One colour: black.</p>
        </div>
        <nav aria-label="Footer">
          <p className="mono">Help</p>
          <ul>
            <li>
              <Link className="link-u" to="/shipping">
                Shipping & returns
              </Link>
            </li>
            <li>
              <Link className="link-u" to="/care">
                Leather care
              </Link>
            </li>
            <li>
              <Link className="link-u" to="/privacy">
                Privacy
              </Link>
            </li>
            <li>
              <Link className="link-u" to="/terms">
                Terms
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <p className="mono">Studio</p>
          <ul>
            <li>
              <Link className="link-u" to="/credits">
                Image & sound credits
              </Link>
            </li>
            <li>
              <a className="link-u" href="/#drop02">
                Join the list
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer__base">
        <div className="footer__legal mono">
          <span>© {new Date().getFullYear()} MELANIST</span>
          <span className="footer__sep" aria-hidden="true">
            ·
          </span>
          <span>Campaign imagery is digitally created. No animals were placed near people.</span>
        </div>
        <a
          className="footer__powered"
          href="https://www.onesash.co.in/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Powered by OneSash"
        >
          <img
            src="/assets/img/onesash-mark.png"
            alt=""
            width={34}
            height={34}
            className="footer__powered-mark"
          />
          <span className="footer__powered-copy">
            <span className="footer__powered-kicker mono">Powered by</span>
            <span className="footer__powered-name">OneSash</span>
          </span>
        </a>
      </div>
    </footer>
  );
}

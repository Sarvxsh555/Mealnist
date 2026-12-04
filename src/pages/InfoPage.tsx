import { useEffect } from "react";
import { Link } from "react-router-dom";

type Kind = "shipping" | "care" | "privacy" | "terms";

const CONTENT: Record<Kind, { title: string; eyebrow: string; blocks: { h: string; p: string }[] }> = {
  shipping: {
    eyebrow: "Help",
    title: "Shipping & returns",
    blocks: [
      { h: "Release", p: "Drop 01 is limited to 300 numbered pieces. Ordering opens on release day; list members are emailed first." },
      { h: "Delivery", p: "Every bomber ships tracked and insured in a numbered box. Delivery times and any duties are shown at checkout before you pay." },
      { h: "Returns", p: "Returns are accepted within 14 days of delivery for unworn pieces with tags attached and the numbered box. Refunds go back to the original payment method." },
      { h: "Exchanges", p: "Size exchanges depend on remaining stock in a limited edition. If your size is gone, we refund instead." },
    ],
  },
  care: {
    eyebrow: "Help",
    title: "Leather care",
    blocks: [
      { h: "Everyday", p: "Hang it on a broad, shaped hanger. Keep it away from radiators and direct sun, which dry lambskin out." },
      { h: "Rain", p: "Blot water off with a soft cloth and let it dry naturally at room temperature. Never rub and never use a hairdryer." },
      { h: "Conditioning", p: "Condition twice a year with a neutral lambskin conditioner. Test on the inside facing first." },
      { h: "Cleaning", p: "Specialist leather cleaning only. The emboss is pressed into the hide, so it won't wash out — but harsh solvents will dull the finish." },
    ],
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy notice",
    blocks: [
      { h: "What we collect", p: "If you join the list we store your email address, your consent and the time you signed up. Nothing else." },
      { h: "Your bag", p: "Your bag is saved in your own browser (localStorage) on this device. It is never sent to us until checkout exists and you use it." },
      { h: "Sound & preferences", p: "We remember whether you muted sound, also only in your browser." },
      { h: "Your rights", p: "Every email contains an unsubscribe link. You can ask us to delete your address at any time." },
      { h: "No tracking", p: "This site runs no analytics, advertising pixels or third-party trackers. Fonts are loaded from Google Fonts." },
    ],
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms",
    blocks: [
      { h: "Pre-release", p: "Drop 01 is not yet on sale. Prices are shown in US dollars and may change before release." },
      { h: "Imagery", p: "Campaign and product imagery on this site is digitally created to visualise the design. The production piece will be photographed before sale; small differences in colour and emboss depth are natural in leather." },
      { h: "Limits", p: "To keep the edition fair, orders are limited to three pieces per size per customer." },
    ],
  },
};

export function InfoPage({ kind }: { kind: Kind }) {
  const c = CONTENT[kind];
  useEffect(() => {
    document.title = `${c.title} — MELANIST`;
    window.scrollTo(0, 0);
    return () => {
      document.title = "MELANIST — The Rosette Bomber · Drop 01";
    };
  }, [c.title]);

  return (
    <main id="main" className="page" tabIndex={-1}>
      <p className="mono mono--amber">{c.eyebrow}</p>
      <h1 className="page__title display">{c.title}</h1>
      <div className="page__blocks">
        {c.blocks.map((b) => (
          <section key={b.h} className="page__block">
            <h2 className="mono">{b.h}</h2>
            <p>{b.p}</p>
          </section>
        ))}
      </div>
      <Link to="/" className="btn btn--ghost">
        ← Back to Drop 01
      </Link>
    </main>
  );
}

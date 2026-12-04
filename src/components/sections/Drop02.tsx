import { useId, useRef, useState, type FormEvent } from "react";
import { Picture } from "../Picture";
import { SplitText } from "../SplitText";

type State = { kind: "idle" } | { kind: "loading" } | { kind: "success"; message: string } | { kind: "error"; message: string };

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ENDPOINT = (import.meta.env.VITE_SUBSCRIBE_URL as string | undefined) || "/api/subscribe";

export function Drop02() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [fieldError, setFieldError] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });
  const input = useRef<HTMLInputElement>(null);
  const started = useRef(Date.now());
  const errId = useId();
  const statusId = useId();

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state.kind === "loading") return;
    const value = email.trim();
    if (!value) {
      setFieldError("Enter your email address.");
      input.current?.focus();
      return;
    }
    if (!EMAIL_RE.test(value) || value.length > 254) {
      setFieldError("That doesn't look like a valid email address.");
      input.current?.focus();
      return;
    }
    if (!consent) {
      setFieldError("Tick the box so we're allowed to email you.");
      return;
    }
    setFieldError("");
    setState({ kind: "loading" });
    const honeypot = (e.currentTarget.elements.namedItem("company") as HTMLInputElement | null)?.value ?? "";
    try {
      const ctrl = new AbortController();
      const timer = window.setTimeout(() => ctrl.abort(), 12000);
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, consent, source: "drop02", company: honeypot, startedAt: started.current }),
        signal: ctrl.signal,
      });
      window.clearTimeout(timer);
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; alreadySubscribed?: boolean };
      if (!res.ok || !data.ok) {
        setState({ kind: "error", message: data.message || "We couldn't add you right now. Please try again." });
        return;
      }
      setState({
        kind: "success",
        message: data.alreadySubscribed ? "You were already on the list. We'll be in touch." : "You're on the list. First access lands in your inbox.",
      });
      setEmail("");
    } catch {
      setState({ kind: "error", message: "We couldn't reach the list. Check your connection and try again." });
    }
  };

  return (
    <section id="drop02" className="drop" aria-labelledby="drop-title">
      <div className="drop__media" data-clip="up">
        <div data-parallax="12" className="drop__parallax">
          <Picture name="drop02_coat" sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
      </div>
      <div className="drop__body">
        <p className="mono mono--amber" data-reveal>
          Drop 02 · Spring
        </p>
        <SplitText as="h2" id="drop-title" className="drop__title display" text={"The coat\nis next."} />
        <p className="lede" data-reveal>
          Same hide, same rosettes, full length. List members get first access 48 hours before anyone else — and the
          Drop 01 release alert.
        </p>

        {state.kind === "success" ? (
          <div className="drop__success" role="status" id={statusId}>
            <span className="drop__check" aria-hidden="true">
              ✓
            </span>
            <div>
              <p className="display">Got you.</p>
              <p>{state.message}</p>
            </div>
          </div>
        ) : (
          <form className="drop__form" onSubmit={submit} noValidate data-reveal>
            <label htmlFor="drop-email" className="mono">
              Email
            </label>
            <div className={`drop__field ${fieldError ? "is-invalid" : ""}`}>
              <input
                ref={input}
                id="drop-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldError) setFieldError("");
                  if (state.kind === "error") setState({ kind: "idle" });
                }}
                aria-invalid={Boolean(fieldError)}
                aria-describedby={fieldError ? errId : undefined}
                disabled={state.kind === "loading"}
                maxLength={254}
              />
              <button type="submit" className="btn" disabled={state.kind === "loading"} aria-busy={state.kind === "loading"} data-magnetic>
                {state.kind === "loading" ? (
                  <>
                    <span className="spinner" aria-hidden="true" /> Joining
                  </>
                ) : (
                  <>
                    Get in <span className="btn__arrow" aria-hidden="true">→</span>
                  </>
                )}
              </button>
            </div>
            {/* honeypot: hidden from people, tempting to bots */}
            <div className="hp" aria-hidden="true">
              <label htmlFor="drop-company">Company</label>
              <input id="drop-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <label className="drop__consent">
              <input type="checkbox" checked={consent} onChange={(e) => (setConsent(e.target.checked), setFieldError(""))} />
              <span>
                Email me about MELANIST drops. Unsubscribe any time. See the{" "}
                <a href="/privacy" className="link-u">
                  privacy notice
                </a>
                .
              </span>
            </label>
            <p className="drop__error mono" id={errId} role="alert">
              {fieldError || (state.kind === "error" ? state.message : "")}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

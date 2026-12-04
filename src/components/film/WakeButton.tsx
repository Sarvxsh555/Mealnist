import { forwardRef } from "react";

interface Props {
  progress: number; // 0–1, real readiness of the film's frames
  busy: boolean; // pressed but still buffering
  label?: string;
  duration: string;
  onWake: () => void;
}

const R = 46;
const C = 2 * Math.PI * R;

/** Circular CTA: dark core, amber outline, a ring that fills as the film buffers. */
export const WakeButton = forwardRef<HTMLButtonElement, Props>(function WakeButton(
  { progress, busy, label = "Wake him", duration, onWake },
  ref
) {
  const pct = Math.round(progress * 100);
  return (
    <div className="wake">
      <button
        ref={ref}
        type="button"
        className={`wake__btn ${busy ? "is-busy" : ""}`}
        onClick={onWake}
        aria-describedby="wake-hint"
        data-magnetic
        data-cursor="Wake"
      >
        <svg className="wake__ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle className="wake__track" cx="50" cy="50" r={R} />
          <circle
            className="wake__progress"
            cx="50"
            cy="50"
            r={R}
            strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)}
          />
          <circle className="wake__orbit" cx="50" cy="50" r={R + 3} />
        </svg>
        <span className="wake__core">
          <svg className="wake__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" fill="currentColor" />
            <path className="wake__wave wake__wave--1" d="M15 9.2a4 4 0 0 1 0 5.6" />
            <path className="wake__wave wake__wave--2" d="M17.4 7a7.2 7.2 0 0 1 0 10" />
          </svg>
        </span>
        <span className="sr-only">{label} — plays the film with sound</span>
      </button>
      <div className="wake__text" aria-hidden="true">
        <span className="wake__label display">{label}</span>
        <span id="wake-hint" className="wake__hint mono">
          {busy ? `Loading film · ${pct}%` : progress < 1 ? `Sound on · film ${pct}%` : `Sound on · ${duration}`}
        </span>
      </div>
    </div>
  );
});

import { useState } from "react";
import { PROCESS_STAGES } from "../../data/process";

interface ProcessTimelineProps {
  compact?: boolean;
}

export function ProcessTimeline({ compact = false }: ProcessTimelineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STAGES[activeIndex];

  return (
    <div className="space-y-8">
      {/* Interactive Horizontal Stage Rail */}
      <div
        role="tablist"
        aria-label="OneSash 7-stage engineering process"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2"
      >
        {PROCESS_STAGES.map((stage, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                active
                  ? "bg-[#121418] border-[#121418] text-[#FAFAF7]"
                  : "bg-white border-[#E2E0D8] text-[#121418] hover:border-[#121418]/45"
              }`}
            >
              <span
                className={`font-mono text-[11px] block mb-1 ${
                  active ? "text-[#60A5FA]" : "text-[#525760]"
                }`}
              >
                {stage.number}
              </span>
              <span className="font-display font-medium text-sm block">
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Deep Specification */}
      <div
        role="tabpanel"
        aria-label={`${current.number} — ${current.title}`}
        className="bg-white border border-[#E2E0D8] rounded-xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs px-2.5 py-1 rounded bg-[#1D4ED8]/10 text-[#1D4ED8] font-semibold">
              Stage {current.number} of 07
            </span>
            <span className="font-mono text-xs text-[#525760]">
              {current.title}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-display font-semibold text-[#121418]">
            {current.summary}
          </h3>

          <p className="text-sm sm:text-base text-[#525760] leading-relaxed">
            {current.description}
          </p>

          {!compact && (
            <div className="pt-2 flex items-center gap-2 text-xs text-[#525760]">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === 0 ? PROCESS_STAGES.length - 1 : prev - 1
                  )
                }
                className="px-3 py-1.5 rounded border border-[#E2E0D8] hover:border-[#121418] text-[#121418] font-medium cursor-pointer transition-colors"
              >
                Previous Stage
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % PROCESS_STAGES.length)
                }
                className="px-3 py-1.5 rounded bg-[#121418] text-white hover:bg-[#1D4ED8] font-medium cursor-pointer transition-colors"
              >
                Next Stage
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-[#FAFAF7] border border-[#E2E0D8] rounded-lg p-5 space-y-5">
          <div className="space-y-2.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#525760] block">
              Stage Outputs
            </span>
            <ul className="space-y-2">
              {current.keyOutputs.map((out) => (
                <li
                  key={out}
                  className="flex items-start gap-2.5 text-sm text-[#121418]"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#E2E0D8] space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#525760] block">
              Your Involvement
            </span>
            <p className="text-xs sm:text-sm text-[#121418] leading-relaxed">
              {current.clientInvolvement}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ARCHITECTURE_LAYERS, type ArchitectureLayer } from "../../data/services";

interface SystemSchematicProps {
  dark?: boolean;
}

export function SystemSchematic({ dark = false }: SystemSchematicProps) {
  const [activeId, setActiveId] = useState<ArchitectureLayer["id"]>("backend");
  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === activeId) ?? ARCHITECTURE_LAYERS[0];

  return (
    <div
      className={`rounded-xl border overflow-hidden ${
        dark
          ? "bg-[#11141B] border-white/12 text-[#FAFAF7]"
          : "bg-white border-[#E2E0D8] text-[#121418]"
      }`}
    >
      <div
        className={`px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ${
          dark ? "border-white/10 bg-[#0A0C10]" : "border-[#E2E0D8] bg-[#F2F1EB]"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="w-2 h-2 rounded-full bg-[#3B82F6]"
            aria-hidden="true"
          />
          <span className="font-mono text-xs uppercase tracking-wider font-medium">
            Interactive System Architecture // 5 Connected Layers
          </span>
        </div>
        <span
          className={`font-mono text-[11px] ${
            dark ? "text-[#94A3B8]" : "text-[#525760]"
          }`}
        >
          Select any layer to inspect connections
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Layer selector stack */}
        <div
          className={`lg:col-span-6 p-4 sm:p-6 space-y-2.5 border-b lg:border-b-0 lg:border-r ${
            dark ? "border-white/10" : "border-[#E2E0D8]"
          }`}
        >
          {ARCHITECTURE_LAYERS.map((layer, index) => {
            const isSelected = layer.id === activeLayer.id;
            return (
              <div key={layer.id} className="relative">
                <button
                  type="button"
                  onClick={() => setActiveId(layer.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left px-4 py-3.5 rounded-lg border transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? dark
                        ? "bg-[#1D4ED8]/20 border-[#60A5FA] text-white"
                        : "bg-[#121418] border-[#121418] text-[#FAFAF7]"
                      : dark
                      ? "bg-[#171B24]/70 border-white/10 text-[#D1D5DB] hover:border-white/25"
                      : "bg-[#FAFAF7] border-[#E2E0D8] text-[#121418] hover:border-[#121418]/40"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-xs px-2 py-0.5 rounded shrink-0 ${
                        isSelected
                          ? "bg-[#3B82F6] text-white"
                          : dark
                          ? "bg-white/10 text-[#94A3B8]"
                          : "bg-[#E2E0D8] text-[#525760]"
                      }`}
                    >
                      {layer.code}
                    </span>
                    <span className="font-display font-medium text-sm sm:text-base truncate">
                      {layer.title}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[11px] shrink-0 ${
                      isSelected
                        ? "text-[#93C5FD]"
                        : dark
                        ? "text-[#6E7480]"
                        : "text-[#525760]"
                    }`}
                  >
                    {isSelected ? "ACTIVE" : "INSPECT"}
                  </span>
                </button>

                {index < ARCHITECTURE_LAYERS.length - 1 && (
                  <div
                    className="flex justify-center py-0.5"
                    aria-hidden="true"
                  >
                    <span
                      className={`w-px h-2.5 ${
                        dark ? "bg-white/20" : "bg-[#CBD5E1]"
                      }`}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Layer Architectural Spec & SVG Flow */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span
                className={`font-mono text-xs uppercase tracking-widest ${
                  dark ? "text-[#60A5FA]" : "text-[#1D4ED8]"
                }`}
              >
                Layer {activeLayer.code} Specification
              </span>
              <span
                className={`font-mono text-[11px] px-2.5 py-0.5 rounded border ${
                  dark
                    ? "border-white/15 bg-white/5 text-[#A1A8B5]"
                    : "border-[#E2E0D8] bg-[#F2F1EB] text-[#525760]"
                }`}
              >
                Connected System Component
              </span>
            </div>

            <h3 className="text-2xl font-display font-semibold tracking-tight">
              {activeLayer.title}
            </h3>

            <p
              className={`text-sm leading-relaxed ${
                dark ? "text-[#B5BCC9]" : "text-[#525760]"
              }`}
            >
              {activeLayer.role}
            </p>

            <div
              className={`p-3.5 rounded-lg border text-xs leading-relaxed ${
                dark
                  ? "bg-[#0A0C10]/80 border-white/10 text-[#93C5FD]"
                  : "bg-[#F2F1EB] border-[#E2E0D8] text-[#1D4ED8]"
              }`}
            >
              <strong className="font-mono uppercase tracking-wider mr-2">
                Interface:
              </strong>
              <span>{activeLayer.connectsTo}</span>
            </div>

            <div className="space-y-2 pt-1">
              <span
                className={`font-mono text-[11px] uppercase tracking-wider block ${
                  dark ? "text-[#94A3B8]" : "text-[#525760]"
                }`}
              >
                Key Engineering Responsibilities
              </span>
              <ul className="space-y-2">
                {activeLayer.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className={`pt-5 border-t flex flex-wrap items-center justify-between gap-4 ${
              dark ? "border-white/10" : "border-[#E2E0D8]"
            }`}
          >
            <Link
              to={`/services/${activeLayer.linkedServiceSlug}`}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                dark
                  ? "text-[#60A5FA] hover:text-white"
                  : "text-[#1D4ED8] hover:text-[#121418]"
              } transition-colors`}
            >
              <span>Explore dedicated service capability</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors ${
                dark
                  ? "bg-[#3B82F6] text-white hover:bg-[#2563EB]"
                  : "bg-[#121418] text-[#FAFAF7] hover:bg-[#1D4ED8]"
              }`}
            >
              Discuss Architecture
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

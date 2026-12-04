import type { SolutionDiagramNode } from "../../data/solutions";

interface SolutionDiagramProps {
  code: string;
  nodes: SolutionDiagramNode[];
}

export function SolutionDiagram({ code, nodes }: SolutionDiagramProps) {
  const inputNode = nodes.find((n) => n.layer === "input") ?? nodes[0];
  const coreNodes = nodes.filter((n) => n.layer === "core");
  const outputNode = nodes.find((n) => n.layer === "output") ?? nodes[nodes.length - 1];

  return (
    <div
      className="bg-[#0A0C10] text-[#FAFAF7] rounded-lg border border-white/10 p-4 sm:p-5 space-y-4"
      aria-label={`Architectural flow diagram for solution ${code}`}
    >
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#94A3B8]">
        <span>System Flow // {code}</span>
        <span className="text-[#60A5FA]">Capability Blueprint</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
        {/* Input */}
        <div className="p-3 rounded border border-white/12 bg-[#11141B] flex flex-col justify-between gap-1.5">
          <span className="font-mono text-[10px] uppercase text-[#94A3B8]">
            01 Input
          </span>
          <span className="text-xs font-semibold text-[#FAFAF7]">
            {inputNode?.label}
          </span>
          <span className="text-[11px] text-[#94A3B8]">{inputNode?.role}</span>
        </div>

        {/* Processing Core */}
        <div className="p-3 rounded border border-[#3B82F6]/45 bg-[#1D4ED8]/14 flex flex-col justify-between gap-2">
          <span className="font-mono text-[10px] uppercase text-[#93C5FD]">
            02 System Core
          </span>
          <div className="space-y-1.5">
            {coreNodes.map((node) => (
              <div
                key={node.id}
                className="px-2 py-1 rounded bg-[#0A0C10]/70 border border-white/10"
              >
                <span className="text-[11px] font-medium text-[#FAFAF7] block">
                  {node.label}
                </span>
                <span className="text-[10px] text-[#94A3B8] block">
                  {node.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Operational Output */}
        <div className="p-3 rounded border border-white/12 bg-[#11141B] flex flex-col justify-between gap-1.5">
          <span className="font-mono text-[10px] uppercase text-[#94A3B8]">
            03 Operational State
          </span>
          <span className="text-xs font-semibold text-[#FAFAF7]">
            {outputNode?.label}
          </span>
          <span className="text-[11px] text-[#60A5FA]">{outputNode?.role}</span>
        </div>
      </div>
    </div>
  );
}

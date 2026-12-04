import { useState } from "react";
import type { WorkPreviewType } from "../../data/work";

interface ProjectSystemPreviewProps {
  type: WorkPreviewType;
  interactive?: boolean;
}

export function ProjectSystemPreview({
  type,
  interactive = true,
}: ProjectSystemPreviewProps) {
  const [tab, setTab] = useState<number>(0);

  if (type === "apar-crown") {
    return (
      <div className="bg-white border border-[#E2E0D8] rounded-xl overflow-hidden text-xs text-[#121418]">
        <div className="px-4 py-3 bg-[#121418] text-[#FAFAF7] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium">
              APAR CROWN // RESIDENTIAL OPERATIONS PORTAL
            </span>
          </div>
          {interactive && (
            <div className="flex items-center gap-1">
              {["Maintenance Ledger", "Gate & Tickets"].map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setTab(idx)}
                  className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors ${
                    tab === idx
                      ? "bg-[#3B82F6] text-white"
                      : "text-[#A1A8B5] hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {tab === 0 ? (
            <>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-lg bg-[#FAFAF7] border border-[#E2E0D8]">
                  <span className="font-mono text-[10px] text-[#525760] block">
                    BILLING CYCLE
                  </span>
                  <span className="font-display font-semibold text-sm">
                    Monthly Auto-Run
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-[#FAFAF7] border border-[#E2E0D8]">
                  <span className="font-mono text-[10px] text-[#525760] block">
                    RECEIPTS
                  </span>
                  <span className="font-display font-semibold text-sm text-[#1D4ED8]">
                    PDF + UPI Sync
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-[#FAFAF7] border border-[#E2E0D8]">
                  <span className="font-mono text-[10px] text-[#525760] block">
                    ACCESS SCOPE
                  </span>
                  <span className="font-display font-semibold text-sm">
                    Committee RBAC
                  </span>
                </div>
              </div>

              <div className="border border-[#E2E0D8] rounded-lg overflow-hidden">
                <div className="grid grid-cols-4 px-3 py-2 bg-[#F2F1EB] font-mono text-[10px] uppercase text-[#525760]">
                  <span>Unit</span>
                  <span>Ledger Item</span>
                  <span>Status</span>
                  <span className="text-right">Action</span>
                </div>
                {[
                  { unit: "Tower A · 204", item: "Monthly Maintenance", status: "Reconciled", action: "PDF Receipt" },
                  { unit: "Tower B · 402", item: "Clubhouse Booking", status: "Approved", action: "Calendar Pass" },
                  { unit: "Tower C · 108", item: "Vendor Pump Service", status: "Audited", action: "Voucher Log" },
                ].map((row) => (
                  <div
                    key={row.unit}
                    className="grid grid-cols-4 px-3 py-2.5 border-t border-[#E2E0D8] items-center text-[11px]"
                  >
                    <span className="font-medium">{row.unit}</span>
                    <span className="text-[#525760] truncate pr-2">{row.item}</span>
                    <span>
                      <span className="px-1.5 py-0.5 rounded bg-[#1D4ED8]/10 text-[#1D4ED8] font-medium text-[10px]">
                        {row.status}
                      </span>
                    </span>
                    <span className="text-right font-mono text-[10px] text-[#525760]">
                      {row.action}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-2.5">
              {[
                { id: "TK-408", title: "Basement Pump Inspection", sla: "Assigned · Facility Team", badge: "In Progress" },
                { id: "GATE-19", title: "Visitor Entry · Tower B-402", sla: "Resident App Verified", badge: "Approved" },
                { id: "TK-411", title: "Elevator Backup Check", sla: "Scheduled Preventive Log", badge: "Logged" },
              ].map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-lg bg-[#FAFAF7] border border-[#E2E0D8] flex items-center justify-between gap-3"
                >
                  <div>
                    <span className="font-mono text-[10px] text-[#525760]">
                      {item.id} · {item.sla}
                    </span>
                    <p className="font-medium text-xs text-[#121418]">{item.title}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#121418] text-white text-[10px] font-medium shrink-0">
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (type === "law-throne") {
    return (
      <div className="bg-white border border-[#E2E0D8] rounded-xl overflow-hidden text-xs text-[#121418]">
        <div className="px-4 py-3 bg-[#121418] text-[#FAFAF7] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium">
              LAW THRONE // LEGAL PRACTICE &amp; CASE ENGINE
            </span>
          </div>
          {interactive && (
            <div className="flex items-center gap-1">
              {["Causelist Sync", "Case Safe"].map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setTab(idx)}
                  className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors ${
                    tab === idx
                      ? "bg-[#3B82F6] text-white"
                      : "text-[#A1A8B5] hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 sm:p-5 space-y-3.5">
          {tab === 0 ? (
            <>
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#F2F1EB] border border-[#E2E0D8]">
                <span className="font-medium text-xs">
                  Automated Causelist &amp; Hearing Synchronization
                </span>
                <span className="font-mono text-[10px] text-[#1D4ED8] font-semibold">
                  ROLE-SCOPED
                </span>
              </div>

              {[
                { docket: "WP / Civil Matter", court: "High Court · Court Hall 07", stage: "Arguments Listed", owner: "Lead Counsel" },
                { docket: "CS / Commercial", court: "District Court · Bench II", stage: "Evidence Filing", owner: "Associate A" },
                { docket: "Arbitration Petition", court: "Chamber Calendar", stage: "Retainer Updated", owner: "Billing Safe" },
              ].map((row) => (
                <div
                  key={row.docket}
                  className="p-3 rounded-lg bg-[#FAFAF7] border border-[#E2E0D8] flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-semibold text-xs">{row.docket}</p>
                    <p className="text-[11px] text-[#525760]">{row.court}</p>
                  </div>
                  <div className="text-right">
                    <span className="px-2 py-0.5 rounded bg-[#1D4ED8]/10 text-[#1D4ED8] text-[10px] font-medium block">
                      {row.stage}
                    </span>
                    <span className="font-mono text-[10px] text-[#525760]">
                      {row.owner}
                    </span>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <div className="space-y-2.5">
              <div className="p-3 rounded-lg bg-[#FAFAF7] border border-[#E2E0D8] space-y-1">
                <span className="font-mono text-[10px] uppercase text-[#525760]">
                  Conflict-of-Interest Index
                </span>
                <p className="text-xs font-medium">
                  Instant search across opposing parties, prior matters, and associate assignments before matter onboarding.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-[#FAFAF7] border border-[#E2E0D8] space-y-1">
                <span className="font-mono text-[10px] uppercase text-[#1D4ED8]">
                  Private S3 Vault
                </span>
                <p className="text-xs text-[#525760]">
                  Encrypted pleadings, vakalatnamas, and court fee logs restricted strictly to assigned chamber roles.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (type === "qr-food") {
    return (
      <div className="bg-[#0A0C10] border border-white/15 rounded-xl overflow-hidden text-xs text-[#FAFAF7]">
        <div className="px-4 py-3 bg-[#11141B] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
            <span className="font-mono text-[11px]">
              QR FOOD ENGINE // LIVE WEBSOCKET KDS
            </span>
          </div>
          {interactive && (
            <div className="flex items-center gap-1">
              {["Kitchen Stations", "Table QR Flow"].map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setTab(idx)}
                  className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors ${
                    tab === idx
                      ? "bg-[#3B82F6] text-white"
                      : "text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {tab === 0 ? (
            <>
              <div className="p-3.5 rounded-lg bg-[#171B24] border border-[#3B82F6]/40 space-y-2">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[#93C5FD]">TABLE T-04 // KOT #182</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#3B82F6]/20 text-[#93C5FD]">
                    PREPARING
                  </span>
                </div>
                <p className="text-xs font-medium">2x Filter Coffee · 1x Masala Dosa</p>
                <p className="text-[11px] text-[#94A3B8]">
                  Routed simultaneously to Hot Beverage &amp; Griddle stations
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-[#171B24] border border-white/10 space-y-2">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[#A1A8B5]">TABLE T-11 // KOT #183</span>
                  <span className="px-1.5 py-0.5 rounded bg-white/10 text-[#FAFAF7]">
                    READY TO SERVE
                  </span>
                </div>
                <p className="text-xs font-medium">Split UPI Checkout Settled</p>
                <p className="text-[11px] text-[#94A3B8]">
                  Offline-resilient state queue active
                </p>
              </div>
            </>
          ) : (
            <div className="sm:col-span-2 p-4 rounded-lg bg-[#171B24] border border-white/10 space-y-2">
              <span className="font-mono text-[10px] text-[#60A5FA] uppercase">
                Zero-Install Browser PWA
              </span>
              <p className="text-xs text-[#D1D5DB] leading-relaxed">
                Diners scan the table QR code to browse live item availability, customize spice or add-on modifiers, split bills, and pay via UPI while stations update instantaneously over WebSockets.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (type === "pg-management") {
    return (
      <div className="bg-white border border-[#E2E0D8] rounded-xl overflow-hidden text-xs text-[#121418]">
        <div className="px-4 py-3 bg-[#121418] text-[#FAFAF7] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
            <span className="font-mono text-[11px]">
              PG MANAGEMENT SUITE // MULTI-BRANCH MATRIX
            </span>
          </div>
          {interactive && (
            <div className="flex items-center gap-1">
              {["Bed Matrix", "Rent & KYC"].map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setTab(idx)}
                  className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors ${
                    tab === idx
                      ? "bg-[#3B82F6] text-white"
                      : "text-[#A1A8B5] hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 sm:p-5 space-y-3.5">
          {tab === 0 ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#525760]">
                <span>Branch Overview · Floor 02 Occupancy</span>
                <span className="font-mono text-[#1D4ED8]">In Active Development</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { room: "201-A", state: "Occupied", tone: "bg-[#121418] text-white" },
                  { room: "201-B", state: "Vacant", tone: "bg-[#1D4ED8]/12 text-[#1D4ED8] border border-[#1D4ED8]/30" },
                  { room: "202-A", state: "Notice Period", tone: "bg-[#F2F1EB] text-[#121418] border border-[#E2E0D8]" },
                  { room: "202-B", state: "Occupied", tone: "bg-[#121418] text-white" },
                ].map((bed) => (
                  <div key={bed.room} className={`p-2.5 rounded-lg text-center ${bed.tone}`}>
                    <span className="font-mono text-[10px] block opacity-80">BED {bed.room}</span>
                    <span className="font-semibold text-[11px]">{bed.state}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-2">
              <div className="p-3 rounded-lg bg-[#FAFAF7] border border-[#E2E0D8] flex items-center justify-between">
                <div>
                  <p className="font-semibold text-xs">Automated Monthly Rent Dispatch</p>
                  <p className="text-[11px] text-[#525760]">
                    Itemized invoice + UPI payment link via WhatsApp
                  </p>
                </div>
                <span className="font-mono text-[10px] text-[#1D4ED8]">SCHEDULED</span>
              </div>
              <div className="p-3 rounded-lg bg-[#FAFAF7] border border-[#E2E0D8] flex items-center justify-between">
                <div>
                  <p className="font-semibold text-xs">Digital Tenant KYC &amp; Deposit Ledger</p>
                  <p className="text-[11px] text-[#525760]">
                    Lease record, meal tally &amp; move-out inspection checklist
                  </p>
                </div>
                <span className="font-mono text-[10px] text-[#525760]">AUDITABLE</span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Clearly labeled Capability Concept Demonstrations
  return (
    <div className="bg-[#11141B] border border-white/12 rounded-xl overflow-hidden text-xs text-[#FAFAF7]">
      <div className="px-4 py-3 bg-[#0A0C10] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[#93C5FD]">
          CAPABILITY CONCEPT MODEL // NOT A CLIENT CASE STUDY
        </span>
        <span className="px-2 py-0.5 rounded bg-white/10 font-mono text-[10px] text-[#D1D5DB]">
          Architecture Demonstration
        </span>
      </div>
      <div className="p-4 sm:p-5 space-y-3">
        {type === "concept-operations" ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              { step: "01 Warehouse Hold", detail: "Transactional stock reservation prevents overselling" },
              { step: "02 Route Manifest", detail: "Assigned vehicle & branch handoff checklist" },
              { step: "03 Field Sign-Off", detail: "Offline-safe mobile confirmation & exception sync" },
            ].map((item) => (
              <div key={item.step} className="p-3 rounded-lg bg-[#171B24] border border-white/10 space-y-1">
                <span className="font-mono text-[10px] text-[#60A5FA] block">{item.step}</span>
                <p className="text-[11px] text-[#D1D5DB]">{item.detail}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              { step: "01 Billing Schedule", detail: "Prorated cycle runs with itemized tax breakdowns" },
              { step: "02 Webhook Match", detail: "Idempotent payment reconciliation & exception queue" },
              { step: "03 Accountant Export", detail: "Immutable audit trail and structured summary PDF" },
            ].map((item) => (
              <div key={item.step} className="p-3 rounded-lg bg-[#171B24] border border-white/10 space-y-1">
                <span className="font-mono text-[10px] text-[#60A5FA] block">{item.step}</span>
                <p className="text-[11px] text-[#D1D5DB]">{item.detail}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

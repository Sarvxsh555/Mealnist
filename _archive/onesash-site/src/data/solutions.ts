export interface SolutionDiagramNode {
  id: string;
  label: string;
  role: string;
  layer: "input" | "core" | "output";
}

export interface SolutionItem {
  id: string;
  slug: string;
  code: string;
  title: string;
  categoryTag: string;
  headline: string;
  businessChallenge: string;
  proposedSolution: string;
  importantFeatures: string[];
  dailyOperationsSupport: string;
  whyCustomBuilt: string;
  relatedServiceSlug: string;
  diagramNodes: SolutionDiagramNode[];
}

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: "business-management",
    slug: "business-management-systems",
    code: "S-01",
    title: "Business Management Systems",
    categoryTag: "Unified Operations",
    headline: "Bring teams, records, billing, and approvals into one authoritative source of truth.",
    businessChallenge:
      "Growing companies often accumulate separate spreadsheets for customer intake, invoices, approvals, and staff tasks—leaving leadership without a clear daily view.",
    proposedSolution:
      "A unified web workspace modeled directly around your departments, entity relationships, and role hierarchies so every record connects end-to-end.",
    importantFeatures: [
      "Role-scoped dashboards for leadership, managers, and field operators",
      "Unified customer, contract, billing, and activity timelines",
      "Document attachments with access-controlled visibility",
      "Exportable operational & management summaries",
    ],
    dailyOperationsSupport:
      "Staff log into one consistent interface each morning with pending actions, clear ownership, and full history on every active record.",
    whyCustomBuilt:
      "Packaged business suites carry unused bloat while forcing awkward compromises on your core pricing, hierarchy, or approval workflow.",
    relatedServiceSlug: "custom-software-development",
    diagramNodes: [
      { id: "intake", label: "Team & Client Intake", role: "Structured records", layer: "input" },
      { id: "rules", label: "Role & Approval Engine", role: "Business logic core", layer: "core" },
      { id: "ledger", label: "Relational Ledger", role: "Consistent records", layer: "core" },
      { id: "ops", label: "Executive & Ops Views", role: "Daily visibility", layer: "output" },
    ],
  },
  {
    id: "operations-project",
    slug: "operations-and-project-management",
    code: "S-02",
    title: "Operations & Project Management",
    categoryTag: "Execution & SLAs",
    headline: "Track work orders, service queues, dependencies, and site handoffs in real time.",
    businessChallenge:
      "Status updates trapped in chat threads cause missed deadlines, duplicated work, and unclear accountability across locations.",
    proposedSolution:
      "An operational execution platform structured around your exact stages, escalation paths, checklists, and branch assignments.",
    importantFeatures: [
      "Stage-by-stage work order & milestone boards",
      "Technician, associate, or branch allocation queues",
      "SLA countdown flags and automated escalation alerts",
      "Mobile-ready site checklists & photo/status updates",
    ],
    dailyOperationsSupport:
      "Supervisors immediately spot bottlenecks across teams and locations without asking for manual status updates.",
    whyCustomBuilt:
      "Generic Kanban tools lack strict domain validations—such as preventing job closure without inspection sign-offs or inventory reconciliation.",
    relatedServiceSlug: "custom-software-development",
    diagramNodes: [
      { id: "queue", label: "Incoming Requests", role: "Categorized intake", layer: "input" },
      { id: "dispatch", label: "Assignment & Routing", role: "Branch & team rules", layer: "core" },
      { id: "sla", label: "Escalation Monitor", role: "Due-time triggers", layer: "core" },
      { id: "close", label: "Verified Completion", role: "Audit trail", layer: "output" },
    ],
  },
  {
    id: "erp-platforms",
    slug: "erp-style-platforms",
    code: "S-03",
    title: "ERP-Style Platforms",
    categoryTag: "Multi-Module Architecture",
    headline: "Modular enterprise structure without enterprise software complexity or rigid licensing.",
    businessChallenge:
      "Legacy ERP suites require months of rigid configuration, heavy consultant fees, and cluttered interfaces that field teams resist using.",
    proposedSolution:
      "A right-sized modular ERP architecture covering only the modules you actually need—inventory, billing, staffing, vendor tracking, and reporting—with room to expand phase by phase.",
    importantFeatures: [
      "Multi-branch or multi-property inventory and unit allocation",
      "Vendor tracking, expense categorization & approval chains",
      "Automated recurring invoicing & payment reconciliation",
      "Clean relational audit logs across financial state transitions",
    ],
    dailyOperationsSupport:
      "Operations, finance, and management act on the exact same live state rather than reconciling exports at month end.",
    whyCustomBuilt:
      "You pay to engineer and own your exact operational modules rather than paying perpetual per-user fees for 90% unused ERP menus.",
    relatedServiceSlug: "custom-software-development",
    diagramNodes: [
      { id: "units", label: "Inventory / Properties", role: "Asset state", layer: "input" },
      { id: "finance", label: "Billing & Vendor Ledger", role: "ACID accounting", layer: "core" },
      { id: "access", label: "Multi-Branch RBAC", role: "Scoped control", layer: "core" },
      { id: "audit", label: "Auditable Reports", role: "Period exports", layer: "output" },
    ],
  },
  {
    id: "crm-customer",
    slug: "crm-and-customer-management",
    code: "S-04",
    title: "CRM & Customer Management",
    categoryTag: "Client Lifecycle",
    headline: "Manage leads, active cases, retainers, schedules, and follow-ups in context.",
    businessChallenge:
      "Standard sales CRMs treat every client as a simple marketing funnel—failing service practices, chambers, and B2B operations that manage long-running cases or renewals.",
    proposedSolution:
      "A domain-fitted CRM built around client histories, conflict checks, milestone reminders, document vaults, and retainer billing.",
    importantFeatures: [
      "Chronological client & matter timelines with notes and attachments",
      "Automated schedule & renewal alerts via email or messaging hooks",
      "Conflict-of-interest or duplicate-record checks",
      "Integrated retainer, milestone invoice & fee tracking",
    ],
    dailyOperationsSupport:
      "Every associate or account lead sees complete context before calling or meeting a client—eliminating dropped follow-ups.",
    whyCustomBuilt:
      "Domain workflows like legal causelist sync, tenant onboarding, or custom B2B onboarding pipelines rarely fit out-of-the-box marketing CRMs.",
    relatedServiceSlug: "web-development",
    diagramNodes: [
      { id: "profile", label: "Client & Matter Profile", role: "Unified dossier", layer: "input" },
      { id: "timeline", label: "Schedule & Milestones", role: "Live calendar sync", layer: "core" },
      { id: "vault", label: "Scoped Document Safe", role: "Access-controlled", layer: "core" },
      { id: "notify", label: "Client & Staff Alerts", role: "Timely reminders", layer: "output" },
    ],
  },
  {
    id: "finance-reporting",
    slug: "finance-and-reporting-dashboards",
    code: "S-05",
    title: "Finance & Reporting Dashboards",
    categoryTag: "Financial Visibility",
    headline: "Real-time visibility into dues, collections, expenses, and margin breakdowns.",
    businessChallenge:
      "Waiting until month-end spreadsheet consolidation hides overdue receivables, reconciliation mismatches, and branch-level cost variances.",
    proposedSolution:
      "Live transactional dashboards backed by normalized relational ledgers, automated receipt engines, and clean GST/accounting-ready exports.",
    importantFeatures: [
      "Live receivable aging, collected vs pending dues & refund logs",
      "Automated PDF invoice and payment receipt generation",
      "UPI, card & bank reference reconciliation tracking",
      "Filterable period exports for accountants and auditors",
    ],
    dailyOperationsSupport:
      "Finance staff reconcile incoming payments daily with clear audit trails while leadership inspects branch performance at a glance.",
    whyCustomBuilt:
      "When billing rules combine prorated charges, security deposits, retainers, or split settlements, custom ledger logic prevents rounding and spreadsheet drift.",
    relatedServiceSlug: "web-development",
    diagramNodes: [
      { id: "tx", label: "Invoices & Payments", role: "Payment events", layer: "input" },
      { id: "reconcile", label: "Ledger Reconciliation", role: "Rule verification", layer: "core" },
      { id: "pdf", label: "PDF Receipt Engine", role: "Auto generation", layer: "core" },
      { id: "report", label: "Financial Overview", role: "Real-time clarity", layer: "output" },
    ],
  },
  {
    id: "workflow-automation",
    slug: "workflow-automation-capabilities",
    code: "S-06",
    title: "Workflow Automation",
    categoryTag: "Clerical Friction Removal",
    headline: "Turn multi-step manual chores into reliable, audited background pipelines.",
    businessChallenge:
      "Teams waste hours copying data from incoming documents, generating routine PDFs, and messaging customers manually after every transaction.",
    proposedSolution:
      "Event-driven backend workers and deterministic document/OCR pipelines that trigger notifications, updates, and documents reliably.",
    importantFeatures: [
      "Scheduled invoice reminders and payment confirmation dispatches",
      "Structured document & PDF extraction with human review queues",
      "Automatic PDF generation for receipts, agreements, and summaries",
      "Idempotent background job logs with failure alerting",
    ],
    dailyOperationsSupport:
      "Routine handoffs happen automatically around the clock while your staff focus only on edge cases and customer care.",
    whyCustomBuilt:
      "No-code glue chains often break silently on schema changes or complex business rules; engineered pipelines include validation, retries, and clean error states.",
    relatedServiceSlug: "business-automation",
    diagramNodes: [
      { id: "trigger", label: "Event / Schedule", role: "Webhook or cron", layer: "input" },
      { id: "worker", label: "Validation & Transform", role: "Deterministic worker", layer: "core" },
      { id: "channel", label: "Messaging & PDF Hook", role: "WhatsApp / Email / PDF", layer: "core" },
      { id: "log", label: "Delivery Audit Log", role: "Traceable outcome", layer: "output" },
    ],
  },
  {
    id: "internal-portals",
    slug: "custom-internal-portals",
    code: "S-07",
    title: "Custom Internal Portals",
    categoryTag: "Internal Tooling",
    headline: "Fast, uncluttered tools tailored for the staff who operate your business every day.",
    businessChallenge:
      "Internal teams frequently struggle with slow admin screens, fragmented tabs, or raw database tools that slow down simple daily updates.",
    proposedSolution:
      "Purpose-built admin consoles, kitchen/dispatch displays, and self-service member portals engineered for clarity and fast input.",
    importantFeatures: [
      "Keyboard-friendly forms, instant search & filtered tables",
      "Real-time WebSocket status boards for live operations",
      "Self-service external portals for residents, clients, or partners",
      "Granular permission guards across sensitive actions",
    ],
    dailyOperationsSupport:
      "New staff onboard faster because every screen reflects your actual vocabulary and operational sequence.",
    whyCustomBuilt:
      "Internal efficiency compounds daily: shaving unnecessary clicks and cross-tab lookups off high-frequency operator tasks saves hours every week.",
    relatedServiceSlug: "web-development",
    diagramNodes: [
      { id: "operator", label: "Operator / Staff Role", role: "Authenticated access", layer: "input" },
      { id: "ui", label: "Task-Focused UI", role: "React + TypeScript", layer: "core" },
      { id: "api", label: "Validated API Layer", role: "Permission checks", layer: "core" },
      { id: "sync", label: "Live Operational State", role: "Real-time feedback", layer: "output" },
    ],
  },
  {
    id: "data-integrations",
    slug: "data-and-system-integrations",
    code: "S-08",
    title: "Data & System Integrations",
    categoryTag: "Connected Infrastructure",
    headline: "Bridge isolated software tools, payment gateways, messaging hooks, and databases safely.",
    businessChallenge:
      "Valuable business data gets trapped across payment gateways, messaging apps, cloud storage, and legacy spreadsheets with manual CSV imports.",
    proposedSolution:
      "Clean API adapters, webhook listeners, and synchronization bridges that move validated records reliably between systems.",
    importantFeatures: [
      "Payment gateway & UPI webhook reconciliation endpoints",
      "WhatsApp, SMS & transactional email notification adapters",
      "Encrypted S3/object storage & document sync pipelines",
      "Rate-limited, signature-verified external API connectors",
    ],
    dailyOperationsSupport:
      "Changes made in one system propagate predictably without manual CSV exports or late-night reconciliation spreadsheets.",
    whyCustomBuilt:
      "Custom integration services handle signature verification, retries, schema mapping, and business exceptions cleanly under your control.",
    relatedServiceSlug: "cloud-infrastructure",
    diagramNodes: [
      { id: "ext", label: "Payment / External APIs", role: "Signed webhooks", layer: "input" },
      { id: "adapter", label: "Schema & Retry Bridge", role: "Idempotent sync", layer: "core" },
      { id: "db", label: "Core Database", role: "Normalized storage", layer: "core" },
      { id: "hook", label: "Unified Event State", role: "Clean reporting", layer: "output" },
    ],
  },
];

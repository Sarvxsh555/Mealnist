export type WorkEntryKind = "verified-system" | "capability-concept";

export type WorkPreviewType =
  | "apar-crown"
  | "law-throne"
  | "qr-food"
  | "pg-management"
  | "concept-operations"
  | "concept-finance";

export interface WorkEntry {
  slug: string;
  id: string;
  kind: WorkEntryKind;
  name: string;
  subtitle: string;
  category: string;
  clientType: string;
  status: string;
  year: string;
  summary: string;
  businessProblem: string;
  solution: string;
  architectureHighlights: string[];
  keyFeatures: string[];
  deliverables: string[];
  techStack: string[];
  previewType: WorkPreviewType;
  featuredOnHome?: boolean;
}

export const WORK_ENTRIES: WorkEntry[] = [
  {
    slug: "apar-crown",
    id: "apar-crown",
    kind: "verified-system",
    name: "Apar Crown",
    subtitle: "Apartment & Facility Management Platform",
    category: "Custom Software",
    clientType: "Residential Communities & Property Associations",
    status: "Active Deployment",
    year: "2024",
    summary:
      "A unified operations platform for gated residential complexes that consolidates maintenance fee billing, resident ticketing, gate pass tracking, and facility bookings into one system.",
    businessProblem:
      "Residential welfare associations relied on fragmented chat groups, manual paper receipt books for maintenance collection, and opaque vendor expenditure logs.",
    solution:
      "OneSash engineered an integrated web and mobile management platform featuring an automated billing ledger, payment reconciliation workflows, and SLA-tracked resident issue routing.",
    architectureHighlights: [
      "Normalized PostgreSQL maintenance ledger with automated monthly invoice runs and PDF receipts.",
      "Role-scoped access separating association committee admins, facility staff, security gates, and residents.",
      "Redis-backed caching and notification queue for visitor entry approvals.",
    ],
    keyFeatures: [
      "Automated monthly maintenance ledger & PDF receipt generation",
      "Resident complaint tracking with escalation & SLA timers",
      "Visitor and delivery vehicle log with gate security alerts",
      "Clubhouse and shared facility reservation calendar with access rules",
      "Auditable committee expense categorization & accounting summaries",
    ],
    deliverables: [
      "Admin Management Web Portal",
      "Resident Self-Service Mobile Web",
      "Automated Billing Engine",
      "PDF Receipt Generator",
    ],
    techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "Redis"],
    previewType: "apar-crown",
    featuredOnHome: true,
  },
  {
    slug: "law-throne",
    id: "law-throne",
    kind: "verified-system",
    name: "Law Throne",
    subtitle: "Legal Practice CRM & Case Lifecycle Platform",
    category: "Custom Software",
    clientType: "Advocate Chambers & Independent Law Practices",
    status: "Active Deployment",
    year: "2024",
    summary:
      "A confidential case management and client lifecycle platform engineered for legal practitioners in India, synchronizing court hearing diaries, case filings, and fee retainers.",
    businessProblem:
      "Litigation teams lose hours manually cross-referencing daily High Court and District Court causelists while tracking paper case dockets across associates.",
    solution:
      "OneSash built Law Throne to automate court diary synchronization, store encrypted case files with role-scoped associate permissions, and track matter milestones and retainers.",
    architectureHighlights: [
      "Python / FastAPI backend orchestrating structured court causelist parsing and hearing date syncing.",
      "Private S3 object storage integration with role-based document access controls.",
      "Conflict-of-interest lookup indexed across active and archived chamber matters.",
    ],
    keyFeatures: [
      "Daily causelist and court hearing schedule synchronization",
      "Confidential client case repository with role-scoped associate access",
      "Customizable retainer billing, court fee tracker, and expense logs",
      "Client milestone updates with hearing date reminders",
      "Conflict-of-interest check database across chamber matters",
    ],
    deliverables: [
      "Chamber Admin Web Dashboard",
      "Advocate Hearing Diary",
      "Client Document Safe",
      "Billing & Retainer Module",
    ],
    techStack: ["React", "TypeScript", "Python / FastAPI", "PostgreSQL", "Docker", "S3 Storage"],
    previewType: "law-throne",
    featuredOnHome: true,
  },
  {
    slug: "qr-food-processing",
    id: "qr-food-processing",
    kind: "verified-system",
    name: "QR Food Processing System",
    subtitle: "Contactless Table Ordering & Kitchen Display Engine",
    category: "Web & Real-Time",
    clientType: "High-Volume Cafes & Multi-Outlet Food Courts",
    status: "Active Deployment",
    year: "2024",
    summary:
      "A low-latency ordering and kitchen routing platform letting diners scan table QR codes, customize items, and settle bills while tickets route live to kitchen display screens.",
    businessProblem:
      "Peak-hour restaurant service suffered from misread paper KOT slips, slow table turnover, and manual coordination bottlenecks between floor staff and kitchen stations.",
    solution:
      "We engineered an install-free progressive ordering web app paired with a WebSocket-powered Kitchen Display System (KDS) for real-time station routing and offline tolerance.",
    architectureHighlights: [
      "WebSocket event bus broadcasting live order state transitions across customer tables and kitchen stations.",
      "Station-level ticket filtering and preparation timer tracking with live menu stock toggles.",
      "Resilient local queueing so intermittent venue connectivity does not drop active table state.",
    ],
    keyFeatures: [
      "Zero-install dynamic QR menu with live item availability updates",
      "Multi-station Kitchen Display System (KDS) with prep timers",
      "Table-level split billing and UPI / card checkout integration",
      "Daily sales summaries, item movement tracking & peak-hour breakdown",
      "Intermittent connectivity tolerance for busy dining floors",
    ],
    deliverables: [
      "Customer PWA Ordering App",
      "Kitchen Display Unit Screen",
      "Manager Inventory Console",
      "UPI Payment Hook",
    ],
    techStack: ["React", "TypeScript", "Node.js", "WebSockets", "MongoDB", "Tailwind CSS"],
    previewType: "qr-food",
    featuredOnHome: true,
  },
  {
    slug: "pg-management",
    id: "pg-management",
    kind: "verified-system",
    name: "PG Management System",
    subtitle: "Hostel & Paying Guest Operations Platform",
    category: "Process Automation",
    clientType: "Hostel Operators & Student Accommodation Providers",
    status: "In Active Development",
    year: "2025",
    summary:
      "A purpose-built occupancy, rent collection, and tenant onboarding platform designed for multi-branch paying guest accommodations and hostels across Chennai and Bengaluru.",
    businessProblem:
      "Hostel operators manage hundreds of beds across multiple properties via paper registers, causing delayed rent follow-ups, missed vacancies, and chaotic security deposit settlements.",
    solution:
      "A centralized cloud operations suite tracking real-time bed occupancy matrices, automating monthly rent invoice dispatch with payment links, and organizing digital tenant KYC.",
    architectureHighlights: [
      "Interactive floor-by-floor bed allocation model handling shared rooms, transfers, and notices.",
      "Scheduled invoice dispatch pipeline generating monthly rent notices and deposit ledgers.",
      "Multi-branch property switching so owners inspect occupancy across buildings in one place.",
    ],
    keyFeatures: [
      "Visual floor-by-floor bed matrix (vacant, occupied, notice, reserved)",
      "Automated monthly rent invoice dispatch with payment link generation",
      "Digital KYC verification records and lease agreement tracking",
      "Resident meal preference tally management",
      "Deposit refund reconciliation and room inspection checklists",
    ],
    deliverables: [
      "Branch Manager Dashboard",
      "Owner Multi-Property Overview",
      "Tenant Verification Portal",
    ],
    techStack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    previewType: "pg-management",
    featuredOnHome: true,
  },
  {
    slug: "concept-branch-dispatch",
    id: "concept-branch-dispatch",
    kind: "capability-concept",
    name: "Multi-Branch Dispatch & Inventory Blueprint",
    subtitle: "Capability Concept — Operations & Field Logistics Architecture",
    category: "Capability Concepts",
    clientType: "Distribution, Warehousing & Multi-Site Service Teams (Concept Model)",
    status: "Capability Demonstration",
    year: "Architecture Model",
    summary:
      "A reference architecture blueprint demonstrating how OneSash structures stock allocation, dispatch manifests, and offline-capable mobile field confirmations for multi-branch operators.",
    businessProblem:
      "Regional teams frequently reconcile stock transfers via phone calls and end-of-day spreadsheets, leading to unrecorded shrinkage and dispatch delays.",
    solution:
      "Designed as a unified web control room paired with offline-ready field checklists so stock transfers, vehicle manifests, and delivery sign-offs stay synchronized.",
    architectureHighlights: [
      "Demonstrates transactional stock reservation locking before dispatch manifest issuance.",
      "Models offline mobile proof-of-delivery queues syncing back to central PostgreSQL ledgers.",
      "Clearly labeled architecture concept—not a claimed client deployment.",
    ],
    keyFeatures: [
      "Cross-warehouse stock visibility with reservation holds",
      "Dispatch manifest routing and vehicle handoff logs",
      "Offline-tolerant mobile field confirmation workflow",
      "Exception flagging for partial deliveries or returns",
    ],
    deliverables: [
      "Control Tower Web Prototype Spec",
      "Offline Field App Data Model",
      "Inventory Ledger Architecture",
    ],
    techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Offline Sync Patterns"],
    previewType: "concept-operations",
    featuredOnHome: false,
  },
  {
    slug: "concept-reconciliation-console",
    id: "concept-reconciliation-console",
    kind: "capability-concept",
    name: "Automated Billing & Ledger Reconciliation Model",
    subtitle: "Capability Concept — Finance & Workflow Automation Blueprint",
    category: "Capability Concepts",
    clientType: "Recurring Service Businesses & Multi-Cycle Billing Teams (Concept Model)",
    status: "Capability Demonstration",
    year: "Architecture Model",
    summary:
      "An architectural reference showing how OneSash engineers deterministic billing schedules, webhook payment matching, and audit-ready financial statements.",
    businessProblem:
      "Finance staff spend days matching bank transfer references, partial payments, and credit notes manually against issued invoices.",
    solution:
      "Structured as an event-driven ledger model with idempotent webhook handlers, exception review queues, and automated PDF statement dispatch.",
    architectureHighlights: [
      "Demonstrates double-entry state tracking and immutable audit event records.",
      "Models automated payment-link matching and exception triage queues.",
      "Clearly labeled architecture concept—not a claimed client deployment.",
    ],
    keyFeatures: [
      "Automated recurring invoice scheduling with prorated rules",
      "Webhook settlement matching with manual review queue for mismatches",
      "Automated PDF statement and receipt dispatch",
      "Accountant-ready structured CSV / summary exports",
    ],
    deliverables: [
      "Ledger State Schema",
      "Webhook Reconciliation Blueprint",
      "Finance Review UI Model",
    ],
    techStack: ["TypeScript", "PostgreSQL", "Node.js Workers", "PDF Generation"],
    previewType: "concept-finance",
    featuredOnHome: false,
  },
];

export function getWorkBySlug(slug: string): WorkEntry | undefined {
  return WORK_ENTRIES.find((item) => item.slug === slug || item.id === slug);
}

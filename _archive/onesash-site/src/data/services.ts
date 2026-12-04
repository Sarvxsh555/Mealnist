export interface ServiceCapabilityExample {
  title: string;
  context: string;
  referenceProjectSlug?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  legacySlugs?: string[];
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  whatItMeans: string;
  businessProblems: string[];
  whatCanBeBuilt: string[];
  approachSteps: {
    phase: string;
    detail: string;
  }[];
  capabilityExamples: ServiceCapabilityExample[];
  verifiedTechnologies: string[];
  ctaLabel: string;
  architectureLayerId: "design" | "frontend" | "backend" | "automation" | "cloud";
}

export interface ArchitectureLayer {
  id: "design" | "frontend" | "backend" | "automation" | "cloud";
  code: string;
  title: string;
  role: string;
  connectsTo: string;
  responsibilities: string[];
  linkedServiceSlug: string;
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: "design",
    code: "L1",
    title: "Experience & Information Architecture",
    role: "Maps real operational workflows into intuitive roles, screen hierarchies, and responsive interfaces.",
    connectsTo: "Feeds component contracts and state boundaries into Frontend Engineering.",
    responsibilities: [
      "Role-based permission & screen mapping",
      "Operator-first forms, tables, and keyboard flows",
      "Accessible, responsive layout systems",
    ],
    linkedServiceSlug: "web-development",
  },
  {
    id: "frontend",
    code: "L2",
    title: "Web & Mobile Interfaces",
    role: "Delivers fast browser portals, dashboards, and iOS/Android field tools with predictable state.",
    connectsTo: "Communicates via typed REST/WebSocket contracts with Backend Logic.",
    responsibilities: [
      "React & TypeScript web applications",
      "iOS & Android mobile experiences with offline sync",
      "Real-time operational consoles & display boards",
    ],
    linkedServiceSlug: "mobile-app-development",
  },
  {
    id: "backend",
    code: "L3",
    title: "Core Business Logic & Data Layer",
    role: "Enforces domain rules, ACID-safe ledgers, access control, and structured relational models.",
    connectsTo: "Emits domain events to Automation pipelines and persists inside Cloud Storage.",
    responsibilities: [
      "PostgreSQL & relational ledger schemas",
      "Custom APIs in Node.js or Python / FastAPI",
      "Audit logs, PDF generation & RBAC enforcement",
    ],
    linkedServiceSlug: "custom-software-development",
  },
  {
    id: "automation",
    code: "L4",
    title: "Workflow Automation & Intelligence",
    role: "Eliminates repetitive manual handoffs through scheduled triggers, webhooks, and document parsing.",
    connectsTo: "Synchronizes external payment, messaging, and document channels back into Core Logic.",
    responsibilities: [
      "Automated invoice dispatch & payment tracking",
      "WhatsApp & email notification triggers",
      "Deterministic document & causelist parsing pipelines",
    ],
    linkedServiceSlug: "business-automation",
  },
  {
    id: "cloud",
    code: "L5",
    title: "Cloud Infrastructure & Ongoing Support",
    role: "Containerizes services, automates deployments, guards backups, and keeps systems maintainable.",
    connectsTo: "Hosts and monitors every layer above across staging and production environments.",
    responsibilities: [
      "Dockerized deployments on AWS & DigitalOcean",
      "CI/CD build & release pipelines",
      "Automated database backups & long-term maintenance",
    ],
    linkedServiceSlug: "cloud-infrastructure",
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "custom-software",
    slug: "custom-software-development",
    legacySlugs: ["custom-software"],
    code: "01",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    tagline: "Software engineered strictly around your operational workflows and domain rules.",
    summary:
      "Bespoke operations systems, internal management platforms, and domain-specific software built when off-the-shelf tools force awkward workarounds.",
    whatItMeans:
      "Off-the-shelf SaaS products are built for average workflows. When your business runs on multi-step approvals, nuanced billing structures, chamber dockets, or specialized compliance logs, adapting to generic tools creates manual spreadsheets and duplicated effort. Custom software development builds a unified digital foundation tailored to your actual business logic—with full source code ownership.",
    businessProblems: [
      "Fragmented spreadsheets, WhatsApp threads, and paper ledgers that lose operational traceability.",
      "Expensive per-seat SaaS subscriptions that still fail to model your core pricing or approval rules.",
      "Disconnected internal tools where staff re-enter the same customer or billing records repeatedly.",
      "Lack of granular role permissions for branch managers, associates, accountants, and administrators.",
    ],
    whatCanBeBuilt: [
      "Business-specific ERP and multi-branch operations platforms",
      "Custom internal management portals and inventory ledgers",
      "Workflow-driven ticketing, SLA tracking, and approval engines",
      "Role-based case management, billing, and document repositories",
      "Direct integrations with payment gateways, GST/accounting exports, and messaging APIs",
    ],
    approachSteps: [
      {
        phase: "Operational Shadowing",
        detail: "We trace how information, approvals, invoices, and exceptions actually move across your team today.",
      },
      {
        phase: "Relational Data Architecture",
        detail: "We model entities, constraints, and audit trails first so financial and operational records stay consistent.",
      },
      {
        phase: "Modular Delivery",
        detail: "We build and release working modules incrementally so your team validates real workflows early.",
      },
    ],
    capabilityExamples: [
      {
        title: "Apar Crown — Apartment & Facility Operations",
        context: "Unified maintenance fee ledger, resident ticketing, facility booking, and gate logging.",
        referenceProjectSlug: "apar-crown",
      },
      {
        title: "Law Throne — Legal Practice CRM",
        context: "Hearing diary sync, confidential document vaults, associate permissions, and retainer ledgers.",
        referenceProjectSlug: "law-throne",
      },
    ],
    verifiedTechnologies: ["React", "TypeScript", "Node.js", "Python / FastAPI", "PostgreSQL", "Redis"],
    ctaLabel: "Discuss Custom Software",
    architectureLayerId: "backend",
  },
  {
    id: "web-development",
    slug: "web-development",
    code: "02",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    tagline: "Fast, accessible React and TypeScript platforms engineered for daily business operations.",
    summary:
      "Modern browser-based applications, interactive client portals, administrative dashboards, and full-stack platforms built for clarity and speed.",
    whatItMeans:
      "Your web application is often the primary workspace for both your internal operators and your customers. We engineer responsive, accessible frontends paired with modular backend APIs so complex tables, live status boards, and multi-step forms feel immediate across desktop and mobile browsers.",
    businessProblems: [
      "Sluggish legacy web portals that stall during peak operational hours or large data queries.",
      "Unintuitive admin interfaces that slow down onboarding and cause staff entry errors.",
      "Inconsistent mobile browser experiences for customers placing orders, paying invoices, or checking status.",
      "Fragile frontend codebases without type safety that break whenever new features are added.",
    ],
    whatCanBeBuilt: [
      "Interactive administrative dashboards and analytical reporting consoles",
      "Customer self-service portals for billing, bookings, and document retrieval",
      "Real-time operational views powered by WebSockets (kitchen displays, live queues)",
      "Progressive web ordering and service interfaces requiring zero app-store install",
      "Full-stack SaaS and multi-tenant B2B web platforms",
    ],
    approachSteps: [
      {
        phase: "Typed Component Architecture",
        detail: "React and TypeScript codebases structured with clean boundaries, strict types, and reusable UI primitives.",
      },
      {
        phase: "Responsive & Keyboard-Ready UI",
        detail: "Every interface is designed for mobile touch ergonomics as well as high-density desktop operator workflows.",
      },
      {
        phase: "Full-Stack API Cohesion",
        detail: "Predictable validation, caching, and WebSocket real-time state shared cleanly between client and server.",
      },
    ],
    capabilityExamples: [
      {
        title: "QR Food Processing & Kitchen Display System",
        context: "Instant browser table ordering paired with live multi-station WebSocket kitchen routing.",
        referenceProjectSlug: "qr-food-processing",
      },
      {
        title: "Executive & Multi-Property Dashboards",
        context: "Unified branch occupancy, rent reconciliation, and operational drill-downs.",
        referenceProjectSlug: "pg-management",
      },
    ],
    verifiedTechnologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "WebSockets", "PostgreSQL"],
    ctaLabel: "Plan a Web Application",
    architectureLayerId: "frontend",
  },
  {
    id: "mobile-apps",
    slug: "mobile-app-development",
    legacySlugs: ["mobile-apps"],
    code: "03",
    title: "Mobile Application Development",
    shortTitle: "Mobile Platforms",
    tagline: "Dependable iOS and Android applications engineered for field reliability and customer ease.",
    summary:
      "Mobile-first applications for iOS and Android featuring offline resilience, push notifications, and seamless synchronization with core backend systems.",
    whatItMeans:
      "Field staff, security personnel, property managers, and end customers often operate away from desks and stable broadband. We engineer mobile applications for iOS and Android that connect cleanly to your backend systems, stay responsive under poor connectivity, and handle critical notifications reliably.",
    businessProblems: [
      "Field teams unable to log inspections, deliveries, or gate passes in basements or low-signal zones.",
      "Sluggish wrapped web views that deliver jerky scrolling and frustrated mobile users.",
      "Delayed approvals because critical alerts stay buried in email rather than reaching staff devices.",
      "Disconnected mobile apps whose records fall out of sync with the main admin database.",
    ],
    whatCanBeBuilt: [
      "iOS and Android customer companion applications (bookings, payments, live status)",
      "Field inspection, security gate, and delivery check-in mobile tools",
      "Offline-first synchronization architectures with local SQLite queues",
      "Transactional push notification workflows (APNs and FCM)",
      "Biometric sign-in and secure token storage integrated with backend APIs",
    ],
    approachSteps: [
      {
        phase: "Connectivity & Field Profiling",
        detail: "We design local caching and conflict-safe sync queues around real network conditions on site.",
      },
      {
        phase: "Mobile-First Ergonomics",
        detail: "Thumb-friendly targets, focused workflows, and minimal steps for busy on-the-move operators.",
      },
      {
        phase: "Unified Backend Sync",
        detail: "Mobile clients share authenticated API contracts and push notification hooks with your web portal.",
      },
    ],
    capabilityExamples: [
      {
        title: "Resident & Gate Security Companion Flows",
        context: "Visitor notifications, approval badges, and maintenance billing from mobile devices.",
        referenceProjectSlug: "apar-crown",
      },
      {
        title: "Tenant Onboarding & Check-In Workflows",
        context: "Mobile-ready KYC document capture, room allocation checks, and rent payment links.",
        referenceProjectSlug: "pg-management",
      },
    ],
    verifiedTechnologies: ["iOS & Android", "Offline SQLite Sync", "APNs & FCM Push", "REST & WebSockets", "TypeScript"],
    ctaLabel: "Discuss a Mobile App",
    architectureLayerId: "frontend",
  },
  {
    id: "business-automation",
    slug: "business-automation",
    legacySlugs: ["process-automation", "ai-integration"],
    code: "04",
    title: "Business Process Automation",
    shortTitle: "Business Automation",
    tagline: "Eliminate manual handoffs across billing, documents, messaging, and reporting.",
    summary:
      "Event-driven automation, system synchronization, automated billing/reporting, and deterministic document pipelines that remove clerical friction.",
    whatItMeans:
      "When a payment clears, an order closes, or a hearing updates, your software—not a staff member copying between tabs—should generate receipts, update ledgers, dispatch notifications, and log audit entries. We automate repetitive multi-step workflows and document-heavy bottlenecks reliably.",
    businessProblems: [
      "Staff spending hours manually generating PDF invoices, receipts, and daily summary sheets.",
      "Delayed rent or retainer collections due to manual follow-ups over chat or phone.",
      "Data transcription errors when copying details across PDFs, dockets, billing tools, and spreadsheets.",
      "Silently missed tasks because cross-system webhooks or escalation reminders do not exist.",
    ],
    whatCanBeBuilt: [
      "Automated monthly billing engines, invoice dispatch, and UPI/payment reconciliations",
      "WhatsApp and email transactional notification & reminder pipelines",
      "Dynamic PDF generation for receipts, agreements, and audit reports",
      "Cross-system webhook synchronization between portals, CRM, and accounting exports",
      "Deterministic document & OCR ingestion pipelines for structured data extraction",
    ],
    approachSteps: [
      {
        phase: "Bottleneck Mapping",
        detail: "We identify the highest-volume manual handoffs where human re-entry causes delays or errors.",
      },
      {
        phase: "Idempotent Event Pipelines",
        detail: "We build queued, retry-safe jobs so duplicate triggers never corrupt financial records.",
      },
      {
        phase: "Human-in-the-Loop Controls",
        detail: "Operators get clear audit logs, exception queues, and override controls whenever judgment is needed.",
      },
    ],
    capabilityExamples: [
      {
        title: "Automated Causelist & Docket Sync",
        context: "Synchronizing court schedules and milestone alerts inside Law Throne.",
        referenceProjectSlug: "law-throne",
      },
      {
        title: "Automated Monthly Billing & WhatsApp Links",
        context: "Generating itemized dues and payment tracking across Apar Crown and PG Management.",
        referenceProjectSlug: "pg-management",
      },
    ],
    verifiedTechnologies: ["Node.js Workers", "Webhooks", "PDF Engines", "PostgreSQL", "OCR / Structured Parsing"],
    ctaLabel: "Automate Your Workflows",
    architectureLayerId: "automation",
  },
  {
    id: "cloud-infrastructure",
    slug: "cloud-infrastructure",
    legacySlugs: ["cloud-solutions"],
    code: "05",
    title: "Cloud Infrastructure & Engineering",
    shortTitle: "Cloud Infrastructure",
    tagline: "Dependable hosting, containerized deployments, automated backups, and system architecture.",
    summary:
      "Clean cloud architecture, Dockerized deployments, CI/CD release pipelines, and database backup strategies built for maintainability and scale.",
    whatItMeans:
      "Good software needs a reliable home in production. We configure clean server environments, containerize services, automate code deployments, harden SSL/TLS & access controls, and set up automated database backups so your application stays predictable as usage grows.",
    businessProblems: [
      "Manual server updates via SSH that cause configuration drift and broken production releases.",
      "Unverified or missing database backup schedules putting business records at risk.",
      "Slow query response times and resource spikes during busy operating hours.",
      "Unclear infrastructure setups that leave the business dependent on a single contractor's laptop.",
    ],
    whatCanBeBuilt: [
      "Dockerized application deployments across AWS, DigitalOcean, or managed cloud hosts",
      "Automated CI/CD build, test, and deployment pipelines (e.g., GitHub Actions)",
      "Managed PostgreSQL & Redis setups with scheduled encrypted backups",
      "Reverse proxy, SSL/TLS termination, rate limiting, and structured application logging",
      "Staging and preview environments cleanly separated from production data",
    ],
    approachSteps: [
      {
        phase: "Architecture Sizing",
        detail: "We design lean infrastructure suited to your actual workload without over-engineered cloud bloat.",
      },
      {
        phase: "Reproducible Environments",
        detail: "Infrastructure configuration and Dockerfiles live in version control so environments can be rebuilt cleanly.",
      },
      {
        phase: "Observability & Recovery",
        detail: "Health checks, structured error logs, and verified backup restoration drills protect operational continuity.",
      },
    ],
    capabilityExamples: [
      {
        title: "Multi-Container Backend & Storage Setup",
        context: "Isolated API containers, PostgreSQL persistence, and private S3 document buckets.",
        referenceProjectSlug: "law-throne",
      },
      {
        title: "Real-Time Socket & Cache Topology",
        context: "Low-latency WebSocket routing and Redis caching for live operational apps.",
        referenceProjectSlug: "qr-food-processing",
      },
    ],
    verifiedTechnologies: ["Docker", "Linux", "AWS", "DigitalOcean", "GitHub Actions", "PostgreSQL", "S3 Storage"],
    ctaLabel: "Review Infrastructure Needs",
    architectureLayerId: "cloud",
  },
  {
    id: "software-maintenance",
    slug: "software-maintenance",
    code: "06",
    title: "Software Maintenance & Support",
    shortTitle: "Maintenance & Support",
    tagline: "Keep existing applications healthy, secure, responsive, and evolving with your business.",
    summary:
      "Structured engineering support for existing software—bug resolution, dependency upgrades, performance tuning, and ongoing feature expansion.",
    whatItMeans:
      "Software is never truly finished the day it launches. Frameworks evolve, operational rules shift, data volumes grow, and bugs surface under real usage. OneSash steps in to stabilize, refactor, debug, and extend existing web or backend applications with disciplined engineering care.",
    businessProblems: [
      "Original contractors have moved on, leaving behind undocumented code nobody wants to touch.",
      "Accumulated technical debt, slow database queries, or outdated packages blocking new features.",
      "Production defects or security updates piling up without an engineering partner to resolve them.",
      "Need for steady incremental enhancements without paying for a full-time in-house team immediately.",
    ],
    whatCanBeBuilt: [
      "Codebase audits, architecture documentation, and incremental TypeScript refactoring",
      "Root-cause debugging and defect resolution in live React, Node.js, or Python systems",
      "Database indexing, query optimization, and frontend bundle speed improvements",
      "Security patching, dependency updates, and environment hardening",
      "Ongoing scoped feature delivery aligned with changing operational requirements",
    ],
    approachSteps: [
      {
        phase: "Diagnostic Audit",
        detail: "We inspect the repository, schema, dependencies, and logs to map risks before touching production code.",
      },
      {
        phase: "Stabilize & Document",
        detail: "We address urgent failure points, add automated checks around critical paths, and restore deployment safety.",
      },
      {
        phase: "Steady Evolution",
        detail: "We collaborate directly with your team on prioritized improvements and predictable engineering maintenance.",
      },
    ],
    capabilityExamples: [
      {
        title: "Legacy Module Stabilization",
        context: "Auditing schemas, resolving bottleneck queries, and adding regression test coverage.",
      },
      {
        title: "Post-Launch Feature Iteration",
        context: "Expanding live portals with new reports, role rules, and third-party hooks.",
      },
    ],
    verifiedTechnologies: ["TypeScript", "React", "Node.js", "PostgreSQL", "Vitest / Testing", "CI/CD"],
    ctaLabel: "Request Engineering Support",
    architectureLayerId: "cloud",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_DATA.find(
    (s) => s.slug === slug || (s.legacySlugs && s.legacySlugs.includes(slug))
  );
}

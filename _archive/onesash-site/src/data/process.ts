export interface ProcessStage {
  number: string;
  id: string;
  title: string;
  summary: string;
  description: string;
  keyOutputs: string[];
  clientInvolvement: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: "01",
    id: "discover",
    title: "Discover",
    summary: "Understand your business rules, existing bottlenecks, and operational goals.",
    description:
      "We begin by listening closely to how your team actually operates today—where spreadsheets break down, which approvals stall, and what users need on the ground. You speak directly with engineers who ask technical and operational questions from day one.",
    keyOutputs: [
      "Workflow and bottleneck map",
      "Inventory of existing systems & spreadsheets",
      "Clarity on primary business objectives",
    ],
    clientInvolvement: "Stakeholder walkthroughs and sample operational documents.",
  },
  {
    number: "02",
    id: "define",
    title: "Define",
    summary: "Translate goals into clear scope, data architecture, and milestone priorities.",
    description:
      "Before writing application code, we define the core entities, user roles, integrations, and phased scope. Splitting larger ambitions into clean, logical releases removes ambiguity and ensures the foundation fits future growth.",
    keyOutputs: [
      "Scoped module breakdown & milestone plan",
      "Relational data model & permission matrix",
      "Integration & hosting architecture notes",
    ],
    clientInvolvement: "Review and sign-off on priority scope and business rules.",
  },
  {
    number: "03",
    id: "design",
    title: "Design",
    summary: "Shape information architecture, user journeys, and clean responsive interfaces.",
    description:
      "We structure screens around real operator tasks—fast keyboard entry on desktop, effortless thumb ergonomics on mobile, clear error states, and coherent visual hierarchy—so adoption requires minimal training.",
    keyOutputs: [
      "Screen flows & information hierarchy",
      "Interactive UI blueprints & design tokens",
      "Mobile & desktop layout specifications",
    ],
    clientInvolvement: "Early walkthrough of screen flows and navigation clarity.",
  },
  {
    number: "04",
    id: "engineer",
    title: "Engineer",
    summary: "Develop frontend interfaces, backend APIs, automation, and infrastructure cleanly.",
    description:
      "Our engineers implement typed frontends, structured backend services, database migrations, and automated workflows in clean version-controlled repositories—sharing incremental staging builds so progress is always visible.",
    keyOutputs: [
      "Production-grade TypeScript, React & API code",
      "Database schemas, migrations & seed scripts",
      "Incremental staging environment previews",
    ],
    clientInvolvement: "Hands-on review of working features in staging.",
  },
  {
    number: "05",
    id: "validate",
    title: "Validate",
    summary: "Test functional accuracy, responsiveness, edge cases, and security boundaries.",
    description:
      "Every critical workflow—billing calculations, role permissions, form validations, API error paths, and mobile viewports—is verified systematically before public or internal rollout.",
    keyOutputs: [
      "End-to-end workflow & edge-case checks",
      "Responsive desktop, tablet & mobile testing",
      "Access control & input validation audit",
    ],
    clientInvolvement: "User acceptance testing on real business scenarios.",
  },
  {
    number: "06",
    id: "launch",
    title: "Launch",
    summary: "Deploy reliably to production with documentation and full repository handover.",
    description:
      "We prepare containerized deployments, configure SSL/TLS, verify backup schedules, migrate initial operational data where required, and hand over clean repository access and architectural notes.",
    keyOutputs: [
      "Production cloud deployment & environment setup",
      "Automated backup & health monitoring config",
      "Complete source code & architecture handover",
    ],
    clientInvolvement: "Go-live readiness sign-off and operator onboarding.",
  },
  {
    number: "07",
    id: "support",
    title: "Support",
    summary: "Provide ongoing engineering care, improvements, and maintenance as agreed.",
    description:
      "As real users work with the software every day, new operational needs emerge. We remain available for scoped maintenance, defect resolution, performance tuning, and subsequent feature phases according to the engagement agreement.",
    keyOutputs: [
      "Structured issue triage & maintenance releases",
      "Dependency security updates & query tuning",
      "Iterative feature expansion over time",
    ],
    clientInvolvement: "Prioritized enhancement requests and periodic check-ins.",
  },
];

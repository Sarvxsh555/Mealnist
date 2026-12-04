export interface Differentiator {
  code: string;
  title: string;
  description: string;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export const WHY_ONESASH: Differentiator[] = [
  {
    code: "01",
    title: "Built Around Your Actual Operations",
    description:
      "We do not force your team into rigid templates. Every data model, permission boundary, and screen reflects how your business operates day to day.",
  },
  {
    code: "02",
    title: "Thoughtful, Maintainable Engineering",
    description:
      "Typed codebases, normalized databases, clean module boundaries, and readable documentation ensure your software stays adaptable years after launch.",
  },
  {
    code: "03",
    title: "Direct Collaboration With Builders",
    description:
      "You speak directly with the engineers architecting and writing your system—eliminating telephone-game misunderstandings and account-manager layers.",
  },
  {
    code: "04",
    title: "Scalable Architecture Without Bloat",
    description:
      "We engineer clean foundations ready to expand module by module—avoiding fragile prototypes and over-engineered infrastructure bills alike.",
  },
  {
    code: "05",
    title: "Clear, Transparent Communication",
    description:
      "Scope boundaries, trade-offs, staging reviews, and honest status updates keep every stakeholder aligned from initial discovery through launch.",
  },
  {
    code: "06",
    title: "Practical Business Outcomes & Ownership",
    description:
      "We focus on removing clerical friction, reducing errors, and delivering clean source code repositories you control completely.",
  },
];

export const ABOUT_CONTENT = {
  headline: "Built Around Ideas. Driven by Engineering.",
  intro:
    "OneSash is an independent custom software engineering studio operating from Chennai and Bengaluru, India. We partner with founders and businesses to transform complex operational ideas into practical, durable digital systems.",
  story: [
    "Businesses seeking bespoke software often face an unhelpful divide: large outsourcing agencies that treat projects as impersonal tickets across layers of middle management, or short-term contractors whose code becomes unmaintainable months after delivery.",
    "We built OneSash to operate differently—as a focused engineering partner. We take time to understand how requests, invoices, inventory, cases, or customer interactions move through your organization before writing a single line of code.",
    "From residential facility ERPs and legal chamber CRMs to real-time kitchen routing engines and automated property billing platforms, our engineering work prioritizes reliability, clarity for daily operators, and clean long-term maintainability.",
  ],
  principles: [
    {
      title: "Clarity Before Code",
      detail:
        "Clear system boundaries, data schemas, and operational edge cases are resolved up front rather than patched hastily late in delivery.",
    },
    {
      title: "Pragmatic Technology Choices",
      detail:
        "We favor proven, well-understood stacks—React, TypeScript, Node.js, Python, PostgreSQL, and containerized cloud environments—selected for maintainability over hype.",
    },
    {
      title: "Full Ownership & Clean Handover",
      detail:
        "Clients retain ownership of their source code, relational schemas, and deployment configurations—free from proprietary lock-in.",
    },
  ],
};

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    heading: "1. Overview",
    paragraphs: [
      "OneSash respects your privacy and handles project inquiries responsibly. This Privacy Policy describes what information we collect through https://www.onesash.co.in/ and how it is used.",
    ],
  },
  {
    heading: "2. Information You Voluntarily Share",
    paragraphs: [
      "When you submit an inquiry form, email us, or message us via phone or WhatsApp, we receive only the details you choose to provide:",
    ],
    bullets: [
      "Your full name, company name, business email address, and phone number.",
      "Project overview, service selection, optional budget/timeline preferences, reference links, and optional brief attachments.",
    ],
  },
  {
    heading: "3. How Information Is Used",
    paragraphs: [
      "Submitted inquiry details and attached documents are used solely to review your technical requirements, prepare an engineering assessment or proposal, and communicate with you directly regarding your project.",
      "OneSash does not sell, rent, or distribute contact information or confidential project briefs to third-party marketing lists.",
    ],
  },
  {
    heading: "4. Handling of Attached Files",
    paragraphs: [
      "Brief attachments uploaded via our contact form are processed strictly in protected server handling paths and are never placed into publicly served web directories.",
    ],
  },
  {
    heading: "5. Contact Regarding Privacy",
    paragraphs: [
      "To request deletion or modification of inquiry details you have shared with us, email onesash.contact@gmail.com.",
    ],
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: "1. Acceptance of Terms",
    paragraphs: [
      "By accessing or using https://www.onesash.co.in/, you agree to these Terms of Service. If you do not agree, please discontinue use of the website.",
    ],
  },
  {
    heading: "2. Informational & Capability Content",
    paragraphs: [
      "Descriptions of services, architectural capabilities, and concept illustrations on this website are provided for informational purposes to explain OneSash's software engineering capabilities.",
      "Specific deliverables, timelines, pricing, and ongoing support commitments are governed exclusively by signed project proposals or service agreements between OneSash and the client.",
    ],
  },
  {
    heading: "3. Client Intellectual Property",
    paragraphs: [
      "Unless explicitly agreed otherwise in a separate written contract, intellectual property rights for bespoke software built for clients are governed by the executed engagement contract, under which OneSash structures full repository and codebase ownership transfer upon agreed milestones.",
    ],
  },
  {
    heading: "4. Website Intellectual Property",
    paragraphs: [
      "The OneSash brand mark, original website code, interactive visualizations, and editorial copy remain the property of OneSash.",
    ],
  },
];

export const SECURITY_SECTIONS: LegalSection[] = [
  {
    heading: "1. Secure Engineering Practices",
    paragraphs: [
      "Security is integrated into our architecture, validation layers, and deployment configurations rather than treated as a post-launch checklist.",
    ],
    bullets: [
      "Server-side schema and input validation across all API endpoints.",
      "Role-based access control (RBAC) enforcing least-privilege boundaries.",
      "Protected memory-only or private handling for uploaded files—never exposing sensitive assets in static public paths.",
      "Environment-variable isolation so credentials and API secrets are never bundled into frontend code.",
    ],
  },
  {
    heading: "2. Infrastructure & Data Hygiene",
    paragraphs: [
      "For applications we deploy and maintain, we configure TLS/HTTPS transport encryption, rate limiting on public endpoints, and scheduled encrypted database backups tailored to the application's risk profile.",
    ],
  },
  {
    heading: "3. Responsible Reporting",
    paragraphs: [
      "If you discover a security concern affecting OneSash properties or systems, please report it directly to onesash.contact@gmail.com so our engineers can investigate promptly.",
    ],
  },
];

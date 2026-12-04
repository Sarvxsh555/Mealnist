import { useId, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Paperclip,
  Phone,
  X,
} from "lucide-react";
import { SEOHead } from "../components/SEOHead";
import { SITE_CONFIG } from "../data/siteConfig";
import { SERVICES_DATA } from "../data/services";

interface ContactFormState {
  fullName: string;
  businessEmail: string;
  phoneNumber: string;
  companyName: string;
  serviceRequired: string;
  projectOverview: string;
  estimatedBudget: string;
  expectedTimeline: string;
  referenceLinks: string;
  honeypot: string;
}

type FieldErrors = Partial<Record<keyof ContactFormState | "attachment", string>>;

type SubmissionOutcome =
  | {
      status: "email_sent";
      referenceId: string;
      message: string;
    }
  | {
      status: "fallback_required";
      reason: "relay_pending" | "static_or_network";
      referenceId?: string;
      message: string;
    };

const SERVICE_OPTIONS = [
  ...SERVICES_DATA.map((s) => s.title),
  "Solution Architecture / Discovery",
];

const BUDGET_OPTIONS = [
  "Under ₹1,00,000 / $1,200",
  "₹1,00,000 – ₹3,00,000 / $1,200 – $3,500",
  "₹3,00,000 – ₹8,00,000 / $3,500 – $10,000",
  "₹8,00,000+ / $10,000+",
  "Not decided yet — let's scope first",
];

const TIMELINE_OPTIONS = [
  "Exploratory / Planning Stage",
  "Within 4–8 weeks",
  "2–4 months",
  "4+ months / Multi-phase",
];

const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx", ".txt", ".md", ".png", ".jpg", ".jpeg"];

export function ContactPage() {
  const formId = useId();
  const location = useLocation();
  const preselected = (location.state as { preselectedService?: string } | null)
    ?.preselectedService;

  const initialService =
    preselected && SERVICE_OPTIONS.includes(preselected)
      ? preselected
      : SERVICE_OPTIONS[0];

  const [form, setForm] = useState<ContactFormState>({
    fullName: "",
    businessEmail: "",
    phoneNumber: "",
    companyName: "",
    serviceRequired: initialService,
    projectOverview: "",
    estimatedBudget: "",
    expectedTimeline: "",
    referenceLinks: "",
    honeypot: "",
  });

  const [attachment, setAttachment] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<SubmissionOutcome | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const startedAtRef = useRef<number>(Date.now());
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formattedBriefText = useMemo(() => {
    const lines = [
      `OneSash Project Enquiry`,
      `-----------------------`,
      `Name: ${form.fullName}`,
      `Email: ${form.businessEmail}`,
      form.phoneNumber ? `Phone: ${form.phoneNumber}` : null,
      form.companyName ? `Company: ${form.companyName}` : null,
      `Service Required: ${form.serviceRequired}`,
      form.estimatedBudget ? `Estimated Budget: ${form.estimatedBudget}` : null,
      form.expectedTimeline ? `Expected Timeline: ${form.expectedTimeline}` : null,
      form.referenceLinks ? `Reference Links: ${form.referenceLinks}` : null,
      attachment ? `Attachment Selected: ${attachment.name}` : null,
      ``,
      `Project Overview:`,
      form.projectOverview,
    ];
    return lines.filter((line): line is string => line !== null).join("\n");
  }, [form, attachment]);

  const mailtoDispatchHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Project Enquiry: ${form.serviceRequired} — ${form.companyName || form.fullName}`
    );
    const body = encodeURIComponent(formattedBriefText);
    return `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`;
  }, [formattedBriefText, form.serviceRequired, form.companyName, form.fullName]);

  const whatsappDispatchHref = useMemo(() => {
    const text = encodeURIComponent(formattedBriefText);
    return `https://wa.me/${SITE_CONFIG.contact.whatsappDigits}?text=${text}`;
  }, [formattedBriefText]);

  const validate = (): boolean => {
    const nextErrors: FieldErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!form.businessEmail.trim()) {
      nextErrors.businessEmail = "Please enter your business email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail.trim())) {
      nextErrors.businessEmail = "Please enter a valid email address.";
    }
    if (form.phoneNumber.trim() && !/^[+\d\s()-]{7,20}$/.test(form.phoneNumber.trim())) {
      nextErrors.phoneNumber = "Please enter a valid phone number including digits.";
    }
    if (!form.companyName.trim()) {
      nextErrors.companyName = "Please enter your company or project name.";
    }
    if (!form.projectOverview.trim() || form.projectOverview.trim().length < 20) {
      nextErrors.projectOverview =
        "Please share a short project overview (at least 20 characters).";
    }
    if (form.referenceLinks.trim()) {
      const tokens = form.referenceLinks
        .split(/[\s,]+/)
        .map((t) => t.trim())
        .filter(Boolean);
      const invalid = tokens.some((token) => {
        try {
          const u = new URL(token.startsWith("http") ? token : `https://${token}`);
          return !u.hostname.includes(".");
        } catch {
          return true;
        }
      });
      if (invalid) {
        nextErrors.referenceLinks =
          "Please enter valid URLs separated by commas or spaces.";
      }
    }

    if (attachment) {
      const lower = attachment.name.toLowerCase();
      const hasAllowedExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
      if (!hasAllowedExt) {
        nextErrors.attachment = `Unsupported file type. Allowed: ${ALLOWED_EXTENSIONS.join(", ")}`;
      } else if (attachment.size > MAX_ATTACHMENT_BYTES) {
        nextErrors.attachment = "File exceeds the 5 MB limit.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setAttachment(file);
    if (errors.attachment) {
      setErrors((prev) => ({ ...prev, attachment: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOutcome(null);

    if (!validate()) return;

    setSubmitting(true);

    try {
      const endpoint =
        (import.meta.env.VITE_CONTACT_API_URL as string | undefined)?.trim() ||
        "/api/contact";

      const payload = new FormData();
      payload.append("fullName", form.fullName.trim());
      payload.append("businessEmail", form.businessEmail.trim());
      payload.append("phoneNumber", form.phoneNumber.trim());
      payload.append("companyName", form.companyName.trim());
      payload.append("serviceRequired", form.serviceRequired);
      payload.append("projectOverview", form.projectOverview.trim());
      payload.append("estimatedBudget", form.estimatedBudget);
      payload.append("expectedTimeline", form.expectedTimeline);
      payload.append("referenceLinks", form.referenceLinks.trim());
      payload.append("honeypot", form.honeypot);
      payload.append("startedAt", String(startedAtRef.current));
      if (attachment) {
        payload.append("attachment", attachment);
      }

      const response = await fetch(endpoint, {
        method: "POST",
        body: payload,
      });

      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        // Static deployment or proxy unreachable returning HTML
        setOutcome({
          status: "fallback_required",
          reason: "static_or_network",
          message:
            "Automated server relay is not active on this static host. Your brief has been validated—complete dispatch directly via Email or WhatsApp below.",
        });
        return;
      }

      const data = (await response.json()) as {
        ok?: boolean;
        mode?: "email_sent" | "relay_pending";
        referenceId?: string;
        message?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
          return;
        }
        setOutcome({
          status: "fallback_required",
          reason: "static_or_network",
          message:
            data.message ||
            "The server could not process the automated relay right now. Use direct Email or WhatsApp dispatch below without losing your brief.",
        });
        return;
      }

      if (data.mode === "email_sent") {
        setOutcome({
          status: "email_sent",
          referenceId: data.referenceId || "OS-RECEIVED",
          message:
            data.message ||
            "Your project brief has been delivered to OneSash's engineering inbox.",
        });
      } else {
        setOutcome({
          status: "fallback_required",
          reason: "relay_pending",
          referenceId: data.referenceId,
          message:
            data.message ||
            "Your brief passed validation, but automated mail credentials are not configured on this server environment. Complete delivery directly via Email or WhatsApp below.",
        });
      }
    } catch {
      setOutcome({
        status: "fallback_required",
        reason: "static_or_network",
        message:
          "Could not reach the backend mail endpoint. Your validated brief is ready below—send it directly via Email or WhatsApp in one click.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBriefText);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      // Clipboard unsupported
    }
  };

  const resetForm = () => {
    setForm({
      fullName: "",
      businessEmail: "",
      phoneNumber: "",
      companyName: "",
      serviceRequired: SERVICE_OPTIONS[0],
      projectOverview: "",
      estimatedBudget: "",
      expectedTimeline: "",
      referenceLinks: "",
      honeypot: "",
    });
    setAttachment(null);
    setErrors({});
    setOutcome(null);
    startedAtRef.current = Date.now();
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <>
      <SEOHead
        title="Start a Project — Contact OneSash | Chennai & Bengaluru"
        description="Start a project discussion with OneSash. Reach our software engineers directly via our project brief form, email (onesash.contact@gmail.com), phone, or WhatsApp."
        path="/contact"
      />

      <main className="bg-[#FAFAF7]">
        {/* Header */}
        <section className="pt-14 pb-12 sm:pt-20 sm:pb-16 bg-[#0A0C10] text-[#FAFAF7] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#60A5FA] block">
              Start a Project
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.06] max-w-3xl">
              Let&apos;s Build Something Meaningful.
            </h1>
            <p className="text-base sm:text-lg text-[#B5BCC9] max-w-2xl leading-relaxed">
              Tell us what you&apos;re planning. We&apos;ll help you understand the right engineering approach for your business.
            </p>
          </div>
        </section>

        {/* Form & Direct Contact Split */}
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Enquiry Form Panel */}
            <div className="lg:col-span-7 bg-white border border-[#E2E0D8] rounded-2xl p-6 sm:p-10">
              {outcome?.status === "email_sent" ? (
                <div className="py-10 text-center space-y-5">
                  <div className="w-12 h-12 rounded-full bg-[#1D4ED8]/10 text-[#1D4ED8] mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-display font-semibold text-[#121418]">
                    Project Brief Sent
                  </h2>
                  <p className="text-sm text-[#525760] max-w-md mx-auto leading-relaxed">
                    {outcome.message}
                  </p>
                  <div className="inline-block px-4 py-2 rounded-lg bg-[#FAFAF7] border border-[#E2E0D8] font-mono text-xs text-[#121418]">
                    Reference: {outcome.referenceId}
                  </div>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Honest Fallback Dispatch Banner if no live mail credentials / static server */}
                  {outcome?.status === "fallback_required" && (
                    <div
                      role="status"
                      className="p-5 rounded-xl bg-[#F2F1EB] border border-[#1D4ED8]/40 space-y-4"
                    >
                      <div className="space-y-1">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#1D4ED8] font-semibold block">
                          Direct Dispatch Required
                          {outcome.referenceId ? ` · ${outcome.referenceId}` : ""}
                        </span>
                        <p className="text-xs sm:text-sm text-[#121418] leading-relaxed">
                          {outcome.message}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href={mailtoDispatchHref}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#121418] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Open Pre-Filled Email</span>
                        </a>
                        <a
                          href={whatsappDispatchHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-[#1E40AF] transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Send Brief on WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyBrief}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md border border-[#E2E0D8] bg-white text-xs font-medium text-[#121418] hover:border-[#121418] cursor-pointer transition-colors"
                        >
                          {copiedBrief ? (
                            <Check className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>{copiedBrief ? "Copied Brief" : "Copy Brief"}</span>
                        </button>
                      </div>
                      {attachment && (
                        <p className="text-[11px] text-[#525760]">
                          Note: Attach <strong className="text-[#121418]">{attachment.name}</strong> directly in your email or WhatsApp message.
                        </p>
                      )}
                    </div>
                  )}

                  {/* Honeypot field hidden from human users */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor={`${formId}-hp`}>Website</label>
                    <input
                      id={`${formId}-hp`}
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.honeypot}
                      onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor={`${formId}-fullName`}
                        className="text-xs font-semibold text-[#121418] block"
                      >
                        Full Name <span className="text-[#B91C1C]">*</span>
                      </label>
                      <input
                        id={`${formId}-fullName`}
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Karthik Subramanian"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? `${formId}-fullName-err` : undefined
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E0D8] bg-[#FAFAF7] text-sm text-[#121418] focus:bg-white focus:border-[#1D4ED8] outline-none transition-colors"
                      />
                      {errors.fullName && (
                        <p
                          id={`${formId}-fullName-err`}
                          className="text-xs text-[#B91C1C]"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor={`${formId}-businessEmail`}
                        className="text-xs font-semibold text-[#121418] block"
                      >
                        Business Email <span className="text-[#B91C1C]">*</span>
                      </label>
                      <input
                        id={`${formId}-businessEmail`}
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="name@company.com"
                        value={form.businessEmail}
                        onChange={(e) => {
                          setForm({ ...form, businessEmail: e.target.value });
                          if (errors.businessEmail)
                            setErrors({ ...errors, businessEmail: undefined });
                        }}
                        aria-invalid={Boolean(errors.businessEmail)}
                        aria-describedby={
                          errors.businessEmail ? `${formId}-email-err` : undefined
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E0D8] bg-[#FAFAF7] text-sm text-[#121418] focus:bg-white focus:border-[#1D4ED8] outline-none transition-colors"
                      />
                      {errors.businessEmail && (
                        <p
                          id={`${formId}-email-err`}
                          className="text-xs text-[#B91C1C]"
                        >
                          {errors.businessEmail}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor={`${formId}-phone`}
                        className="text-xs font-semibold text-[#121418] block"
                      >
                        Phone Number{" "}
                        <span className="text-[#525760] font-normal">(Optional)</span>
                      </label>
                      <input
                        id={`${formId}-phone`}
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={form.phoneNumber}
                        onChange={(e) => {
                          setForm({ ...form, phoneNumber: e.target.value });
                          if (errors.phoneNumber)
                            setErrors({ ...errors, phoneNumber: undefined });
                        }}
                        aria-invalid={Boolean(errors.phoneNumber)}
                        aria-describedby={
                          errors.phoneNumber ? `${formId}-phone-err` : undefined
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E0D8] bg-[#FAFAF7] text-sm text-[#121418] focus:bg-white focus:border-[#1D4ED8] outline-none transition-colors"
                      />
                      {errors.phoneNumber && (
                        <p
                          id={`${formId}-phone-err`}
                          className="text-xs text-[#B91C1C]"
                        >
                          {errors.phoneNumber}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor={`${formId}-company`}
                        className="text-xs font-semibold text-[#121418] block"
                      >
                        Company Name <span className="text-[#B91C1C]">*</span>
                      </label>
                      <input
                        id={`${formId}-company`}
                        type="text"
                        required
                        autoComplete="organization"
                        placeholder="Your business or organization"
                        value={form.companyName}
                        onChange={(e) => {
                          setForm({ ...form, companyName: e.target.value });
                          if (errors.companyName)
                            setErrors({ ...errors, companyName: undefined });
                        }}
                        aria-invalid={Boolean(errors.companyName)}
                        aria-describedby={
                          errors.companyName ? `${formId}-company-err` : undefined
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E0D8] bg-[#FAFAF7] text-sm text-[#121418] focus:bg-white focus:border-[#1D4ED8] outline-none transition-colors"
                      />
                      {errors.companyName && (
                        <p
                          id={`${formId}-company-err`}
                          className="text-xs text-[#B91C1C]"
                        >
                          {errors.companyName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor={`${formId}-service`}
                      className="text-xs font-semibold text-[#121418] block"
                    >
                      Service Required
                    </label>
                    <select
                      id={`${formId}-service`}
                      value={form.serviceRequired}
                      onChange={(e) =>
                        setForm({ ...form, serviceRequired: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E0D8] bg-[#FAFAF7] text-sm text-[#121418] focus:bg-white focus:border-[#1D4ED8] outline-none transition-colors cursor-pointer"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor={`${formId}-overview`}
                      className="text-xs font-semibold text-[#121418] block"
                    >
                      Project Overview <span className="text-[#B91C1C]">*</span>
                    </label>
                    <textarea
                      id={`${formId}-overview`}
                      required
                      rows={5}
                      placeholder="Describe the workflow, platform, or operational challenge you want to engineer..."
                      value={form.projectOverview}
                      onChange={(e) => {
                        setForm({ ...form, projectOverview: e.target.value });
                        if (errors.projectOverview)
                          setErrors({ ...errors, projectOverview: undefined });
                      }}
                      aria-invalid={Boolean(errors.projectOverview)}
                      aria-describedby={
                        errors.projectOverview ? `${formId}-overview-err` : undefined
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E0D8] bg-[#FAFAF7] text-sm text-[#121418] focus:bg-white focus:border-[#1D4ED8] outline-none transition-colors resize-y"
                    />
                    {errors.projectOverview && (
                      <p
                        id={`${formId}-overview-err`}
                        className="text-xs text-[#B91C1C]"
                      >
                        {errors.projectOverview}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor={`${formId}-budget`}
                        className="text-xs font-semibold text-[#121418] block"
                      >
                        Estimated Budget{" "}
                        <span className="text-[#525760] font-normal">(Optional)</span>
                      </label>
                      <select
                        id={`${formId}-budget`}
                        value={form.estimatedBudget}
                        onChange={(e) =>
                          setForm({ ...form, estimatedBudget: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E0D8] bg-[#FAFAF7] text-sm text-[#121418] focus:bg-white focus:border-[#1D4ED8] outline-none transition-colors cursor-pointer"
                      >
                        <option value="">Select range...</option>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor={`${formId}-timeline`}
                        className="text-xs font-semibold text-[#121418] block"
                      >
                        Expected Timeline{" "}
                        <span className="text-[#525760] font-normal">(Optional)</span>
                      </label>
                      <select
                        id={`${formId}-timeline`}
                        value={form.expectedTimeline}
                        onChange={(e) =>
                          setForm({ ...form, expectedTimeline: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E0D8] bg-[#FAFAF7] text-sm text-[#121418] focus:bg-white focus:border-[#1D4ED8] outline-none transition-colors cursor-pointer"
                      >
                        <option value="">Select timeframe...</option>
                        {TIMELINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor={`${formId}-refs`}
                      className="text-xs font-semibold text-[#121418] block"
                    >
                      Reference Links{" "}
                      <span className="text-[#525760] font-normal">(Optional)</span>
                    </label>
                    <input
                      id={`${formId}-refs`}
                      type="text"
                      placeholder="https://example.com or relevant documentation URLs"
                      value={form.referenceLinks}
                      onChange={(e) => {
                        setForm({ ...form, referenceLinks: e.target.value });
                        if (errors.referenceLinks)
                          setErrors({ ...errors, referenceLinks: undefined });
                      }}
                      aria-invalid={Boolean(errors.referenceLinks)}
                      aria-describedby={
                        errors.referenceLinks ? `${formId}-refs-err` : undefined
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E0D8] bg-[#FAFAF7] text-sm text-[#121418] focus:bg-white focus:border-[#1D4ED8] outline-none transition-colors"
                    />
                    {errors.referenceLinks && (
                      <p id={`${formId}-refs-err`} className="text-xs text-[#B91C1C]">
                        {errors.referenceLinks}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor={`${formId}-file`}
                      className="text-xs font-semibold text-[#121418] block"
                    >
                      Project Brief Attachment{" "}
                      <span className="text-[#525760] font-normal">
                        (Optional · PDF, DOCX, TXT, PNG/JPG up to 5 MB)
                      </span>
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      <label
                        htmlFor={`${formId}-file`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E2E0D8] bg-[#FAFAF7] hover:bg-[#F2F1EB] text-xs font-medium text-[#121418] cursor-pointer transition-colors"
                      >
                        <Paperclip className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                        <span>{attachment ? "Replace File" : "Attach Document"}</span>
                      </label>
                      <input
                        ref={fileInputRef}
                        id={`${formId}-file`}
                        type="file"
                        accept={ALLOWED_EXTENSIONS.join(",")}
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                      {attachment && (
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#F2F1EB] border border-[#E2E0D8] text-xs text-[#121418]">
                          <span className="truncate max-w-[200px]">{attachment.name}</span>
                          <button
                            type="button"
                            onClick={() => {
                              setAttachment(null);
                              if (fileInputRef.current) fileInputRef.current.value = "";
                            }}
                            aria-label="Remove attached file"
                            className="text-[#525760] hover:text-[#121418] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                    {errors.attachment && (
                      <p className="text-xs text-[#B91C1C]">{errors.attachment}</p>
                    )}
                    <p className="text-[11px] text-[#525760]">
                      Attachments are processed strictly in protected memory during transmission and are never saved in public web storage.
                    </p>
                  </div>

                  <div className="pt-2 space-y-2.5">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 px-6 rounded-md bg-[#121418] text-white text-sm font-semibold hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {submitting ? "Sending Project Brief..." : "Submit Project Brief"}
                    </button>
                    <p className="text-[11px] text-[#525760] text-center">
                      {SITE_CONFIG.contact.responseExpectation}
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Direct Business Channels & Locations */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E2E0D8] rounded-2xl p-6 sm:p-8 space-y-6">
                <span className="font-mono text-xs uppercase tracking-wider text-[#1D4ED8] font-semibold block">
                  Direct Contact Channels
                </span>

                <div className="space-y-5 text-sm">
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="flex items-start gap-3.5 group"
                  >
                    <Mail
                      className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#525760] block">
                        Email
                      </span>
                      <span className="font-semibold text-[#121418] group-hover:text-[#1D4ED8] transition-colors break-all">
                        {SITE_CONFIG.contact.email}
                      </span>
                    </div>
                  </a>

                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="flex items-start gap-3.5 group"
                  >
                    <Phone
                      className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#525760] block">
                        Phone
                      </span>
                      <span className="font-semibold text-[#121418] group-hover:text-[#1D4ED8] transition-colors">
                        {SITE_CONFIG.contact.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={SITE_CONFIG.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 group"
                  >
                    <MessageSquare
                      className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#525760] block">
                        WhatsApp
                      </span>
                      <span className="font-semibold text-[#121418] group-hover:text-[#1D4ED8] transition-colors">
                        {SITE_CONFIG.contact.whatsappDisplay}
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              <div className="bg-[#0A0C10] text-[#FAFAF7] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5">
                <span className="font-mono text-xs uppercase tracking-wider text-[#60A5FA] block">
                  Studio Locations
                </span>

                <div className="space-y-5">
                  {SITE_CONFIG.locations.map((loc, idx) => (
                    <div
                      key={loc.city}
                      className={
                        idx === 0 ? "pb-5 border-b border-white/10 space-y-1.5" : "space-y-1.5"
                      }
                    >
                      <div className="flex items-center gap-2 font-display font-semibold text-base">
                        <MapPin className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                        <span>{loc.displayCity}</span>
                      </div>
                      <p className="text-xs text-[#A1A8B5] leading-relaxed">
                        {loc.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
}

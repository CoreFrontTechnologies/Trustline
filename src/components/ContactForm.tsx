"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Mail, ShieldAlert, FileText, Send, Copy } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    businessEmail: "",
    company: "",
    website: "",
    supportType: "reputation-reviews",
    announcementOrIssue: "",
    audiences: "",
    spokespersonCanSay: "",
    approver: "",
    additionalContext: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isValidated, setIsValidated] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const supportOptions = [
    { value: "reputation-reviews", label: "Reputation audits and review responses" },
    { value: "stakeholder-communications", label: "Corporate and stakeholder communications" },
    { value: "media-relations", label: "Media relations and founder positioning" },
    { value: "issue-response", label: "Issue management and response planning" },
    { value: "employer-communications", label: "Employer-reputation communications" },
    { value: "message-monitoring", label: "Monitoring and message consistency" },
    { value: "not-sure", label: "Not sure yet" },
  ];

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = "Full name is required.";
    if (!formData.businessEmail.trim()) {
      errs.businessEmail = "Business email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.businessEmail)) {
      errs.businessEmail = "Please enter a valid email address.";
    }
    if (!formData.company.trim()) errs.company = "Company or organization name is required.";
    if (!formData.announcementOrIssue.trim()) {
      errs.announcementOrIssue = "Please describe the announcement, issue, or question.";
    }
    if (!formData.audiences.trim()) {
      errs.audiences = "Please specify the key audiences involved.";
    }
    if (!formData.spokespersonCanSay.trim()) {
      errs.spokespersonCanSay = "Please summarize what a spokesperson can already say publicly.";
    }
    if (!formData.approver.trim()) {
      errs.approver = "Please specify who approves public statements.";
    }
    return errs;
  };

  const handleValidateOnly = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setIsValidated(true);
    } else {
      setIsValidated(false);
    }
  };

  // Structured brief for mailto:
  const structuredBriefText = `TRUSTLINE COMMUNICATIONS BRIEF
----------------------------------------
Name: ${formData.fullName}
Organization: ${formData.company}
Business Email: ${formData.businessEmail}
Website: ${formData.website || "Not provided"}
Support Type: ${supportOptions.find((o) => o.value === formData.supportType)?.label || formData.supportType}
Approver of Statements: ${formData.approver}

Audiences Involved:
${formData.audiences}

Announcement / Issue / Question:
${formData.announcementOrIssue}

What Spokesperson Can Already Say Publicly:
${formData.spokespersonCanSay}

Additional Context:
${formData.additionalContext || "None"}
----------------------------------------
(Note: Do not send secrets, legal strategy, or customer lists.)`;

  const mailtoLink = `mailto:?subject=${encodeURIComponent(
    `Communications Brief: ${formData.company || "Inquiry"} — Trustline`
  )}&body=${encodeURIComponent(structuredBriefText)}`;

  const handleCopyBrief = () => {
    navigator.clipboard.writeText(structuredBriefText);
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2500);
  };

  return (
    <div className="bg-white border border-paper-border rounded-3xl p-6 sm:p-10 shadow-sm">
      {/* Prominent Required Privacy & Delivery Notice */}
      <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-[#fdf5f0] border border-[#f3d4c3] text-ink text-xs sm:text-sm space-y-2">
        <div className="flex items-start gap-2.5 font-semibold text-terracotta-800">
          <AlertCircle className="w-4 h-4 shrink-0 text-terracotta-600 mt-0.5" />
          <span>Notice on Form Limitations & Confidentiality</span>
        </div>
        <p className="text-ink-muted leading-relaxed pl-6">
          <strong className="text-ink">This form does not send email.</strong> Submitting it only checks that the fields are filled in. Nothing is delivered to an inbox.
        </p>
        <p className="text-ink-muted leading-relaxed pl-6">
          <strong className="text-ink">Confidentiality reminder:</strong> Do not send secrets, legal strategy, or customer lists.
        </p>
      </div>

      <form onSubmit={handleValidateOnly} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2">
              Full Name <span className="text-terracotta-600">*</span>
            </label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              placeholder="e.g. Eleanor Vance"
              className={`w-full px-4 py-3 rounded-xl border text-sm bg-paper-muted/30 focus:bg-white focus:outline-none transition-colors ${
                errors.fullName ? "border-red-500 ring-1 ring-red-500" : "border-paper-border focus:border-terracotta-500"
              }`}
            />
            {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
          </div>

          {/* Business Email */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2">
              Business Email <span className="text-terracotta-600">*</span>
            </label>
            <input
              type="email"
              value={formData.businessEmail}
              onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
              placeholder="e.g. eleanor@organization.com"
              className={`w-full px-4 py-3 rounded-xl border text-sm bg-paper-muted/30 focus:bg-white focus:outline-none transition-colors ${
                errors.businessEmail ? "border-red-500 ring-1 ring-red-500" : "border-paper-border focus:border-terracotta-500"
              }`}
            />
            {errors.businessEmail && <p className="text-xs text-red-600 mt-1">{errors.businessEmail}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Company / Organization */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2">
              Company or Organization <span className="text-terracotta-600">*</span>
            </label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              placeholder="e.g. Meridian Logistics Inc."
              className={`w-full px-4 py-3 rounded-xl border text-sm bg-paper-muted/30 focus:bg-white focus:outline-none transition-colors ${
                errors.company ? "border-red-500 ring-1 ring-red-500" : "border-paper-border focus:border-terracotta-500"
              }`}
            />
            {errors.company && <p className="text-xs text-red-600 mt-1">{errors.company}</p>}
          </div>

          {/* Website (optional) */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2">
              Website <span className="text-xs font-normal text-ink-soft">(Optional)</span>
            </label>
            <input
              type="text"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              placeholder="https://example.com"
              className="w-full px-4 py-3 rounded-xl border border-paper-border text-sm bg-paper-muted/30 focus:bg-white focus:outline-none focus:border-terracotta-500 transition-colors"
            />
          </div>
        </div>

        {/* Type of communications support */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2">
            Type of Communications Support <span className="text-terracotta-600">*</span>
          </label>
          <select
            value={formData.supportType}
            onChange={(e) => setFormData({ ...formData, supportType: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-paper-border text-sm bg-paper-muted/30 focus:bg-white focus:outline-none focus:border-terracotta-500 transition-colors"
          >
            {supportOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Announcement, issue, or question */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2">
            Announcement, Issue, or Question <span className="text-terracotta-600">*</span>
          </label>
          <textarea
            rows={3}
            value={formData.announcementOrIssue}
            onChange={(e) => setFormData({ ...formData, announcementOrIssue: e.target.value })}
            placeholder="Describe the upcoming corporate milestone, press inquiry, or public friction..."
            className={`w-full px-4 py-3 rounded-xl border text-sm bg-paper-muted/30 focus:bg-white focus:outline-none transition-colors ${
              errors.announcementOrIssue ? "border-red-500 ring-1 ring-red-500" : "border-paper-border focus:border-terracotta-500"
            }`}
          />
          {errors.announcementOrIssue && <p className="text-xs text-red-600 mt-1">{errors.announcementOrIssue}</p>}
        </div>

        {/* Audiences involved */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2">
            Audiences Involved <span className="text-terracotta-600">*</span>
          </label>
          <input
            type="text"
            value={formData.audiences}
            onChange={(e) => setFormData({ ...formData, audiences: e.target.value })}
            placeholder="e.g. Enterprise customers, industry press, internal engineering leads, regulators"
            className={`w-full px-4 py-3 rounded-xl border text-sm bg-paper-muted/30 focus:bg-white focus:outline-none transition-colors ${
              errors.audiences ? "border-red-500 ring-1 ring-red-500" : "border-paper-border focus:border-terracotta-500"
            }`}
          />
          {errors.audiences && <p className="text-xs text-red-600 mt-1">{errors.audiences}</p>}
        </div>

        {/* What spokesperson can already say publicly */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2">
            What the Spokesperson Can Already Say Publicly <span className="text-terracotta-600">*</span>
          </label>
          <textarea
            rows={3}
            value={formData.spokespersonCanSay}
            onChange={(e) => setFormData({ ...formData, spokespersonCanSay: e.target.value })}
            placeholder="What facts are already verified and on the public record that the company can support?"
            className={`w-full px-4 py-3 rounded-xl border text-sm bg-paper-muted/30 focus:bg-white focus:outline-none transition-colors ${
              errors.spokespersonCanSay ? "border-red-500 ring-1 ring-red-500" : "border-paper-border focus:border-terracotta-500"
            }`}
          />
          {errors.spokespersonCanSay && <p className="text-xs text-red-600 mt-1">{errors.spokespersonCanSay}</p>}
        </div>

        {/* Who approves public statements */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2">
            Who Approves Public Statements <span className="text-terracotta-600">*</span>
          </label>
          <input
            type="text"
            value={formData.approver}
            onChange={(e) => setFormData({ ...formData, approver: e.target.value })}
            placeholder="e.g. Founder & CEO, Head of Legal, VP Communications"
            className={`w-full px-4 py-3 rounded-xl border text-sm bg-paper-muted/30 focus:bg-white focus:outline-none transition-colors ${
              errors.approver ? "border-red-500 ring-1 ring-red-500" : "border-paper-border focus:border-terracotta-500"
            }`}
          />
          {errors.approver && <p className="text-xs text-red-600 mt-1">{errors.approver}</p>}
        </div>

        {/* Additional context */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2">
            Additional Context <span className="text-xs font-normal text-ink-soft">(Optional)</span>
          </label>
          <textarea
            rows={2}
            value={formData.additionalContext}
            onChange={(e) => setFormData({ ...formData, additionalContext: e.target.value })}
            placeholder="Key dates, specific journalist beats, or existing response notes..."
            className="w-full px-4 py-3 rounded-xl border border-paper-border text-sm bg-paper-muted/30 focus:bg-white focus:outline-none focus:border-terracotta-500 transition-colors"
          />
        </div>

        {/* Validation result banner */}
        {isValidated && (
          <div className="p-5 rounded-2xl bg-[#edf7ee] border border-[#c4e4c7] text-ink text-sm space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center gap-2 font-semibold text-emerald-800">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Brief fields successfully verified locally</span>
            </div>
            <p className="text-xs text-emerald-900 leading-relaxed">
              All required fields have been completed. <strong>Reminder:</strong> This site has no connected remote inbox, so nothing has been transmitted over the internet or stored on a server.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={mailtoLink}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-full bg-emerald-700 hover:bg-emerald-800 text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Open in Email Client (mailto:)</span>
              </a>
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-full bg-white border border-emerald-300 text-emerald-900 hover:bg-emerald-50 transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedBrief ? "Brief Copied!" : "Copy Structured Brief"}</span>
              </button>
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-paper-border">
          <button
            type="submit"
            className="px-6 py-3.5 rounded-full text-sm font-semibold bg-terracotta-500 hover:bg-terracotta-600 text-white transition-all shadow-xs text-center"
          >
            Validate brief fields
          </button>

          <span className="text-xs text-ink-soft text-center sm:text-right font-mono">
            No remote submission • Local verification only
          </span>
        </div>
      </form>
    </div>
  );
}

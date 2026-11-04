import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  HelpCircle,
  TrendingUp,
  FileText,
  AlertCircle,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ServiceItem } from "@/data/servicesData";

interface ServiceDetailViewProps {
  service: ServiceItem;
}

export default function ServiceDetailView({ service }: ServiceDetailViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <Breadcrumbs
        items={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      {/* Hero */}
      <div className="max-w-4xl space-y-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-paper-dark border border-paper-border text-xs font-mono text-ink-muted">
          <span>Service Specification</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal tracking-tight leading-tight">
          {service.heroHeadline}
        </h1>
        <p className="text-lg sm:text-xl text-ink-muted leading-relaxed">
          {service.heroSubheadline}
        </p>
      </div>

      {/* Two Column Breakdown: Problem & Who It Is For */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* The Problem Addressed */}
        <div className="bg-white border border-paper-border rounded-3xl p-8 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold">
            The Underlying Problem
          </div>
          <h2 className="font-serif text-2xl font-medium text-ink">
            Why this preparation is required.
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            {service.problemAddressed}
          </p>
        </div>

        {/* Who It Is For */}
        <div className="bg-white border border-paper-border rounded-3xl p-8 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold">
            Target Audience
          </div>
          <h2 className="font-serif text-2xl font-medium text-ink">
            Who this work is designed for.
          </h2>
          <ul className="space-y-3 text-sm text-ink-muted">
            {service.whoItIsFor.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* What Is Included & Deliverables */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* What Is Included */}
        <div className="lg:col-span-7 bg-white border border-paper-border rounded-3xl p-8 sm:p-10 space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold">
              Scope of Work
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
              What is included.
            </h2>
          </div>
          <ul className="space-y-3.5 text-sm text-ink-light">
            {service.whatIsIncluded.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-paper-muted flex items-center justify-center text-xs font-mono font-semibold text-terracotta-600 shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* What Client Receives */}
        <div className="lg:col-span-5 bg-paper-card border border-paper-border rounded-3xl p-8 sm:p-10 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold">
                Tangible Outputs
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                What the client leaves with.
              </h2>
            </div>
            <ul className="space-y-3 text-sm text-ink-light">
              {service.whatClientReceives.map((item, i) => (
                <li key={i} className="p-3.5 rounded-xl bg-paper-muted/60 border border-paper-border flex items-start gap-2.5">
                  <FileText className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
                  <span className="text-xs font-medium leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-[11px] text-ink-soft italic pt-2">
            Deliverables are prepared for contracted engagements; not claims of completed client results.
          </div>
        </div>
      </div>

      {/* Explicit Boundaries: Outside The Scope (Crucial Requirement) */}
      <div className="bg-[#fcf8f6] border border-[#f2d8cc] rounded-3xl p-8 sm:p-10 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-terracotta-700 font-semibold text-xs font-mono uppercase tracking-wider">
            <AlertCircle className="w-4 h-4 text-terracotta-600" />
            <span>Boundaries and Disclaimers</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
            What is outside the scope.
          </h2>
          <p className="text-xs sm:text-sm text-ink-muted">
            Trustline maintains clear ethical and operational boundaries. The following activities are strictly outside our service commitment:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {service.outsideTheScope.map((item, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-white border border-[#f0d3c4] flex items-start gap-3 text-xs sm:text-sm text-ink-light"
            >
              <XCircle className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* How Progress Is Assessed */}
      <div className="bg-white border border-paper-border rounded-3xl p-8 sm:p-10 space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold">
            Responsible Evaluation
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
            How progress is assessed.
          </h2>
          <p className="text-xs text-ink-soft">
            We do not evaluate success via inflated vanity metrics, arbitrary sentiment ratings, or fabricated placement counts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {service.howProgressIsAssessed.map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-paper-muted/50 border border-paper-border space-y-2">
              <div className="text-xs font-mono text-terracotta-600 font-bold">Standard 0{i + 1}</div>
              <p className="text-xs sm:text-sm text-ink-light leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Related Services & Cross-links */}
      <div className="space-y-6 pt-4">
        <h3 className="font-serif text-xl font-medium text-ink">Related Services</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {service.relatedServices.map((rel) => (
            <Link
              key={rel.slug}
              href={`/services/${rel.slug}`}
              className="p-5 rounded-2xl bg-white border border-paper-border hover:border-terracotta-400 hover:shadow-xs transition-all flex items-center justify-between group"
            >
              <span className="text-xs sm:text-sm font-medium text-ink group-hover:text-terracotta-600 transition-colors">
                {rel.title}
              </span>
              <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-terracotta-600 group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-paper-card border border-paper-border rounded-3xl p-8 sm:p-12 text-center space-y-6">
        <h3 className="font-serif text-2xl sm:text-3xl text-ink font-normal">
          Discuss your requirements for {service.title.toLowerCase()}.
        </h3>
        <p className="text-sm text-ink-muted max-w-xl mx-auto">
          Share your situation, the audiences involved, and what your spokespersons can already support publicly.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold text-white bg-terracotta-500 hover:bg-terracotta-600 rounded-full transition-all shadow-xs"
        >
          Discuss your communications needs
        </Link>
      </div>
    </div>
  );
}

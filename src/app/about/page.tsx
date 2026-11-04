import Link from "next/link";
import { ShieldCheck, MapPin, Building, AlertCircle, FileCheck, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "About Trustline",
  description:
    "About Trustline, a reputation, PR, and communications practice. A brand of Nxtfluencez LLC registered in Delaware, United States.",
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <Breadcrumbs items={[{ label: "About" }]} />

      {/* Hero */}
      <div className="max-w-3xl space-y-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-paper-dark border border-paper-border text-xs font-mono text-ink-muted">
          <span>Institutional Profile</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal tracking-tight">
          About Trustline
        </h1>
        <p className="text-lg sm:text-xl text-ink-light leading-relaxed font-serif italic">
          &ldquo;Trustline is the reputation, PR, and communications practice described on these pages.&rdquo;
        </p>
      </div>

      {/* Practice Scope Block */}
      <div className="bg-white border border-paper-border rounded-3xl p-8 sm:p-12 space-y-6">
        <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold">
          Scope of the Practice
        </span>
        <div className="text-base sm:text-lg text-ink-muted leading-relaxed space-y-4 max-w-3xl">
          <p>
            The work includes reputation audits and review-response frameworks, corporate and stakeholder communications, media relations and founder positioning, issue management, employer-reputation communications, and monitoring for message consistency.
          </p>
          <p>
            Trustline helps teams understand how they are described, prepare what a spokesperson can say, and keep later messages consistent with the facts.
          </p>
        </div>
      </div>

      {/* Transparent Boundaries Notice (Exact required text) */}
      <div className="bg-[#fcf9f5] border border-paper-border rounded-3xl p-8 sm:p-12 space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-terracotta-700 font-semibold">
          <AlertCircle className="w-4 h-4 text-terracotta-600" />
          <span>Factual Disclosures and Unconfirmed Information</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
          What is not stated on these pages.
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-ink-muted leading-relaxed max-w-3xl">
          <p className="p-4 rounded-xl bg-white border border-paper-border text-ink-light">
            &ldquo;These pages do not state a founding year, a headcount, a client roster, or a rank. The domain for this name is unconfirmed. No journalist is quoted, and no outlet is claimed as a relationship.&rdquo;
          </p>
          <p className="p-4 rounded-xl bg-white border border-paper-border text-ink-light">
            &ldquo;Trustline is a brand of Nxtfluencez LLC. The practice does not promise coverage, a rating, or the removal of legitimate criticism. Issue and crisis planning prepares a response. It does not remove stories.&rdquo;
          </p>
        </div>
      </div>

      {/* Legal Operator & Corporate Address */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Legal Entity */}
        <div className="bg-white border border-paper-border rounded-3xl p-8 space-y-4">
          <div className="flex items-center space-x-2 text-terracotta-600">
            <Building className="w-5 h-5" />
            <h3 className="font-serif text-xl font-medium text-ink">Legal Operator</h3>
          </div>
          <p className="text-sm text-ink-light leading-relaxed">
            Trustline is a brand of <strong className="text-ink">Nxtfluencez LLC</strong>, a limited liability company registered in Delaware, United States.
          </p>
          <div className="pt-2 text-xs text-ink-soft">
            Jurisdiction: Delaware, United States of America.
          </div>
        </div>

        {/* Company Address */}
        <div className="bg-white border border-paper-border rounded-3xl p-8 space-y-4">
          <div className="flex items-center space-x-2 text-terracotta-600">
            <MapPin className="w-5 h-5" />
            <h3 className="font-serif text-xl font-medium text-ink">Registered Company Address</h3>
          </div>
          <div className="font-mono text-xs sm:text-sm text-ink-light leading-relaxed p-4 rounded-xl bg-paper-muted border border-paper-border">
            8 The Green<br />
            STE A<br />
            Dover, DE 19901<br />
            United States
          </div>
          <p className="text-xs text-ink-soft italic leading-relaxed">
            &ldquo;This address is published as the company address supplied for the site. It is not described as a place to visit.&rdquo;
          </p>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-paper-card border border-paper-border rounded-3xl p-8 sm:p-12 text-center space-y-6">
        <h3 className="font-serif text-2xl sm:text-3xl text-ink font-normal">
          Learn how our communications practice operates.
        </h3>
        <p className="text-sm text-ink-muted max-w-xl mx-auto">
          We welcome inquiries regarding communications strategy, message consistency, and spokesperson preparation.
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

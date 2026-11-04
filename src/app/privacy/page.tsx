import Link from "next/link";
import { ShieldCheck, AlertCircle, Building, MapPin } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Privacy & Legal Notice",
  description:
    "Privacy and legal disclosures for Trustline, a brand of Nxtfluencez LLC registered in Delaware, United States.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <Breadcrumbs items={[{ label: "Privacy & Legal Notice" }]} />

      {/* Header */}
      <div className="space-y-4 border-b border-paper-border pb-8">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-paper-dark border border-paper-border text-xs font-mono text-ink-muted">
          <span>Legal Disclosures</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl text-ink font-normal tracking-tight">
          Privacy and legal notice.
        </h1>
        <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
          Transparent disclosures regarding legal operation, website limitations, data handling, and practice boundaries.
        </p>
      </div>

      {/* Main Notice Sections */}
      <div className="space-y-8 text-sm sm:text-base text-ink-light leading-relaxed">
        {/* Section 1: Legal Operator */}
        <div className="bg-white border border-paper-border rounded-3xl p-8 space-y-4">
          <h2 className="font-serif text-2xl font-medium text-ink">
            1. Legal Entity & Jurisdiction
          </h2>
          <p>
            Trustline is an operating brand of <strong>Nxtfluencez LLC</strong>, a limited liability company organized and registered in the State of Delaware, United States.
          </p>
          <div className="p-4 rounded-xl bg-paper-muted border border-paper-border font-mono text-xs text-ink-muted space-y-1">
            <div className="font-bold text-ink">Registered Company Address:</div>
            <div>8 The Green, STE A</div>
            <div>Dover, DE 19901</div>
            <div>United States</div>
            <div className="pt-2 text-ink-soft italic font-sans text-[11px]">
              This address is published as the official registered company address supplied for this site. It is not described as an office open to visitors.
            </div>
          </div>
        </div>

        {/* Section 2: Contact Form Limitation & Data Handling */}
        <div className="bg-white border border-paper-border rounded-3xl p-8 space-y-4">
          <h2 className="font-serif text-2xl font-medium text-ink">
            2. Contact Form Limitations & Data Transmission
          </h2>
          <div className="p-4 rounded-xl bg-[#fdf5f0] border border-[#f3d4c3] text-xs sm:text-sm text-ink-muted space-y-2">
            <div className="font-semibold text-terracotta-800 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-terracotta-600 shrink-0" />
              <span>Operational Form Limitation</span>
            </div>
            <p>
              The contact form on this website is not currently connected to an automated remote inbox, server-side database, or third-party CRM. Submitting the form validates that the input fields have been filled in locally within your web browser. No form contents are transmitted over a network or stored on our servers.
            </p>
          </div>
          <p>
            Visitors may use the generated <code>mailto:</code> link to dispatch their brief directly via their own email client. We urge all prospective clients to refrain from transmitting trade secrets, unreleased patent materials, active legal strategy, or confidential customer lists.
          </p>
        </div>

        {/* Section 3: Scope and Service Disclaimers */}
        <div className="bg-white border border-paper-border rounded-3xl p-8 space-y-4">
          <h2 className="font-serif text-2xl font-medium text-ink">
            3. Practice Scope and Limitations
          </h2>
          <ul className="space-y-2 text-sm text-ink-muted list-disc pl-5">
            <li>
              <strong>No Guaranteed Media Placements:</strong> Trustline provides spokesperson readiness, narrative framing, beat directories, and outreach materials. We do not guarantee that third-party newsrooms will run a story, agree with an editorial pitch, or broadcast an interview.
            </li>
            <li>
              <strong>Refusal to Erase Legitimate Criticism:</strong> Trustline does not offer reputation &ldquo;cleanup,&rdquo; review suppression, or the deletion of published investigative reporting. Legitimate criticism remains visible on public platforms.
            </li>
            <li>
              <strong>No Unpaid Audits:</strong> Preliminary inquiries do not constitute a free audit or a binding engagement. Written deliverables are generated only after mutual agreement on formal scope.
            </li>
          </ul>
        </div>

        {/* Section 4: Public Domain & Future Updates */}
        <div className="bg-white border border-paper-border rounded-3xl p-8 space-y-4">
          <h2 className="font-serif text-2xl font-medium text-ink">
            4. Unconfirmed Domain & Future Revisions
          </h2>
          <p>
            The production public domain for Trustline is currently unconfirmed. These pages represent the strategic and architectural foundation for the brand. As additional technical infrastructure (such as an inbox connection or client portal) is deployed, this legal notice will be revised accordingly.
          </p>
        </div>
      </div>

      {/* Back link */}
      <div className="border-t border-paper-border pt-8 text-xs text-ink-soft">
        <Link href="/" className="text-terracotta-600 hover:underline">
          Return to Trustline Homepage
        </Link>
      </div>
    </div>
  );
}

import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, FileText, CheckCircle2, AlertTriangle, ShieldCheck } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "A pitch count is not coverage",
  description:
    "Pitches, replies, and interview requests are three different events. None of them is a published story. How disciplined communications teams report activity truthfully.",
};

export default function PitchCountArticlePage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <Breadcrumbs
        items={[
          { label: "Insights", href: "/insights" },
          { label: "A pitch count is not coverage" },
        ]}
      />

      {/* Article Header */}
      <header className="space-y-6 border-b border-paper-border pb-8">
        <div className="flex items-center space-x-3 text-xs font-mono text-ink-soft">
          <span className="text-terracotta-600 font-semibold uppercase tracking-wider">
            Measurement & Discipline
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> 4 min read
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl text-ink font-normal tracking-tight leading-tight">
          A pitch count is not coverage.
        </h1>

        <p className="text-lg sm:text-xl text-ink-light font-serif italic leading-relaxed">
          Pitches, replies, and interview requests are three fundamentally different events. Reporting them as interchangeable metrics creates an inaccurate picture of public communications progress.
        </p>
      </header>

      {/* Editorial Body */}
      <div className="prose prose-stone max-w-none text-base sm:text-lg text-ink-light leading-relaxed space-y-8 font-sans">
        <p>
          In modern public relations reporting, volume is too often substituted for reality. When an internal team or outside agency announces that twenty-five tailored pitches were sent during an announcement window, it has described an internal labor metric. It has not described newsroom interest, editorial validation, or public awareness.
        </p>

        <h2 className="font-serif text-2xl sm:text-3xl text-ink font-normal pt-4">
          Four distinct events mistaken for one another
        </h2>

        <p>
          To evaluate communications with rigor, organizations must maintain crisp distinctions between four sequential events:
        </p>

        <div className="grid grid-cols-1 gap-4 not-prose my-6">
          <div className="p-5 rounded-2xl bg-white border border-paper-border space-y-1.5">
            <div className="font-mono text-xs font-bold text-terracotta-600 uppercase">1. The Pitch (Outreach Activity)</div>
            <p className="text-sm text-ink-muted">
              A pitch is an outbound editorial proposal. It reflects preparation, list research, and writing. It exists solely on the sender&apos;s side. It proves nothing about the recipient&apos;s assessment.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-paper-border space-y-1.5">
            <div className="font-mono text-xs font-bold text-terracotta-600 uppercase">2. The Reply (A Dialogue Event)</div>
            <p className="text-sm text-ink-muted">
              A journalist reply is an acknowledgment. It may be skeptical, administrative, or negative. Even a curious reply (&ldquo;Can you send the technical whitepaper?&rdquo;) is an information exchange, not an agreement to write.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-paper-border space-y-1.5">
            <div className="font-mono text-xs font-bold text-terracotta-600 uppercase">3. The Interview Request (A Research Step)</div>
            <p className="text-sm text-ink-muted">
              An interview request means a reporter is gathering material for potential reporting. It is not an endorsement, nor does it guarantee the conversation will survive editorial edits or run as a standalone piece.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-paper-border space-y-1.5">
            <div className="font-mono text-xs font-bold text-terracotta-600 uppercase">4. The Published Story (An Independent Editorial Decision)</div>
            <p className="text-sm text-ink-muted">
              A published article or broadcast segment is an independent editorial product written by a third party. The newsroom controls the headline, framing, and context. It is never an agency deliverable.
            </p>
          </div>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl text-ink font-normal pt-4">
          The hazard of blended reporting
        </h2>

        <p>
          When executives are presented with aggregated dashboards celebrating &ldquo;media momentum&rdquo; based on outreach volume, leadership develops an illusion of control. When those twenty-five pitches produce five polite replies and two exploratory calls, declaring a &ldquo;28% placement rate&rdquo; is mathematically false. It confuses activity with results.
        </p>

        <div className="p-6 rounded-2xl bg-paper-muted/60 border border-paper-border not-prose space-y-2">
          <div className="font-mono text-xs font-bold text-ink uppercase tracking-wider">
            Trustline Operating Principle
          </div>
          <p className="text-sm text-ink-muted leading-relaxed">
            We track outreach strictly as activity. We never label an outreach document as coverage, we never describe a reporter call as an endorsement, and we never guarantee that a journalist will write.
          </p>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl text-ink font-normal pt-4">
          Responsible measurement
        </h2>

        <p>
          A responsible communications practice measures whether the spokesperson remained strictly within verified facts; whether the trade narrative accurately reflected product capabilities; and whether responses to critical inquiries were delivered promptly without defensiveness.
        </p>
        <p>
          When you respect the independence of the press, you stop trying to disguise outreach counts as journalistic victories.
        </p>
      </div>

      {/* Navigation to Next Article & Contact */}
      <div className="border-t border-paper-border pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <Link
          href="/insights"
          className="inline-flex items-center space-x-2 text-xs font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all insights</span>
        </Link>

        <Link
          href="/insights/the-record-stays"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-terracotta-600 hover:text-terracotta-700"
        >
          <span>Next: A response plan is not a request to delete the record</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Bottom CTA Card */}
      <div className="bg-paper-card border border-paper-border rounded-3xl p-8 text-center space-y-4">
        <h3 className="font-serif text-2xl text-ink font-normal">
          Need disciplined communications measurement?
        </h3>
        <p className="text-xs sm:text-sm text-ink-muted max-w-md mx-auto">
          We help teams establish truthful reporting protocols that distinguish internal effort from external outcomes.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-6 py-3 text-xs sm:text-sm font-semibold text-white bg-terracotta-500 hover:bg-terracotta-600 rounded-full transition-all shadow-xs"
        >
          Discuss your communications needs
        </Link>
      </div>
    </article>
  );
}

import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, ShieldAlert, CheckCircle2, AlertTriangle, FileText } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "A response plan is not a request to delete the record",
  description:
    "Issue work prepares what the company will say. It does not take down a story or a fair criticism. Why responsible communications practices refuse removal mandates.",
};

export default function RecordStaysArticlePage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <Breadcrumbs
        items={[
          { label: "Insights", href: "/insights" },
          { label: "A response plan is not a request to delete the record" },
        ]}
      />

      {/* Article Header */}
      <header className="space-y-6 border-b border-paper-border pb-8">
        <div className="flex items-center space-x-3 text-xs font-mono text-ink-soft">
          <span className="text-terracotta-600 font-semibold uppercase tracking-wider">
            Issue & Crisis Governance
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> 5 min read
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl text-ink font-normal tracking-tight leading-tight">
          A response plan is not a request to delete the record.
        </h1>

        <p className="text-lg sm:text-xl text-ink-light font-serif italic leading-relaxed">
          Issue work prepares what the company will say. It does not take down a story or a fair criticism. Legitimate criticism remains visible.
        </p>
      </header>

      {/* Editorial Body */}
      <div className="prose prose-stone max-w-none text-base sm:text-lg text-ink-light leading-relaxed space-y-8 font-sans">
        <p>
          When an organization encounters tough public reporting, an investigative inquiry, or acute customer criticism, executive instinct frequently turns to erasure. Teams ask whether a published news article can be retracted, whether a negative online review can be scrubbed, or whether a reporter can be pressured into withdrawing a critical paragraph.
        </p>

        <p>
          In an ethical, credible communications practice, that objective is rejected immediately. Communications work is not a service for hiding unfavorable information.
        </p>

        <h2 className="font-serif text-2xl sm:text-3xl text-ink font-normal pt-4">
          What an authentic response plan achieves
        </h2>

        <p>
          A rigorous response plan is designed to organize the company&apos;s own conduct, not to manipulate the public record. Its purpose is internal clarity and factual discipline:
        </p>

        <div className="grid grid-cols-1 gap-4 not-prose my-6">
          <div className="p-5 rounded-2xl bg-white border border-paper-border space-y-1.5">
            <div className="font-mono text-xs font-bold text-terracotta-600 uppercase">1. Single-Source Ownership</div>
            <p className="text-sm text-ink-muted">
              It designates who is authorized to speak and who must approve statements. It prevents uncoordinated commentary across departments where engineering, sales, and executive leadership offer contradictory explanations.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-paper-border space-y-1.5">
            <div className="font-mono text-xs font-bold text-terracotta-600 uppercase">2. Distinguishing Knowns from Unknowns</div>
            <p className="text-sm text-ink-muted">
              Under pressure, organizations often speculate or prematurely deny facts they have not yet investigated. A response protocol defines what is verified fact, what is currently unknown, and when further information can responsibly be provided.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-paper-border space-y-1.5">
            <div className="font-mono text-xs font-bold text-terracotta-600 uppercase">3. Tough-Question Preparation</div>
            <p className="text-sm text-ink-muted">
              It articulates direct answers to the most uncomfortable questions. It replaces defensive corporate evasion with composed, truthful admissions where the company fell short.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-paper-border space-y-1.5">
            <div className="font-mono text-xs font-bold text-terracotta-600 uppercase">4. Negative Boundaries</div>
            <p className="text-sm text-ink-muted">
              It defines what the organization will explicitly refuse to claim. This boundary prevents spokespersons from making promises they cannot keep or attempting to shift blame to external parties without proof.
            </p>
          </div>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl text-ink font-normal pt-4">
          Why legitimate criticism must remain visible
        </h2>

        <p>
          Reputation is not the absence of criticism; it is the demonstration of accountability over time. When a company acknowledges a software outage, an operational disruption, or a policy misstep without attempting to bury the evidence, it preserves its credibility with key stakeholders.
        </p>

        <div className="p-6 rounded-2xl bg-[#fdf6f2] border border-[#f3d9cb] not-prose space-y-2">
          <div className="font-mono text-xs font-bold text-terracotta-800 uppercase tracking-wider flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-terracotta-600" />
            <span>The Trustline Commitment</span>
          </div>
          <p className="text-sm text-ink-light leading-relaxed">
            Trustline does not assist in scrubbing reviews, threatening journalists with bad-faith litigation, or burying legitimate public reporting. A response plan prepares what you can say. It does not erase what happened.
          </p>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl text-ink font-normal pt-4">
          The durability of an honest account
        </h2>

        <p>
          When an organization consistently stands behind supportable facts and allows fair criticism to exist without retaliation, reporters, investors, and customers learn that when the company does speak, its words can be trusted.
        </p>
      </div>

      {/* Navigation */}
      <div className="border-t border-paper-border pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <Link
          href="/insights/pitches-are-not-coverage"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-terracotta-600 hover:text-terracotta-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous: A pitch count is not coverage</span>
        </Link>

        <Link
          href="/insights"
          className="inline-flex items-center space-x-2 text-xs font-medium text-ink-muted hover:text-ink"
        >
          <span>All insights</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Bottom CTA Card */}
      <div className="bg-paper-card border border-paper-border rounded-3xl p-8 text-center space-y-4">
        <h3 className="font-serif text-2xl text-ink font-normal">
          Preparing for an emerging issue or inquiry?
        </h3>
        <p className="text-xs sm:text-sm text-ink-muted max-w-md mx-auto">
          We can assist your team in establishing clear ownership, verified facts, and response boundaries.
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

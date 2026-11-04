import Link from "next/link";
import {
  AlertTriangle,
  Info,
  Calendar,
  FileText,
  Table as TableIcon,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Work — Illustrative Scenario",
  description:
    "A 30-day communications plan for an example B2B company. Fictional planning layout demonstrating how factual communications frameworks and mock trackers are constructed.",
};

export default function WorkPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <Breadcrumbs items={[{ label: "Work / Illustrative Scenario" }]} />

      {/* Prominent Disclaimer Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#fdf5f0] border-2 border-terracotta-200 text-ink space-y-2">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-bold text-terracotta-800">
          <AlertTriangle className="w-4 h-4 text-terracotta-600 shrink-0" />
          <span>Notice of Illustrative Scenario</span>
        </div>
        <p className="font-serif italic text-lg sm:text-xl text-ink font-medium">
          &ldquo;Illustrative scenario — not a real client engagement or reported result.&rdquo;
        </p>
        <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
          Example B2B company, not a client. This is a fictional planning layout. It is not a Trustline engagement and not a record of press coverage. The pitches, replies, and interview requests are simulated planning counts. They are not placements and not endorsements.
        </p>
      </div>

      {/* Page Header */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-paper-dark border border-paper-border text-xs font-mono text-ink-muted">
          <span>Simulation Walkthrough</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal tracking-tight">
          A 30-day communications plan for an example B2B company.
        </h1>
        <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
          How a factual narrative, question playbook, beat directory, and mock activity tracker are structured for an imagined enterprise technology firm before any outreach commences.
        </p>
      </div>

      {/* Section: Challenge & Starting Assumptions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white border border-paper-border rounded-3xl p-8 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold">
            The Fictional Challenge
          </div>
          <h2 className="font-serif text-2xl font-medium text-ink">
            The Imagined Scenario
          </h2>
          <div className="text-sm text-ink-muted leading-relaxed space-y-3">
            <p>
              &ldquo;In the fiction, the company is about to explain a product change. It has no shared press narrative, no media list, and no protocol for a skeptical question. Someone on the imagined team asks whether a critical paragraph, if one appeared, could be removed. The example refuses that goal.&rdquo;
            </p>
            <p className="text-xs text-ink-soft">
              Instead of attempting to silence trade critics, the plan enforces that legitimate criticism stays in place and establishes verified data points for spokespeople.
            </p>
          </div>
        </div>

        <div className="bg-white border border-paper-border rounded-3xl p-8 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold">
            Starting Assumptions
          </div>
          <h2 className="font-serif text-2xl font-medium text-ink">
            Baseline Parameters
          </h2>
          <ul className="space-y-2.5 text-xs sm:text-sm text-ink-muted">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
              <span>The scope is preparation: a narrative, a list, a question document, a protocol, and a 30-day outreach plan.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
              <span>The mock tracker contains 25 tailored pitches, 5 journalist replies, and 2 interview requests.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
              <span>Those three counts are simulated. A reply is not a story, and an interview request is not an endorsement.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
              <span>Legitimate criticism, had any existed in the fiction, would stay in place. The protocol does not try to erase it.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Strategy, Scope, and Timeline */}
      <div className="bg-paper-card border border-paper-border rounded-3xl p-8 sm:p-12 space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold">
            Execution Structure
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
            Strategy, Scope & Timeline
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            Prepare the press narrative, the media list by beat, the spokesperson questions and answers, and the response protocol before describing outreach. Use a mock tracker only so the page can show how activity would be counted, and label every figure as a simulation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-paper-border">
          <div className="space-y-2">
            <h3 className="font-serif text-lg font-medium text-ink">Scope & Deliverables</h3>
            <ul className="text-xs text-ink-muted space-y-1.5 leading-relaxed">
              <li>• Press narrative limited to supportable points.</li>
              <li>• Media list organized by journalist beat.</li>
              <li>• Spokesperson Q&A playbook.</li>
              <li>• Response protocol refusing erasure.</li>
              <li>• 30-day outreach plan with mock tracker.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-serif text-lg font-medium text-ink">Planning Timeline</h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              The fictional plan drafts the narrative, list, question document, and protocol first, then applies a 30-day outreach window. Thirty days is the sample plan&apos;s window. It is not a promise that messages go out on a clock, and it is not a period in which coverage is expected.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-serif text-lg font-medium text-ink">What Would Be Measured</h3>
            <ul className="text-xs text-ink-muted space-y-1.5 leading-relaxed">
              <li>• Whether the narrative, list, Q&A, and protocol exist.</li>
              <li>• Simulated activity counts in the mock tracker.</li>
              <li>• Explicit protocol rule: criticism is not a removal task.</li>
              <li>• Whether the Q&A strictly matches the press narrative.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Scenario Table (Exact Table Required by Prompt) */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-paper-border pb-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold">
              Simulation Data
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
              Mock Tracker Scenario Table
            </h2>
          </div>
          <div className="text-xs font-mono text-terracotta-700 bg-terracotta-50 px-3 py-1 rounded-full border border-terracotta-200">
            Fictional planning counts • Not placement metrics
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-paper-border bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-paper-muted text-xs uppercase tracking-wider font-mono text-ink-light border-b border-paper-border">
              <tr>
                <th className="py-4 px-6 font-semibold">Sample figure</th>
                <th className="py-4 px-6 text-right font-semibold">Value</th>
                <th className="py-4 px-6 font-semibold">What it means</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-paper-border text-ink-muted font-sans">
              <tr className="hover:bg-paper-muted/30 transition-colors">
                <td className="py-4 px-6 font-medium text-ink">
                  Tailored pitches in the mock tracker
                </td>
                <td className="py-4 px-6 text-right font-mono font-bold text-ink">
                  25
                </td>
                <td className="py-4 px-6 text-xs text-ink-muted">
                  A simulated planning count. These pitches were not sent.
                </td>
              </tr>
              <tr className="hover:bg-paper-muted/30 transition-colors">
                <td className="py-4 px-6 font-medium text-ink">
                  Journalist replies in the mock tracker
                </td>
                <td className="py-4 px-6 text-right font-mono font-bold text-ink">
                  5
                </td>
                <td className="py-4 px-6 text-xs text-ink-muted">
                  Simulated. A reply is not a placement.
                </td>
              </tr>
              <tr className="hover:bg-paper-muted/30 transition-colors">
                <td className="py-4 px-6 font-medium text-ink">
                  Interview requests in the mock tracker
                </td>
                <td className="py-4 px-6 text-right font-mono font-bold text-ink">
                  2
                </td>
                <td className="py-4 px-6 text-xs text-ink-muted">
                  Simulated. A request is not an endorsement or a story.
                </td>
              </tr>
              <tr className="hover:bg-paper-muted/30 transition-colors">
                <td className="py-4 px-6 font-medium text-ink">
                  Outreach plan
                </td>
                <td className="py-4 px-6 text-right font-mono font-bold text-ink">
                  30 days
                </td>
                <td className="py-4 px-6 text-xs text-ink-muted">
                  A fictional planning window, not a coverage period.
                </td>
              </tr>
              <tr className="hover:bg-paper-muted/30 transition-colors">
                <td className="py-4 px-6 font-medium text-ink">
                  Mock reply share
                </td>
                <td className="py-4 px-6 text-right font-mono font-bold text-ink">
                  20%
                </td>
                <td className="py-4 px-6 text-xs text-ink-muted">
                  5 divided by 25 inside the simulation only. Not a placement rate.
                </td>
              </tr>
              <tr className="hover:bg-paper-muted/30 transition-colors">
                <td className="py-4 px-6 font-medium text-ink">
                  Mock interview-request share
                </td>
                <td className="py-4 px-6 text-right font-mono font-bold text-ink">
                  8%
                </td>
                <td className="py-4 px-6 text-xs text-ink-muted">
                  2 divided by 25 inside the simulation only. Not coverage.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Math Explanation Block */}
        <div className="bg-paper-muted/50 border border-paper-border rounded-2xl p-6 sm:p-8 space-y-4 font-mono text-xs text-ink-light">
          <div className="font-semibold uppercase tracking-wider text-ink">
            How the sample numbers are calculated
          </div>
          <p className="font-sans text-sm text-ink-muted leading-relaxed">
            In the mock tracker:
          </p>
          <ul className="space-y-1.5 pl-2 border-l-2 border-terracotta-400">
            <li>• 5 journalist replies ÷ 25 tailored pitches = 0.20, or 20 percent.</li>
            <li>• 2 interview requests ÷ 25 tailored pitches = 0.08, or 8 percent.</li>
            <li>• 2 interview requests ÷ 5 replies = 0.40, or 40 percent of the simulated replies.</li>
          </ul>
          <p className="font-sans text-xs text-ink-soft leading-relaxed pt-2">
            These are simulated planning counts, not placements, not endorsements, and not a response rate from any newsroom. They do not say that a story ran, that a rating changed, or that criticism was removed. Changing any one of the three counts would change the ratios.
          </p>
        </div>
      </div>

      {/* Limitations & Lessons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Limitations */}
        <div className="bg-white border border-paper-border rounded-3xl p-8 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold">
            Methodological Boundaries
          </div>
          <h2 className="font-serif text-2xl font-medium text-ink">
            Limitations
          </h2>
          <ul className="space-y-2.5 text-xs sm:text-sm text-ink-muted">
            <li className="flex items-start gap-2">
              <span className="text-terracotta-600 font-bold">•</span>
              <span>The company, list, and tracker are invented for this page.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-terracotta-600 font-bold">•</span>
              <span>A pitch in a plan is not a pitch that was sent, and none of these were sent.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-terracotta-600 font-bold">•</span>
              <span>A simulated reply is not a story.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-terracotta-600 font-bold">•</span>
              <span>A simulated interview request is not a published interview and not an endorsement.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-terracotta-600 font-bold">•</span>
              <span>The example includes no rating and no claim that criticism or a story was removed, because that is not a result this work offers.</span>
            </li>
          </ul>
        </div>

        {/* Lessons */}
        <div className="bg-white border border-paper-border rounded-3xl p-8 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold">
            Strategic Takeaways
          </div>
          <h2 className="font-serif text-2xl font-medium text-ink">
            Lessons from the Planning Layout
          </h2>
          <ol className="space-y-3 text-xs sm:text-sm text-ink-muted list-decimal pl-4">
            <li className="leading-relaxed">
              <strong className="text-ink">Finish before counting:</strong> Finish the narrative, question list, and protocol before anyone counts outreach.
            </li>
            <li className="leading-relaxed">
              <strong className="text-ink">Label accurately:</strong> Report pitches, replies, and interview requests as activity, and say when counts are simulated.
            </li>
            <li className="leading-relaxed">
              <strong className="text-ink">Preserve the record:</strong> Write into the protocol that legitimate criticism and published stories are not removal targets.
            </li>
          </ol>
        </div>
      </div>

      {/* Evidence Required to Publish Real Case Study */}
      <div className="bg-[#181513] text-stone-100 rounded-3xl p-8 sm:p-12 border border-obsidian-border space-y-6">
        <div className="space-y-2">
          <span className="text-[11px] font-mono tracking-widest uppercase text-terracotta-400 font-semibold">
            Factual Verification Standard
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-white">
            Evidence required to publish this as a real case study.
          </h2>
          <p className="text-xs sm:text-sm text-stone-400 leading-relaxed max-w-2xl">
            To publish an actual client case study rather than a simulated planning exercise, Trustline requires the following auditable evidentiary elements:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-300 space-y-1.5">
            <div className="text-terracotta-400 font-mono font-bold">01. Materials</div>
            <p>The narrative, beat list, question document, protocol, and outreach plan, had they been real.</p>
          </div>
          <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-300 space-y-1.5">
            <div className="text-terracotta-400 font-mono font-bold">02. Tracker Export</div>
            <p>A tracker export with dates and status, shared with permission. This layout does not have one.</p>
          </div>
          <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-300 space-y-1.5">
            <div className="text-terracotta-400 font-mono font-bold">03. Approver Names</div>
            <p>The approved statements and the names of the people who approved them.</p>
          </div>
          <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-300 space-y-1.5">
            <div className="text-terracotta-400 font-mono font-bold">04. Published Citations</div>
            <p>Any published story, cited with a link and with permission. This fictional plan does not include one.</p>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-paper-card border border-paper-border rounded-3xl p-8 sm:p-12 text-center space-y-6">
        <h3 className="font-serif text-2xl sm:text-3xl text-ink font-normal">
          Build a factual communications framework for your team.
        </h3>
        <p className="text-sm text-ink-muted max-w-xl mx-auto">
          We can develop your narrative, prepare your spokespersons, and outline a disciplined communications plan grounded in facts.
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

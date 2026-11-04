import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldAlert, FileText, Lock, Eye, Compass, Scale } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Our Approach",
  description:
    "Write the account, the owners, and the limits. Learn how Trustline structures factual communications, assigns clear owners, and verifies message consistency.",
};

export default function ApproachPage() {
  const stages = [
    {
      step: "01",
      title: "Read what is already public",
      summary:
        "Sources, claims, and the gaps between them, including criticism. The uncomfortable themes stay in the note.",
      details: [
        "We review public platforms, trade outlets, social commentary, and customer feedback sources selected with the organization.",
        "We catalog verified corporate claims alongside unverified assumptions and public critique.",
        "Uncomfortable themes, factual misalignments, and recurring criticisms are retained in the audit note rather than filtered out.",
        "This establishes the actual evidentiary baseline before any external communications are drafted.",
      ],
    },
    {
      step: "02",
      title: "Write what you can say",
      summary:
        "A narrative and a question list limited to points the company can support. Awkward questions are included on purpose.",
      details: [
        "Drafting a core press narrative and corporate reference document restricted strictly to points internal documentation can substantiate.",
        "Formulating tough, skeptical question lists designed to test spokespersons under realistic journalist questioning.",
        "Eliminating empty buzzwords, speculative projections, and unprovable superiority claims.",
        "Constructing answers that address awkward inquiries directly and factually without evasive maneuvering.",
      ],
    },
    {
      step: "03",
      title: "Assign the owners",
      summary:
        "A spokesperson, an approver, and a protocol for a review or an issue. The protocol says what will not be claimed.",
      details: [
        "Establishing clear single-source authorization for who is permitted to speak publicly on specific issues.",
        "Defining the exact approval chain required before any formal note, statement, or press release is distributed.",
        "Documenting explicit negative boundaries: what the company will explicitly refuse to assert or claim.",
        "Preventing unauthorized secondary spokespersons from introducing conflicting narratives.",
      ],
    },
    {
      step: "04",
      title: "Check later messages",
      summary:
        "New replies and remarks are compared with the approved account. Inconsistencies are logged. Stories and legitimate criticism are not treated as items to erase.",
      details: [
        "Monitoring ongoing public remarks, executive interviews, and customer review replies against the baseline Message Core.",
        "Logging detected discrepancies or messaging drift before they become reputational liabilities.",
        "Updating the factual playbook as verified circumstances evolve.",
        "Refusing requests to treat published news stories or fair customer criticisms as removal targets.",
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <Breadcrumbs items={[{ label: "Our Approach" }]} />

      {/* Hero */}
      <div className="max-w-4xl space-y-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-paper-dark border border-paper-border text-xs font-mono text-ink-muted">
          <span>Methodological Framework</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal tracking-tight">
          Write the account, the owners, and the limits.
        </h1>
        <p className="text-lg sm:text-xl text-ink-muted leading-relaxed">
          We start with what is already public and what the company can support. Narratives, question lists, and response protocols follow from that. Monitoring checks consistency. It does not assign a rating, and it does not offer to erase a fair criticism or a published story.
        </p>
      </div>

      {/* 4 Stages Detailed Process */}
      <div className="space-y-10">
        <div className="border-b border-paper-border pb-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold">
            The Four Execution Stages
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {stages.map((stage) => (
            <div
              key={stage.step}
              className="bg-white border border-paper-border rounded-3xl p-8 sm:p-12 hover:border-[#dcd6cc] transition-all grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-4 space-y-3">
                <div className="text-xs font-mono text-terracotta-600 font-bold tracking-wider">
                  STAGE {stage.step}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                  {stage.title}
                </h3>
                <blockquote className="text-sm font-serif italic text-ink-light pt-2 border-l-2 border-terracotta-500 pl-3">
                  &ldquo;{stage.summary}&rdquo;
                </blockquote>
              </div>

              <div className="lg:col-span-8 bg-paper-muted/40 p-6 sm:p-8 rounded-2xl border border-paper-border/80 space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-light font-mono">
                  Methodology & Execution
                </h4>
                <ul className="space-y-3 text-sm text-ink-muted">
                  {stage.details.map((d, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Three Inviolable Principles */}
      <div className="bg-[#181513] text-stone-100 rounded-3xl p-8 sm:p-14 border border-obsidian-border space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="text-[11px] font-mono tracking-widest uppercase text-terracotta-400 font-semibold">
            Non-Negotiable Standards
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-white">
            Three foundational principles.
          </h2>
          <p className="text-sm text-stone-400">
            These commitments govern every engagement, proposal, and client document we produce.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          <div className="p-6 rounded-2xl bg-stone-900/80 border border-stone-800 space-y-3">
            <div className="p-2.5 w-fit rounded-xl bg-terracotta-500/20 text-terracotta-400">
              <Scale className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-medium text-stone-100">Say what you can support</h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Narratives, replies, and spokesperson notes stay inside the facts the company can point to. If evidence is missing, the claim is excluded from the script.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-stone-900/80 border border-stone-800 space-y-3">
            <div className="p-2.5 w-fit rounded-xl bg-terracotta-500/20 text-terracotta-400">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-medium text-stone-100">Activity is not coverage</h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              A pitch, a reply, and an interview request are different events. None of them is an endorsement by default. We never report activity counts as press placements.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-stone-900/80 border border-stone-800 space-y-3">
            <div className="p-2.5 w-fit rounded-xl bg-terracotta-500/20 text-terracotta-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-medium text-stone-100">The record stays</h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Legitimate criticism and published stories are not treated as items to erase. A response does not imply a removal, and our practice refuses removal assignments.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-paper-card border border-paper-border rounded-3xl p-8 sm:p-12 text-center space-y-6">
        <h3 className="font-serif text-2xl sm:text-3xl text-ink font-normal">
          Apply this approach to your upcoming announcement.
        </h3>
        <p className="text-sm text-ink-muted max-w-xl mx-auto">
          We can examine your current public positioning and build an agreed factual foundation.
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

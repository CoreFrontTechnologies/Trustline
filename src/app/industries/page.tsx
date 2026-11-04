import Link from "next/link";
import { ArrowRight, Building2, Star, Users, AlertOctagon, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Industries and Use Cases",
  description:
    "Situations the offer is designed for across B2B firms, review platforms, employer messaging, and teams handling difficult public inquiries.",
};

export default function IndustriesPage() {
  const useCases = [
    {
      id: "b2b",
      title: "Business-to-business companies",
      quote:
        "A trade narrative, a media list organized by beat, and a spokesperson prepared for a specific product question. Outreach activity is not described as coverage.",
      context:
        "Technical enterprise and B2B software companies operating in specialized verticals where journalists and industry analysts evaluate architectural facts rather than consumer hype.",
      keyPreparation: [
        "Trade narrative limited to verifiable product performance and customer impact.",
        "Media directories mapped to specialized technical beats.",
        "Preparation for deep-dive technical scrutiny from skeptical editors.",
        "Strict separation between outreach activity counts and editorial coverage.",
      ],
      disclaimer: "No promise of press coverage, rankings, or editorial placements.",
      icon: Building2,
    },
    {
      id: "reviews",
      title: "Companies with public reviews",
      quote:
        "A response framework for praise, errors, and legitimate criticism. The criticism that is fair remains visible.",
      context:
        "Organizations facing high-velocity public reviews across customer review platforms, app stores, or trade forums where uncoordinated replies create reputational exposure.",
      keyPreparation: [
        "Classification system distinguishing praise, factual inaccuracies, and legitimate criticism.",
        "Pre-approved response paths that acknowledge shortcomings honestly.",
        "Rules prohibiting defensive argumentation or attempts to suppress valid feedback.",
        "Consistency check ensuring replies align with published warranty and service terms.",
      ],
      disclaimer: "We do not delete reviews, manipulate star ratings, or fabricate praise.",
      icon: Star,
    },
    {
      id: "employers",
      title: "Employers",
      quote:
        "Careers language and leadership notes checked against the public story and against what managers will stand behind. Hiring itself is not the offer.",
      context:
        "Leadership and people teams seeking alignment between external recruitment messaging and internal working realities, preventing post-hire disappointment and public employee backlash.",
      keyPreparation: [
        "Audit of career page claims against verified day-to-day team experiences.",
        "Response frameworks for public employee review platforms like Glassdoor and Blind.",
        "Supportable messaging for organizational restructuring or internal changes.",
        "Internal coordination between talent acquisition copy and corporate disclosures.",
      ],
      disclaimer: "Hiring, recruiting, and headhunting are not part of the service offer.",
      icon: Users,
    },
    {
      id: "difficult-questions",
      title: "Teams handling a difficult question",
      quote:
        "Issue planning, owners, and response language. The work does not include removing coverage or promising that a story will be withdrawn.",
      context:
        "Leadership navigating immediate operational disruptions, regulatory inquiries, product recalls, or emerging investigative reporting.",
      keyPreparation: [
        "Fast documentation separating verified facts, identified unknowns, and rumors.",
        "Clear designation of single-source spokesperson authorization and approver hierarchy.",
        "Drafting of measured holding statements and tough-question briefing packs.",
        "Explicit boundaries defining claims leadership will refuse to make in public.",
      ],
      disclaimer: "We do not offer to remove published stories or silence legitimate scrutiny.",
      icon: AlertOctagon,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <Breadcrumbs items={[{ label: "Industries & Use Cases" }]} />

      {/* Hero */}
      <div className="max-w-3xl space-y-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-paper-dark border border-paper-border text-xs font-mono text-ink-muted">
          <span>Application Scenarios</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal tracking-tight">
          Industries and use cases
        </h1>
        <p className="text-lg text-ink-muted leading-relaxed">
          These are situations the offer is designed for. They are not a claim that Trustline has already completed a project in each one.
        </p>
      </div>

      {/* 4 Detailed Use Cases */}
      <div className="space-y-12">
        {useCases.map((uc, index) => {
          const Icon = uc.icon;
          return (
            <div
              key={uc.id}
              className="bg-white border border-paper-border rounded-3xl p-8 sm:p-12 space-y-8 hover:border-[#dcd6cc] transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-paper-border/60 pb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-3 rounded-2xl bg-paper-muted text-terracotta-600">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-ink-soft">USE CASE 0{index + 1}</span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                      {uc.title}
                    </h2>
                  </div>
                </div>
                <div className="text-xs font-mono text-ink-soft bg-paper-muted px-3 py-1 rounded-full self-start sm:self-auto">
                  Structured Framework
                </div>
              </div>

              {/* Central Positioning Quote */}
              <blockquote className="p-6 rounded-2xl bg-[#faf6ef] border-l-4 border-terracotta-500 font-serif italic text-lg sm:text-xl text-ink-light">
                &ldquo;{uc.quote}&rdquo;
              </blockquote>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-5 space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-light font-mono">
                    Operational Context
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {uc.context}
                  </p>
                  <div className="p-3.5 rounded-xl bg-paper-muted/50 border border-paper-border text-xs text-ink-soft italic">
                    {uc.disclaimer}
                  </div>
                </div>

                <div className="md:col-span-7 space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-light font-mono">
                    Typical Communications Focus
                  </h3>
                  <ul className="space-y-2.5 text-sm text-ink-light">
                    {uc.keyPreparation.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Box */}
      <div className="bg-paper-card border border-paper-border rounded-3xl p-8 sm:p-12 text-center space-y-6">
        <h3 className="font-serif text-2xl sm:text-3xl text-ink font-normal">
          Facing one of these communications situations?
        </h3>
        <p className="text-sm text-ink-muted max-w-xl mx-auto">
          We can outline what factual preparation is needed, what spokespersons can say, and who owns the approved record.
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

import Link from "next/link";
import { ArrowRight, BookOpen, Clock, FileText } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Insights & Strategic Notes",
  description:
    "Critical perspectives on responsible communications practice, measurement ethics, and issue response boundaries.",
};

export default function InsightsPage() {
  const articles = [
    {
      slug: "pitches-are-not-coverage",
      title: "A pitch count is not coverage",
      topic: "Measurement & Reporting Discipline",
      readTime: "4 min read",
      summary:
        "Pitches, replies, and interview requests are three fundamentally different events. Reporting them as interchangeable metrics creates an inaccurate picture of public communications progress.",
      preview:
        "When an agency or internal team reports that twenty pitches were sent, it has described activity, not outcome. If two reporters write back with follow-up questions, the team has received replies, not stories. When one editor schedules a preliminary background call, the company has an interview request, not an endorsement...",
    },
    {
      slug: "the-record-stays",
      title: "A response plan is not a request to delete the record",
      topic: "Issue & Crisis Governance",
      readTime: "5 min read",
      summary:
        "Issue work prepares what the organization will say and who will say it. It does not take down a story, suppress a whistleblower, or erase legitimate criticism from the public record.",
      preview:
        "When an organization faces intense public questioning, leadership often demands to know how quickly the unfavorable story can be made to disappear. In responsible communications practice, that objective is rejected from the start. A response plan assigns responsibility; it distinguishes established facts from unknowns; it establishes language for hard questions...",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <Breadcrumbs items={[{ label: "Insights" }]} />

      {/* Hero */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-paper-dark border border-paper-border text-xs font-mono text-ink-muted">
          <span>Perspectives & Notes</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal tracking-tight">
          Insights on communications practice.
        </h1>
        <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
          Thoughtful, professional notes on communications discipline, factual boundaries, and the distinction between activity and outcomes.
        </p>
      </div>

      {/* Editorial Article Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {articles.map((art) => (
          <article
            key={art.slug}
            className="bg-white border border-paper-border rounded-3xl p-8 sm:p-10 flex flex-col justify-between hover:border-[#dcd6cc] transition-all group space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-ink-soft">
                <span className="text-terracotta-600 font-semibold uppercase tracking-wider">
                  {art.topic}
                </span>
                <span>{art.readTime}</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink group-hover:text-terracotta-600 transition-colors">
                <Link href={`/insights/${art.slug}`}>
                  {art.title}
                </Link>
              </h2>

              <p className="text-sm font-medium text-ink-light leading-relaxed">
                {art.summary}
              </p>

              <p className="text-xs text-ink-muted leading-relaxed font-serif italic pt-2 border-t border-paper-border/60">
                &ldquo;{art.preview}&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-paper-border/60">
              <Link
                href={`/insights/${art.slug}`}
                className="inline-flex items-center space-x-2 text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 group-hover:translate-x-1 transition-transform"
              >
                <span>Read complete note</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Disclaimers & Ethics Note */}
      <div className="p-6 rounded-2xl bg-paper-muted/50 border border-paper-border text-xs text-ink-muted leading-relaxed space-y-2">
        <div className="font-semibold text-ink font-mono uppercase tracking-wider">
          Editorial Policy
        </div>
        <p>
          These articles reflect the operating philosophy of Trustline. We do not publish fabricated industry surveys, synthetic journalist testimonials, or invented ROI statistics. All frameworks are grounded in structural communications realities.
        </p>
      </div>
    </div>
  );
}

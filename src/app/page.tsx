import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Users,
  Compass,
  AlertTriangle,
  Building2,
  Briefcase,
  HelpCircle,
  MessageSquare,
  Search,
  Lock,
} from "lucide-react";
import InteractiveBriefCard from "@/components/InteractiveBriefCard";
import { servicesData } from "@/data/servicesData";

export default function HomePage() {
  return (
    <div className="space-y-24 sm:space-y-32 pb-24">
      {/* SECTION 1: HERO */}
      <section className="relative pt-12 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Editorial Headline & Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-paper-dark border border-paper-border text-xs font-mono text-ink-muted">
                <span className="w-2 h-2 rounded-full bg-terracotta-500"></span>
                <span>Factual Communications & Reputation</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ink font-normal tracking-tight leading-[1.12]">
                Communications that stay with the facts.
              </h1>

              <p className="text-lg sm:text-xl text-ink-light leading-relaxed max-w-xl">
                Trustline helps teams understand how they are described, prepare what a spokesperson can say, and keep later messages consistent with the facts.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="px-6 py-3.5 text-sm font-semibold text-white bg-terracotta-500 hover:bg-terracotta-600 rounded-full transition-all shadow-xs hover:shadow-md"
                >
                  Discuss your communications needs
                </Link>
                <Link
                  href="/work"
                  className="px-6 py-3.5 text-sm font-medium text-ink bg-white/80 hover:bg-white border border-[#dcd6cc] rounded-full transition-all hover:border-ink/20 shadow-xs"
                >
                  See an illustrative scenario
                </Link>
              </div>

              {/* Distinctions Note */}
              <div className="pt-4 border-t border-[#e8e2d4] text-xs text-ink-soft space-y-1 max-w-md">
                <p className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-terracotta-600 shrink-0" />
                  <span>We do not guarantee coverage, ratings, or removal of legitimate criticism.</span>
                </p>
                <p className="pl-5 text-[11px] text-ink-muted">
                  Preparation, messaging boundaries, and consistency protocols.
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Brief Card (Modeled after Mailwright preview card) */}
            <div className="lg:col-span-6 flex justify-center">
              <InteractiveBriefCard />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE PROBLEM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-paper-border rounded-3xl p-8 sm:p-14 shadow-xs">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold">
              The Structural Friction
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink font-normal tracking-tight">
              The company is answering in public without a shared account.
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              <p>
                Reviews, reporter questions, employee comments, and leadership remarks can each create a different version of the company&apos;s story. What is promised in a sales briefing may contradict what engineering acknowledges in a support thread, while recruitment copy overpromises working conditions.
              </p>
              <p>
                When difficult questions arrive, teams frequently respond in a hurry without agreed facts, designated ownership, or boundaries for what cannot be claimed. The outcome is messaging drift: statements that crumble under follow-up questions, defensive retractions, and eroded credibility.
              </p>
            </div>
            <div className="pt-4 border-t border-paper-border/80 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="space-y-1">
                <div className="font-semibold text-ink">Conflicting Versions</div>
                <div className="text-xs text-ink-soft">Different spokespeople improvise disparate explanations under pressure.</div>
              </div>
              <div className="space-y-1">
                <div className="font-semibold text-ink">Undefined Boundaries</div>
                <div className="text-xs text-ink-soft">Teams make claims beyond what internal documentation can support.</div>
              </div>
              <div className="space-y-1">
                <div className="font-semibold text-ink">Distorted Goals</div>
                <div className="text-xs text-ink-soft">Treating valid criticism as an erasure task rather than addressing facts.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHO THE WORK IS FOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold">
            Stakeholder Focus
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-ink font-normal tracking-tight">
            Designed for teams managing public scrutiny.
          </h2>
          <p className="text-sm sm:text-base text-ink-muted">
            Different roles encounter the same core challenge: maintaining factual integrity across distinct public touchpoints.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Comms Leads */}
          <div className="bg-paper-card border border-paper-border rounded-3xl p-8 hover:border-[#dcd6cc] transition-all space-y-4">
            <div className="flex items-center space-x-3 text-terracotta-600">
              <div className="p-2.5 rounded-xl bg-terracotta-50">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-medium text-ink">Communications Leads</h3>
            </div>
            <p className="text-base text-ink-light leading-relaxed">
              &ldquo;You need one account of the facts, a review habit, and a protocol more than one spokesperson can follow without inventing a new version.&rdquo;
            </p>
            <p className="text-xs text-ink-soft leading-relaxed pt-2 border-t border-paper-border/60">
              We help comms leaders build centralized reference playbooks so that secondary spokespersons, agency partners, and regional teams remain strictly aligned on supportable assertions.
            </p>
          </div>

          {/* Card 2: Founders */}
          <div className="bg-paper-card border border-paper-border rounded-3xl p-8 hover:border-[#dcd6cc] transition-all space-y-4">
            <div className="flex items-center space-x-3 text-terracotta-600">
              <div className="p-2.5 rounded-xl bg-terracotta-50">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-medium text-ink">Founders Who Speak in Public</h3>
            </div>
            <p className="text-base text-ink-light leading-relaxed">
              &ldquo;The useful work is a narrative and a question list the founder can actually use. It is not a script that pretends the founder is a different person.&rdquo;
            </p>
            <p className="text-xs text-ink-soft leading-relaxed pt-2 border-t border-paper-border/60">
              We respect your authentic technical perspective. Preparation focuses on tough trade questions and supportable data points, not theatrical corporate buzzwords.
            </p>
          </div>

          {/* Card 3: People Leaders */}
          <div className="bg-paper-card border border-paper-border rounded-3xl p-8 hover:border-[#dcd6cc] transition-all space-y-4">
            <div className="flex items-center space-x-3 text-terracotta-600">
              <div className="p-2.5 rounded-xl bg-terracotta-50">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-medium text-ink">People Leaders</h3>
            </div>
            <p className="text-base text-ink-light leading-relaxed">
              &ldquo;Hiring messages and the public story have drifted apart. Employer communications should be checked against what the company already says, and against the job as it is.&rdquo;
            </p>
            <p className="text-xs text-ink-soft leading-relaxed pt-2 border-t border-paper-border/60">
              We align career pages, Glassdoor responses, and internal all-hands notices with actual working conditions to prevent costly attrition and employee distrust.
            </p>
          </div>

          {/* Card 4: Leaders Handling a Live Question */}
          <div className="bg-paper-card border border-paper-border rounded-3xl p-8 hover:border-[#dcd6cc] transition-all space-y-4">
            <div className="flex items-center space-x-3 text-terracotta-600">
              <div className="p-2.5 rounded-xl bg-terracotta-50">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-medium text-ink">Leaders Handling a Live Question</h3>
            </div>
            <p className="text-base text-ink-light leading-relaxed">
              &ldquo;You need owners, known facts, and language for what is still unknown. You do not need a plan whose goal is to make a published story disappear.&rdquo;
            </p>
            <p className="text-xs text-ink-soft leading-relaxed pt-2 border-t border-paper-border/60">
              We establish emergency single-owner approvals, distinguish verifiable facts from unverified rumors, and draft composed statements that withstand subsequent scrutiny.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: SERVICES OVERVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-paper-border pb-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold">
              The Engagement Scope
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink font-normal tracking-tight">
              What the engagement can include.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center space-x-2 text-sm font-semibold text-terracotta-600 hover:text-terracotta-700"
          >
            <span>Explore all services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <div
              key={service.slug}
              className="bg-white border border-paper-border rounded-2xl p-7 flex flex-col justify-between hover:border-[#dcd6cc] hover:shadow-xs transition-all group"
            >
              <div className="space-y-3">
                <div className="text-xs font-mono text-ink-soft">0{index + 1}</div>
                <h3 className="font-serif text-xl font-medium text-ink group-hover:text-terracotta-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-paper-border/60 flex items-center justify-between text-xs font-medium text-terracotta-600">
                <Link
                  href={`/services/${service.slug}`}
                  className="flex items-center space-x-1.5 group-hover:translate-x-1 transition-transform"
                >
                  <span>Detailed breakdown</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: OUR APPROACH */}
      <section className="bg-white border-y border-paper-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold">
              Methodology
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink font-normal tracking-tight">
              Write the account, the owners, and the limits.
            </h2>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              We start with what is already public and what the company can support. Narratives, question lists, and response protocols follow from that. Monitoring checks consistency. It does not assign a rating, and it does not offer to erase a fair criticism or a published story.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3 p-6 rounded-2xl bg-paper-muted/50 border border-paper-border">
              <div className="font-mono text-sm text-terracotta-600 font-bold">01</div>
              <h3 className="font-serif text-xl font-medium text-ink">Read what is already public</h3>
              <p className="text-xs text-ink-muted leading-relaxed">
                Sources, claims, and the gaps between them, including criticism. The uncomfortable themes stay in the note.
              </p>
            </div>

            <div className="space-y-3 p-6 rounded-2xl bg-paper-muted/50 border border-paper-border">
              <div className="font-mono text-sm text-terracotta-600 font-bold">02</div>
              <h3 className="font-serif text-xl font-medium text-ink">Write what you can say</h3>
              <p className="text-xs text-ink-muted leading-relaxed">
                A narrative and a question list limited to points the company can support. Awkward questions are included on purpose.
              </p>
            </div>

            <div className="space-y-3 p-6 rounded-2xl bg-paper-muted/50 border border-paper-border">
              <div className="font-mono text-sm text-terracotta-600 font-bold">03</div>
              <h3 className="font-serif text-xl font-medium text-ink">Assign the owners</h3>
              <p className="text-xs text-ink-muted leading-relaxed">
                A spokesperson, an approver, and a protocol for a review or an issue. The protocol says what will not be claimed.
              </p>
            </div>

            <div className="space-y-3 p-6 rounded-2xl bg-paper-muted/50 border border-paper-border">
              <div className="font-mono text-sm text-terracotta-600 font-bold">04</div>
              <h3 className="font-serif text-xl font-medium text-ink">Check later messages</h3>
              <p className="text-xs text-ink-muted leading-relaxed">
                New replies and remarks are compared with the approved account. Inconsistencies are logged. Stories and legitimate criticism are not treated as items to erase.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-paper-border flex justify-between items-center flex-wrap gap-4">
            <div className="text-xs text-ink-soft font-mono">
              Three inviolable principles: Say what you can support • Activity is not coverage • The record stays
            </div>
            <Link
              href="/approach"
              className="text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 flex items-center gap-1.5"
            >
              <span>Read the detailed approach framework</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHAT CLIENTS LEAVE WITH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold">
            Deliverables
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-ink font-normal tracking-tight">
            What clients leave with.
          </h2>
          <p className="text-sm text-ink-muted max-w-2xl">
            Tangible, documented assets and protocols that anchor your organization&apos;s communications in verified reality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Audit Note", desc: "A rigorous catalog of current public descriptions, identifying factual discrepancies and recurring criticisms." },
            { title: "Message Core", desc: "The verified factual foundation from which all subsequent audience-specific notes are derived." },
            { title: "Press Narrative", desc: "A media-ready document strictly limited to claims that internal evidence can substantiate." },
            { title: "Issue Brief", desc: "Emergency holding statements and verified answers for difficult or sensitive public inquiries." },
            { title: "Media List by Beat", desc: "Journalist directories organized by beat and coverage history, rather than bulk blast lists." },
            { title: "Spokesperson Materials", desc: "Preparation packs with challenging, skeptical questions and supportable answers." },
            { title: "Response Protocol", desc: "Defines single-source ownership, approval steps, and explicit boundaries for what will not be claimed." },
            { title: "Consistency Checklist", desc: "An ongoing review matrix to evaluate subsequent remarks, interviews, and posts against approved facts." },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-paper-border space-y-2">
              <div className="w-8 h-8 rounded-lg bg-paper-muted flex items-center justify-center text-xs font-mono font-semibold text-terracotta-600">
                0{i + 1}
              </div>
              <h3 className="font-serif text-lg font-medium text-ink">{item.title}</h3>
              <p className="text-xs text-ink-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-paper-dark/40 border border-paper-border text-center text-xs text-ink-soft">
          <span>Notice: Deliverables are created for contracted client engagements. The items listed above illustrate the formal components of a standard engagement scope.</span>
        </div>
      </section>

      {/* SECTION 7: INDUSTRIES AND USE CASES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold">
            Use Cases
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-ink font-normal tracking-tight">
            Situations the offer is designed for.
          </h2>
          <p className="text-xs text-ink-soft font-mono">
            These are situations the offer is designed for. They are not a claim that Trustline has already completed a project in each one.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-3xl bg-white border border-paper-border space-y-3">
            <h3 className="font-serif text-xl font-medium text-ink">Business-to-Business Companies</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              &ldquo;A trade narrative, a media list organized by beat, and a spokesperson prepared for a specific product question. Outreach activity is not described as coverage.&rdquo;
            </p>
            <p className="text-xs text-ink-soft pt-2 border-t border-paper-border/60">
              Ideal for technical enterprise firms navigating niche trade press where precision and nuance supersede sensational slogans.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-paper-border space-y-3">
            <h3 className="font-serif text-xl font-medium text-ink">Companies with Public Reviews</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              &ldquo;A response framework for praise, errors, and legitimate criticism. The criticism that is fair remains visible.&rdquo;
            </p>
            <p className="text-xs text-ink-soft pt-2 border-t border-paper-border/60">
              For consumer or marketplace businesses seeking structured guidelines for acknowledging valid product shortcomings without defensiveness.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-paper-border space-y-3">
            <h3 className="font-serif text-xl font-medium text-ink">Employers</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              &ldquo;Careers language and leadership notes checked against the public story and against what managers will stand behind. Hiring itself is not the offer.&rdquo;
            </p>
            <p className="text-xs text-ink-soft pt-2 border-t border-paper-border/60">
              For organizations experiencing public review friction or recruitment disconnects between talent marketing claims and actual workplace realities.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-paper-border space-y-3">
            <h3 className="font-serif text-xl font-medium text-ink">Teams Handling a Difficult Question</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              &ldquo;Issue planning, owners, and response language. The work does not include removing coverage or promising that a story will be withdrawn.&rdquo;
            </p>
            <p className="text-xs text-ink-soft pt-2 border-t border-paper-border/60">
              For organizations facing immediate reporter scrutiny, product recalls, or operational disruptions requiring disciplined crisis ownership.
            </p>
          </div>
        </div>

        <div className="text-center pt-2">
          <Link
            href="/industries"
            className="inline-flex items-center space-x-2 text-sm font-semibold text-terracotta-600 hover:text-terracotta-700"
          >
            <span>Learn more about industry applications</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* SECTION 8: ILLUSTRATIVE WORK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#181513] text-stone-100 rounded-3xl p-8 sm:p-12 border border-obsidian-border space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800 pb-6">
            <div className="space-y-1">
              <span className="text-[11px] font-mono tracking-widest uppercase text-terracotta-400 font-bold">
                Illustrative scenario — not a real client engagement or reported result.
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-white">
                A 30-day communications plan for an example B2B company.
              </h2>
            </div>
            <Link
              href="/work"
              className="px-5 py-2.5 rounded-full text-xs font-semibold bg-terracotta-500 hover:bg-terracotta-600 text-white transition-colors flex items-center gap-2"
            >
              <span>Examine full scenario breakdown</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-sm">
            <div className="lg:col-span-7 space-y-4 text-stone-300 leading-relaxed font-sans">
              <p>
                In this fictional planning exercise, an example B2B company is preparing to explain a significant product transition. It currently possesses no shared press narrative, no media list, and no protocol for handling skeptical trade press inquiries.
              </p>
              <p>
                Crucially, when an imagined team member asks whether a critical paragraph could be removed if published, the response protocol refuses that goal. Legitimate criticism stays in place; preparation focuses on verified facts and clear ownership.
              </p>
              <div className="p-4 rounded-xl bg-stone-900/90 border border-stone-800 text-xs font-mono text-stone-400">
                Rule in the fiction: Tailored pitches, replies, and interview requests are simulated planning counts. They are not placements and not endorsements.
              </div>
            </div>

            <div className="lg:col-span-5 bg-stone-900/60 p-6 rounded-2xl border border-stone-800 font-mono space-y-4">
              <div className="text-xs uppercase text-stone-400 tracking-wider">
                Simulated Mock Tracker Preview
              </div>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-stone-800">
                  <span className="text-stone-400">Tailored pitches (simulated):</span>
                  <span className="text-stone-200 font-bold">25</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-800">
                  <span className="text-stone-400">Journalist replies (simulated):</span>
                  <span className="text-stone-200 font-bold">5</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-800">
                  <span className="text-stone-400">Interview requests (simulated):</span>
                  <span className="text-stone-200 font-bold">2</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-stone-400">Fictional planning window:</span>
                  <span className="text-stone-200 font-bold">30 days</span>
                </div>
              </div>
              <div className="text-[11px] text-stone-500 italic pt-1">
                * Simulated planning figures only. Not a measure of press coverage, placement success, or newsroom agreement.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: INSIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-paper-border pb-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold">
              Strategic Notes
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink font-normal tracking-tight">
              Insights on communications practice.
            </h2>
          </div>
          <Link
            href="/insights"
            className="inline-flex items-center space-x-2 text-sm font-semibold text-terracotta-600 hover:text-terracotta-700"
          >
            <span>Read all insights</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Article 1 */}
          <article className="bg-white border border-paper-border rounded-3xl p-8 hover:border-[#dcd6cc] transition-all space-y-4">
            <div className="text-xs font-mono text-terracotta-600 uppercase tracking-wider">
              Measurement & Discipline
            </div>
            <h3 className="font-serif text-2xl font-medium text-ink">
              <Link href="/insights/pitches-are-not-coverage" className="hover:text-terracotta-600 transition-colors">
                A pitch count is not coverage.
              </Link>
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Pitches, replies, and interview requests are three fundamentally different events. Reporting them as interchangeable metrics creates an inaccurate picture of public communications progress.
            </p>
            <div className="pt-4 border-t border-paper-border/60">
              <Link
                href="/insights/pitches-are-not-coverage"
                className="text-xs font-semibold text-terracotta-600 hover:underline inline-flex items-center gap-1"
              >
                <span>Read note</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* Article 2 */}
          <article className="bg-white border border-paper-border rounded-3xl p-8 hover:border-[#dcd6cc] transition-all space-y-4">
            <div className="text-xs font-mono text-terracotta-600 uppercase tracking-wider">
              Issue & Crisis Policy
            </div>
            <h3 className="font-serif text-2xl font-medium text-ink">
              <Link href="/insights/the-record-stays" className="hover:text-terracotta-600 transition-colors">
                A response plan is not a request to delete the record.
              </Link>
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Issue work prepares what the organization will say and who will say it. It does not take down a story, suppress a whistleblower, or erase legitimate criticism from the public record.
            </p>
            <div className="pt-4 border-t border-paper-border/60">
              <Link
                href="/insights/the-record-stays"
                className="text-xs font-semibold text-terracotta-600 hover:underline inline-flex items-center gap-1"
              >
                <span>Read note</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* SECTION 10: FINAL CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-paper-card border border-paper-border rounded-3xl p-8 sm:p-16 text-center space-y-6 max-w-4xl mx-auto shadow-xs">
          <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold">
            Next Steps
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-ink font-normal tracking-tight">
            Discuss your communications needs.
          </h2>
          <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl mx-auto">
            Share the announcement or the question, the audiences involved, and what a spokesperson can already say in public.
          </p>

          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-terracotta-500 hover:bg-terracotta-600 rounded-full transition-all shadow-xs hover:shadow-md"
            >
              Discuss your communications needs
            </Link>
          </div>

          <div className="pt-6 border-t border-paper-border text-xs text-ink-soft max-w-md mx-auto space-y-1">
            <p className="font-medium text-ink-light">Confidentiality reminder:</p>
            <p>Do not send secrets, legal strategy, or customer lists.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

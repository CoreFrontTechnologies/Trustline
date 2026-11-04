import Link from "next/link";
import { ArrowRight, ShieldCheck, CheckCircle2, AlertTriangle, FileText } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { servicesData } from "@/data/servicesData";

export const metadata = {
  title: "Services Overview",
  description:
    "Explore Trustline's six core services across reputation audits, stakeholder communications, media relations, issue response, employer reputation, and monitoring.",
};

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <Breadcrumbs items={[{ label: "Services" }]} />

      {/* Hero */}
      <div className="max-w-3xl space-y-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-paper-dark border border-paper-border text-xs font-mono text-ink-muted">
          <span>Engagement Capabilities</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal tracking-tight">
          What the engagement can include.
        </h1>
        <p className="text-lg text-ink-muted leading-relaxed">
          Trustline provides six specialized communications services designed to anchor your public remarks in verified facts, establish clear single-source ownership, and maintain consistency over time.
        </p>

        {/* Ethical Boundaries Alert */}
        <div className="p-5 rounded-2xl bg-[#fdf6f2] border border-[#f3d9cb] text-xs text-ink-light space-y-1.5">
          <div className="font-semibold text-terracotta-800 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-terracotta-600" />
            <span>Explicit Practice Boundaries</span>
          </div>
          <p className="text-ink-muted leading-relaxed">
            Trustline does not promise press coverage, guaranteed review ratings, journalist endorsements, or the removal of legitimate public criticism. Our work focuses on internal fact synthesis, spokesperson readiness, boundary-setting, and consistency tracking.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {servicesData.map((service, index) => (
          <div
            key={service.slug}
            className="bg-white border border-paper-border rounded-3xl p-8 hover:border-[#dcd6cc] transition-all flex flex-col justify-between space-y-6 group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-ink-soft">
                <span>SERVICE 0{index + 1}</span>
                <span className="px-2.5 py-0.5 rounded bg-paper-muted text-ink-light">
                  {service.id}
                </span>
              </div>

              <h2 className="font-serif text-2xl font-medium text-ink group-hover:text-terracotta-600 transition-colors">
                <Link href={`/services/${service.slug}`}>
                  {service.title}
                </Link>
              </h2>

              <p className="text-sm text-ink-muted leading-relaxed">
                {service.shortDescription}
              </p>

              <div className="pt-4 border-t border-paper-border/60 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-ink-light font-mono">
                  Primary Deliverables Include:
                </div>
                <ul className="text-xs text-ink-muted space-y-1.5">
                  {service.whatClientReceives.slice(0, 3).map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-terracotta-600 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-paper-border/60">
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center space-x-2 text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 group-hover:translate-x-1 transition-transform"
              >
                <span>Read complete scope & limits</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA Card */}
      <div className="bg-paper-card border border-paper-border rounded-3xl p-8 sm:p-12 text-center space-y-6">
        <h3 className="font-serif text-2xl sm:text-3xl text-ink font-normal">
          Unsure which service matches your current situation?
        </h3>
        <p className="text-sm text-ink-muted max-w-xl mx-auto">
          We can review the nature of your upcoming announcement or inquiry and outline the appropriate factual preparation required.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-terracotta-500 hover:bg-terracotta-600 rounded-full transition-all shadow-xs"
        >
          Discuss your communications needs
        </Link>
      </div>
    </div>
  );
}

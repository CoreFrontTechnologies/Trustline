import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqAccordion from "@/components/FaqAccordion";
import { defaultFaqs } from "@/data/faqsData";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Direct answers regarding Trustline's capabilities, legal structure, boundaries, and engagement process.",
};

export default function FaqsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <Breadcrumbs items={[{ label: "Frequently Asked Questions" }]} />

      {/* Hero */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-paper-dark border border-paper-border text-xs font-mono text-ink-muted">
          <span>Direct Answers</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal tracking-tight">
          Frequently asked questions.
        </h1>
        <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
          Clear, unambiguous answers about what Trustline provides, what we refuse to promise, and how engagements are initiated.
        </p>
      </div>

      {/* FAQ Accordion Component */}
      <div className="pt-2">
        <FaqAccordion items={defaultFaqs} />
      </div>

      {/* Structured FAQ Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: defaultFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />

      {/* Contact Prompt */}
      <div className="bg-paper-card border border-paper-border rounded-3xl p-8 sm:p-12 text-center space-y-6">
        <h3 className="font-serif text-2xl sm:text-3xl text-ink font-normal">
          Have a specific communications question?
        </h3>
        <p className="text-sm text-ink-muted max-w-xl mx-auto">
          Share your announcement or question, the audiences involved, and what your spokespersons can already say in public.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold text-white bg-terracotta-500 hover:bg-terracotta-600 rounded-full transition-all shadow-sm"
        >
          Discuss your communications needs
        </Link>
      </div>
    </div>
  );
}

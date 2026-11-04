import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import { ShieldCheck, MapPin, Building, Lock } from "lucide-react";

export const metadata = {
  title: "Discuss Your Communications Needs",
  description:
    "Share the announcement or the question, the audiences involved, and what a spokesperson can already say in public. Notice: form performs local validation only.",
};

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <Breadcrumbs items={[{ label: "Contact" }]} />

      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-paper-dark border border-paper-border text-xs font-mono text-ink-muted">
          <span>Communications Brief</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal tracking-tight">
          Discuss your communications needs.
        </h1>
        <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
          Share the announcement or the question, the audiences involved, and what a spokesperson can already say in public.
        </p>
      </div>

      {/* Main Contact Form Component */}
      <ContactForm />

      {/* Corporate Reference Information */}
      <div className="p-8 rounded-3xl bg-paper-card border border-paper-border grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-ink-muted">
        <div className="space-y-2">
          <div className="font-semibold text-ink font-mono uppercase tracking-wider flex items-center gap-1.5">
            <Building className="w-4 h-4 text-terracotta-600" />
            <span>Legal Operator</span>
          </div>
          <p className="leading-relaxed">
            Trustline is a brand of <strong>Nxtfluencez LLC</strong>, a limited liability company registered in Delaware, United States.
          </p>
        </div>

        <div className="space-y-2">
          <div className="font-semibold text-ink font-mono uppercase tracking-wider flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-terracotta-600" />
            <span>Registered Address</span>
          </div>
          <p className="font-mono text-ink-light leading-relaxed">
            8 The Green, STE A, Dover, DE 19901, United States
          </p>
          <p className="text-[11px] text-ink-soft italic">
            This address is published as the company address supplied for the site. It is not described as a place to visit.
          </p>
        </div>
      </div>
    </div>
  );
}

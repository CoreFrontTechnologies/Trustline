import Link from "next/link";
import { ShieldCheck, FileCheck, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#e2dcce] bg-[#f7f3ea] text-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-baseline space-x-2">
              <span className="font-serif text-3xl font-medium tracking-tight text-ink">
                Trustline
              </span>
              <span className="text-[11px] uppercase tracking-wider text-ink-soft font-mono px-2 py-0.5 bg-paper-dark/60 rounded">
                Reputation & PR
              </span>
            </div>
            <p className="font-serif italic text-lg text-ink-light">
              &ldquo;Communications that stay with the facts.&rdquo;
            </p>
            <p className="text-sm text-ink-muted leading-relaxed max-w-sm">
              Reputation, PR, and communications work grounded in supportable facts, clear ownership, and consistent messages.
            </p>
            <div className="pt-2 text-xs text-ink-soft space-y-1">
              <p className="font-semibold text-ink-light">
                Trustline is a brand of Nxtfluencez LLC
              </p>
              <p>A limited liability company registered in Delaware, United States.</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-light font-mono">
              Practice
            </h4>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li>
                <Link href="/services" className="hover:text-terracotta-600 transition-colors">
                  Services Overview
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-terracotta-600 transition-colors">
                  Industries & Use Cases
                </Link>
              </li>
              <li>
                <Link href="/approach" className="hover:text-terracotta-600 transition-colors">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-terracotta-600 transition-colors">
                  Work / Illustrative Scenario
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-terracotta-600 transition-colors">
                  Insights & Notes
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Detail Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-light font-mono">
              Core Services
            </h4>
            <ul className="space-y-2 text-xs text-ink-muted leading-snug">
              <li>
                <Link href="/services/reputation-reviews" className="hover:text-terracotta-600 transition-colors">
                  Reputation Audits & Reviews
                </Link>
              </li>
              <li>
                <Link href="/services/stakeholder-communications" className="hover:text-terracotta-600 transition-colors">
                  Stakeholder Communications
                </Link>
              </li>
              <li>
                <Link href="/services/media-relations" className="hover:text-terracotta-600 transition-colors">
                  Media Relations & Positioning
                </Link>
              </li>
              <li>
                <Link href="/services/issue-response" className="hover:text-terracotta-600 transition-colors">
                  Issue Management & Planning
                </Link>
              </li>
              <li>
                <Link href="/services/employer-communications" className="hover:text-terracotta-600 transition-colors">
                  Employer-Reputation Comms
                </Link>
              </li>
              <li>
                <Link href="/services/message-monitoring" className="hover:text-terracotta-600 transition-colors">
                  Monitoring & Consistency
                </Link>
              </li>
            </ul>
          </div>

          {/* Institutional & Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-light font-mono">
              Institutional
            </h4>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li>
                <Link href="/about" className="hover:text-terracotta-600 transition-colors">
                  About Trustline
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-terracotta-600 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-terracotta-600 transition-colors">
                  Discuss Communications Needs
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-terracotta-600 transition-colors">
                  Privacy & Legal Notice
                </Link>
              </li>
            </ul>

            <div className="pt-3 text-xs text-ink-soft border-t border-paper-border/60">
              <span className="font-medium text-ink-muted">Registered Address:</span>
              <p className="mt-1 leading-relaxed">
                8 The Green, STE A<br />
                Dover, DE 19901<br />
                United States
              </p>
              <p className="text-[11px] text-ink-soft italic mt-1.5">
                The company address is a registered address and is not described as a visitor office.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="border-t border-[#e2dcce] pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-ink-soft gap-4">
          <p>
            &copy; {new Date().getFullYear()} Trustline. A brand of Nxtfluencez LLC. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center space-x-1.5 text-ink-muted">
              <ShieldCheck className="w-3.5 h-3.5 text-terracotta-600" />
              <span>Grounded in supportable facts</span>
            </span>
            <span className="inline-flex items-center space-x-1.5 text-ink-muted">
              <FileCheck className="w-3.5 h-3.5 text-terracotta-600" />
              <span>Legitimate criticism remains visible</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

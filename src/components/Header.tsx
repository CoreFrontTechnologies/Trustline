"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, ArrowRight, ShieldCheck, FileText } from "lucide-react";
import { servicesData } from "@/data/servicesData";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#fbf8f3]/95 backdrop-blur-md border-b border-[#e7e0d3] shadow-xs"
          : "bg-[#fbf8f3] border-b border-[#ece6da]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Link href="/" className="group flex items-baseline space-x-2">
              <span className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-ink group-hover:text-terracotta-600 transition-colors">
                Trustline
              </span>
              <span className="hidden sm:inline-block text-[11px] uppercase tracking-wider text-ink-soft font-mono px-2 py-0.5 bg-paper-dark/60 rounded">
                Reputation & PR
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-7 text-[14.5px] font-medium text-ink-light">
            <Link
              href="/"
              className="hover:text-terracotta-600 transition-colors py-2"
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                className="flex items-center space-x-1 hover:text-terracotta-600 transition-colors py-2 focus:outline-none"
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                aria-expanded={servicesDropdownOpen}
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${servicesDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 w-80 bg-white border border-paper-border rounded-xl shadow-lg py-2 mt-1 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="px-4 py-2 border-b border-paper-border/60 bg-paper-muted/50">
                    <Link
                      href="/services"
                      onClick={() => setServicesDropdownOpen(false)}
                      className="text-xs font-semibold uppercase tracking-wider text-terracotta-600 hover:underline flex items-center justify-between"
                    >
                      <span>Services Overview</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <div className="py-1">
                    {servicesData.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        onClick={() => setServicesDropdownOpen(false)}
                        className="block px-4 py-2.5 text-xs text-ink-light hover:bg-paper-muted hover:text-terracotta-700 transition-colors"
                      >
                        <div className="font-medium text-ink">{service.title}</div>
                        <div className="text-[11px] text-ink-soft truncate mt-0.5">
                          {service.shortDescription}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/industries"
              className="hover:text-terracotta-600 transition-colors py-2"
            >
              Industries
            </Link>
            <Link
              href="/approach"
              className="hover:text-terracotta-600 transition-colors py-2"
            >
              Approach
            </Link>
            <Link
              href="/work"
              className="hover:text-terracotta-600 transition-colors py-2"
            >
              Work
            </Link>
            <Link
              href="/insights"
              className="hover:text-terracotta-600 transition-colors py-2"
            >
              Insights
            </Link>
            <Link
              href="/about"
              className="hover:text-terracotta-600 transition-colors py-2"
            >
              About
            </Link>
            <Link
              href="/faqs"
              className="hover:text-terracotta-600 transition-colors py-2"
            >
              FAQs
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-terracotta-500 hover:bg-terracotta-600 rounded-full transition-all shadow-xs hover:shadow-sm"
            >
              Discuss your communications needs
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-ink hover:bg-paper-dark transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-paper-border bg-paper px-4 pt-3 pb-6 space-y-3">
          <div className="space-y-1 text-base font-medium">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-paper-muted"
            >
              Home
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-paper-muted font-semibold text-terracotta-700"
            >
              Services Overview
            </Link>
            <div className="pl-4 space-y-1 border-l-2 border-paper-border ml-2 my-1">
              {servicesData.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-2 py-1.5 text-xs text-ink-muted hover:text-ink"
                >
                  {s.title}
                </Link>
              ))}
            </div>
            <Link
              href="/industries"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-paper-muted"
            >
              Industries
            </Link>
            <Link
              href="/approach"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-paper-muted"
            >
              Our Approach
            </Link>
            <Link
              href="/work"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-paper-muted"
            >
              Work / Scenario
            </Link>
            <Link
              href="/insights"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-paper-muted"
            >
              Insights
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-paper-muted"
            >
              About
            </Link>
            <Link
              href="/faqs"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-paper-muted"
            >
              FAQs
            </Link>
          </div>

          <div className="pt-4 border-t border-paper-border">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-4 py-3 text-sm font-medium text-white bg-terracotta-500 hover:bg-terracotta-600 rounded-full transition-colors"
            >
              Discuss your communications needs
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

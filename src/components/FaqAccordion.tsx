"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faqsData";

export type { FaqItem };

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggle = (idx: number) => {
    if (openIndices.includes(idx)) {
      setOpenIndices(openIndices.filter((i) => i !== idx));
    } else {
      setOpenIndices([...openIndices, idx]);
    }
  };

  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndices.includes(idx);
        return (
          <div
            key={idx}
            className={`border rounded-2xl transition-all duration-200 ${
              isOpen
                ? "bg-white border-[#dcd6cc] shadow-sm"
                : "bg-white/60 border-paper-border hover:border-[#dcd6cc] hover:bg-white"
            }`}
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-500 rounded-2xl"
              aria-expanded={isOpen}
            >
              <span className="font-serif text-lg sm:text-xl font-medium text-ink">
                {item.question}
              </span>
              <span
                className={`p-1.5 rounded-full bg-paper-muted text-ink-muted transition-transform duration-200 shrink-0 ${
                  isOpen ? "rotate-180 bg-paper-dark text-ink" : ""
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-6 pt-1 text-sm text-ink-muted leading-relaxed border-t border-paper-border/60">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

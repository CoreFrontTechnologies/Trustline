"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export const defaultFaqs: FaqItem[] = [
  {
    question: "What does Trustline do?",
    answer: "Reputation audits and review responses, stakeholder communications, media relations, issue-response planning, employer-reputation communications, and monitoring for consistency. The site does not publish client logos or testimonials."
  },
  {
    question: "Do you promise coverage or a rating?",
    answer: "No. Trustline can prepare a narrative, a list, and a spokesperson. It cannot promise that a story will run, that a reporter will agree, or that a rating will change."
  },
  {
    question: "Can you remove criticism or a published story?",
    answer: "No. Legitimate criticism stays. Crisis and issue work prepares what the company will say and who will say it. It does not remove stories, and it does not imply that coverage will be withdrawn."
  },
  {
    question: "Is there an unpaid audit or a fixed reply window?",
    answer: "No. Trustline does not offer an unpaid audit, and it does not commit to answering inside a set number of hours. A first conversation is a conversation. A written plan happens only when both sides agree to that work."
  },
  {
    question: "Who is the legal operator?",
    answer: "Trustline is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States. The company address is on this site and is not described as a visitor office."
  },
  {
    question: "How do I start?",
    answer: "Use the contact page to describe the announcement, the issue, or the audience, and what a spokesperson can already say. The form does not send email until an inbox is connected, and the page says so."
  }
];

export default function FaqAccordion({ items = defaultFaqs }: { items?: FaqItem[] }) {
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
                ? "bg-white border-[#dcd6cc] shadow-xs"
                : "bg-white/60 border-paper-border hover:border-[#dcd6cc] hover:bg-white"
            }`}
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none"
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

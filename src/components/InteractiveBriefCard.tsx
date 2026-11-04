"use client";

import { useState } from "react";
import { CheckCircle2, ShieldCheck, FileText, ArrowRight } from "lucide-react";

type SampleTab = "issue" | "media" | "review";

export default function InteractiveBriefCard() {
  const [activeTab, setActiveTab] = useState<SampleTab>("issue");
  const [activeState, setActiveState] = useState<"verified" | "limits" | "protocol">("verified");
  const [copiedNotification, setCopiedNotification] = useState(false);

  return (
    <div className="w-full max-w-xl mx-auto rounded-3xl bg-obsidian text-stone-100 p-6 sm:p-7 shadow-2xl border border-obsidian-border font-sans relative overflow-hidden">
      {/* Subtle top indicator */}
      <div className="flex items-center justify-between border-b border-stone-800/80 pb-4 mb-5">
        <div>
          <div className="text-[11px] font-mono tracking-widest uppercase text-terracotta-400 font-semibold">
            SAMPLE FRAMEWORK
          </div>
          <div className="text-xs text-stone-400 mt-0.5">
            Interactive message protocol. Grounded in supportable facts.
          </div>
        </div>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-stone-800 text-stone-300 border border-stone-700">
          Simulation
        </span>
      </div>

      {/* Pill Selectors */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setActiveTab("issue")}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
            activeTab === "issue"
              ? "bg-stone-200 text-obsidian shadow-xs"
              : "bg-stone-800/70 text-stone-400 hover:text-stone-200 hover:bg-stone-800"
          }`}
        >
          Issue brief
        </button>
        <button
          onClick={() => setActiveTab("media")}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
            activeTab === "media"
              ? "bg-stone-200 text-obsidian shadow-xs"
              : "bg-stone-800/70 text-stone-400 hover:text-stone-200 hover:bg-stone-800"
          }`}
        >
          Beat pitch
        </button>
        <button
          onClick={() => setActiveTab("review")}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
            activeTab === "review"
              ? "bg-stone-200 text-obsidian shadow-xs"
              : "bg-stone-800/70 text-stone-400 hover:text-stone-200 hover:bg-stone-800"
          }`}
        >
          Review protocol
        </button>
      </div>

      {/* Protocol Stage Badges */}
      <div className="flex items-center space-x-2 text-[10px] font-mono tracking-wider uppercase mb-5">
        <span
          onClick={() => setActiveState("verified")}
          className={`cursor-pointer px-2.5 py-1 rounded transition-colors ${
            activeState === "verified"
              ? "bg-terracotta-500/20 text-terracotta-300 border border-terracotta-500/40"
              : "bg-stone-900 text-stone-500 hover:text-stone-400"
          }`}
        >
          1. Verified Core
        </span>
        <span
          onClick={() => setActiveState("limits")}
          className={`cursor-pointer px-2.5 py-1 rounded transition-colors ${
            activeState === "limits"
              ? "bg-terracotta-500/20 text-terracotta-300 border border-terracotta-500/40"
              : "bg-stone-900 text-stone-500 hover:text-stone-400"
          }`}
        >
          2. Explicit Limits
        </span>
        <span
          onClick={() => setActiveState("protocol")}
          className={`cursor-pointer px-2.5 py-1 rounded transition-colors ${
            activeState === "protocol"
              ? "bg-terracotta-500/20 text-terracotta-300 border border-terracotta-500/40"
              : "bg-stone-900 text-stone-500 hover:text-stone-400"
          }`}
        >
          3. Owner Sign-Off
        </span>
      </div>

      {/* Inner Document Card */}
      <div className="bg-[#12100e] border border-stone-800 rounded-2xl p-4 sm:p-5 text-sm space-y-3 font-mono">
        {activeTab === "issue" && (
          <div>
            <div className="flex items-center justify-between text-xs text-stone-400 border-b border-stone-800/60 pb-2.5 mb-3">
              <span className="text-stone-300 font-semibold">Incident: Enterprise Sync Latency</span>
              <span className="text-emerald-400 text-[11px] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 inline" /> Verified
              </span>
            </div>
            <div className="space-y-2 text-xs text-stone-300 font-sans leading-relaxed">
              <p className="text-stone-400 text-[11px] font-mono uppercase tracking-wider">
                Approved Spokesperson Statement:
              </p>
              <div className="p-3 bg-stone-900/90 rounded-xl border border-stone-800 text-stone-200">
                &ldquo;Between 14:10 and 16:45 UTC, our European ledger node experienced a cache timeout affecting sync for 114 enterprise accounts. Data was delayed, not corrupted. The underlying transaction logs have reconciled.&rdquo;
              </div>
              <div className="pt-1 text-[11px] space-y-1 text-stone-400">
                <p className="flex items-start gap-1.5">
                  <span className="text-terracotta-400 font-bold">Limit:</span>
                  <span>Will not claim the outage was third-party or zero-impact.</span>
                </p>
                <p className="flex items-start gap-1.5">
                  <span className="text-stone-300 font-bold">Assigned Owner:</span>
                  <span>VP of Infrastructure & Communications Lead.</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "media" && (
          <div>
            <div className="flex items-center justify-between text-xs text-stone-400 border-b border-stone-800/60 pb-2.5 mb-3">
              <span className="text-stone-300 font-semibold">Beat: B2B Compliance & Infrastructure</span>
              <span className="text-amber-400 text-[11px] flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 inline" /> Activity Tracker
              </span>
            </div>
            <div className="space-y-2 text-xs text-stone-300 font-sans leading-relaxed">
              <p className="text-stone-400 text-[11px] font-mono uppercase tracking-wider">
                Targeted Pitch Note Outline:
              </p>
              <div className="p-3 bg-stone-900/90 rounded-xl border border-stone-800 text-stone-200">
                &ldquo;Subject: Context on autonomous audit logs (B2B framework update)<br />
                Hi [Reporter Name], sharing verified technical architecture regarding client data sovereignty under new EU directives. No buzzwords; documentation and verified benchmarks attached.&rdquo;
              </div>
              <div className="pt-1 text-[11px] space-y-1 text-stone-400">
                <p className="flex items-start gap-1.5">
                  <span className="text-terracotta-400 font-bold">Standard:</span>
                  <span>Outreach logged as activity. Reply is not a story; request is not coverage.</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "review" && (
          <div>
            <div className="flex items-center justify-between text-xs text-stone-400 border-b border-stone-800/60 pb-2.5 mb-3">
              <span className="text-stone-300 font-semibold">Channel: Public Industry Review Platform</span>
              <span className="text-sky-400 text-[11px] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 inline" /> Protocol
              </span>
            </div>
            <div className="space-y-2 text-xs text-stone-300 font-sans leading-relaxed">
              <p className="text-stone-400 text-[11px] font-mono uppercase tracking-wider">
                Public Review Response Draft:
              </p>
              <div className="p-3 bg-stone-900/90 rounded-xl border border-stone-800 text-stone-200">
                &ldquo;Thank you for noting the complexity in our onboarding workflow. Your point regarding documentation gaps in custom SSO is accurate; we updated our deployment guide on May 12th to address this step specifically.&rdquo;
              </div>
              <div className="pt-1 text-[11px] space-y-1 text-stone-400">
                <p className="flex items-start gap-1.5">
                  <span className="text-terracotta-400 font-bold">Rule:</span>
                  <span>Legitimate criticism remains visible. No request to delete the review.</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="text-[11px] text-stone-400 font-mono">
          Refusal rule: <span className="text-stone-300">Never offer to erase records</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => {
              setCopiedNotification(true);
              setTimeout(() => setCopiedNotification(false), 2000);
            }}
            className="px-4 py-2 rounded-full text-xs font-semibold bg-terracotta-500 hover:bg-terracotta-600 text-white transition-colors flex items-center gap-1.5"
          >
            <span>{copiedNotification ? "Protocol Active" : "Approve Account"}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

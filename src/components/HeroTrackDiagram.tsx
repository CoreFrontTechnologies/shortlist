"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, FileText, ShieldAlert } from "lucide-react";

type TrackMode = "both" | "hiring" | "learning";

const HIRING_NODES = [
  { step: "01", label: "Role brief", note: "Approved role & must-have work criteria" },
  { step: "02", label: "Written screen", note: "Criteria defined before profile review" },
  { step: "03", label: "Profile review", note: "Keep-or-cut reasons documented" },
  { step: "04", label: "Interview", note: "Structured kit & panel scorecard" },
  { step: "05", label: "Recorded decision", note: "Advance, hold, or stop — not a guaranteed hire" },
];

const LEARNING_NODES = [
  { step: "01", label: "Named workflow", note: "One observable workflow & human boundary" },
  { step: "02", label: "Workshop plan", note: "Exercise & answer key before delivery" },
  { step: "03", label: "Practice", note: "Hands-on rehearsal inside approved tools" },
  { step: "04", label: "Assessment", note: "Marked check — not an accredited certificate" },
  { step: "05", label: "Manager feedback", note: "Observed follow-up recorded on a form" },
];

export function HeroTrackDiagram() {
  const [mode, setMode] = useState<TrackMode>("both");

  return (
    <div className="rounded-2xl border border-espresso-border bg-espresso p-5 text-parchment shadow-xl sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-espresso-border pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-amber-accent">
            Two separate tracks
          </p>
          <p className="mt-0.5 text-xs text-stone-400">
            Different decisions. Kept apart in every record.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Track view"
          className="inline-flex rounded-full border border-espresso-border bg-espresso-card p-1"
        >
          {(
            [
              { id: "both", label: "Both tracks" },
              { id: "hiring", label: "Hiring" },
              { id: "learning", label: "Learning" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              onClick={() => setMode(tab.id)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                mode === tab.id
                  ? "bg-parchment text-espresso"
                  : "text-stone-300 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 space-y-5">
        {(mode === "both" || mode === "hiring") && (
          <div className="rounded-xl border border-espresso-border bg-espresso-card p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-accent/20 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#F29B72]">
                <FileText className="h-3 w-3" />
                HIRING TRACK
              </span>
              <span className="font-mono text-[11px] text-stone-400">
                Stops at recorded decision
              </span>
            </div>

            <div className="mt-3.5 grid gap-2 sm:grid-cols-5">
              {HIRING_NODES.map((node, index) => (
                <div key={node.step} className="relative flex flex-col">
                  <div className="rounded-lg border border-espresso-border bg-espresso p-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-[#F29B72]">
                        {node.step}
                      </span>
                      {index < HIRING_NODES.length - 1 && (
                        <ArrowRight className="hidden h-3 w-3 text-stone-500 sm:block" />
                      )}
                    </div>
                    <p className="mt-1 text-xs font-semibold text-parchment">
                      {node.label}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-stone-400">
                      {node.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(mode === "both" || mode === "learning") && (
          <div className="rounded-xl border border-espresso-border bg-espresso-card p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-accent/30 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#9AC4B0]">
                <CheckCircle2 className="h-3 w-3" />
                LEARNING TRACK
              </span>
              <span className="font-mono text-[11px] text-stone-400">
                Three records — no certificate
              </span>
            </div>

            <div className="mt-3.5 grid gap-2 sm:grid-cols-5">
              {LEARNING_NODES.map((node, index) => (
                <div key={node.step} className="relative flex flex-col">
                  <div className="rounded-lg border border-espresso-border bg-espresso p-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-[#9AC4B0]">
                        {node.step}
                      </span>
                      {index < LEARNING_NODES.length - 1 && (
                        <ArrowRight className="hidden h-3 w-3 text-stone-500 sm:block" />
                      )}
                    </div>
                    <p className="mt-1 text-xs font-semibold text-parchment">
                      {node.label}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-stone-400">
                      {node.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-espresso-border bg-espresso-card/70 px-3.5 py-2.5 text-xs text-stone-300">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F29B72]" />
        <p className="leading-relaxed">
          Hiring records and training records are never combined into a single
          funnel. Neither track guarantees a hire or an accredited certification.
        </p>
      </div>
    </div>
  );
}

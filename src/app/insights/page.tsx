import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Layers } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Editorial notes on hiring funnel denominators, recruitment process design, and learning evaluation records.",
};

export default function InsightsOverviewPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Notes on evidence, denominators, and records."
        description="Shortlist publishes notes on how recruitment metrics and workshop evaluations should be recorded so a later reader can audit them."
      />

      <section className="bg-parchment-light py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <article className="flex flex-col justify-between rounded-3xl border border-stone-border bg-parchment p-8">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-amber-accent">
                  <Layers className="h-4 w-4" />
                  HIRING METRICS
                </div>
                <h2 className="mt-4 font-editorial text-3xl font-medium text-ink">
                  Keep each hiring percentage with its denominator
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  A funnel has more than one rate. Mixing them makes a screen
                  look like an interview result.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  href="/insights/keep-each-hiring-percentage-with-its-denominator/"
                  className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-parchment transition-colors hover:bg-amber-accent"
                >
                  Read article
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-3xl border border-stone-border bg-parchment p-8">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-sage-accent">
                  <BookOpen className="h-4 w-4" />
                  LEARNING EVALUATION
                </div>
                <h2 className="mt-4 font-editorial text-3xl font-medium text-ink">
                  Judge a workshop by records, not by praise
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  Attendance, assessment, and manager feedback can be filed. A
                  kind sentence about the session cannot.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  href="/insights/judge-a-workshop-by-records-not-by-praise/"
                  className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-parchment transition-colors hover:bg-sage-accent"
                >
                  Read article
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

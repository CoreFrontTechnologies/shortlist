import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Keep Each Hiring Percentage With Its Denominator",
  description:
    "A funnel has more than one rate. Why reviewed profiles, screened profiles, and interviewed profiles are different sets and must keep their denominators.",
};

export default function InsightDenominatorsPage() {
  return (
    <>
      <article className="bg-parchment-light py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/insights/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All insights
          </Link>

          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-amber-accent">
            Hiring metrics
          </p>
          <h1 className="mt-3 font-editorial text-4xl leading-[1.1] font-medium text-ink sm:text-5xl">
            Keep each hiring percentage with its denominator
          </h1>
          <p className="mt-5 font-editorial text-xl leading-relaxed text-ink-muted italic">
            A funnel has more than one rate. Mixing them makes a screen look
            like an interview result.
          </p>

          <div className="mt-10 space-y-6 text-base leading-relaxed text-ink-muted">
            <h2 className="font-editorial text-2xl font-medium text-ink">
              A percentage is a pair of counts
            </h2>
            <p>
              Reviewed profiles, screened profiles, and interviewed profiles are
              different sets. A percentage by itself hides which set sits in the
              denominator. If the denominator changes, the percentage is a
              different fact.
            </p>
            <p>
              Every funnel percentage should be shown with its numerator and
              denominator together. Writing &ldquo;16 ÷ 80 = 20%&rdquo; tells a
              later reader what was counted. Writing &ldquo;20%&rdquo; alone
              invites them to guess.
            </p>

            <div className="rounded-2xl border border-stone-border bg-parchment p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-amber-accent">
                Illustrative sample plan figures (fictional example)
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                The figures below come from the fictional sample plan on our{" "}
                <Link href="/work/" className="underline text-ink">
                  Work page
                </Link>
                . They are not actual Shortlist sourcing results.
              </p>
              <ul className="mt-4 space-y-2 font-mono text-sm text-ink">
                <li>80 profiles reviewed</li>
                <li>16 profiles screened (16 ÷ 80 = 20% screened)</li>
                <li>
                  6 profiles interviewed (6 ÷ 16 = 37.5% of screened profiles;
                  6 ÷ 80 = 7.5% of all reviewed profiles)
                </li>
              </ul>
            </div>

            <h2 className="font-editorial text-2xl font-medium text-ink">
              Stop the report at the last recorded stage
            </h2>
            <p>
              If a sample or search ends at interviews, the report should stop
              at interviews. An empty offer or hire field must remain empty
              when no offer or hire is recorded. A reviewed profile is not a
              guaranteed candidate, and an interview is not a hire.
            </p>

            <blockquote className="rounded-2xl border-l-4 border-amber-accent bg-parchment px-6 py-4 font-editorial text-xl text-ink">
              If the denominator changes, the percentage is a different fact.
              Keep both counts visible so the reader can check the math.
            </blockquote>
          </div>

          <div className="mt-12 border-t border-stone-border pt-8">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
              Related article
            </p>
            <Link
              href="/insights/judge-a-workshop-by-records-not-by-praise/"
              className="mt-2 inline-flex items-center gap-2 font-editorial text-2xl font-medium text-ink hover:text-sage-accent"
            >
              Judge a workshop by records, not by praise
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </article>

      <CtaBand />
    </>
  );
}

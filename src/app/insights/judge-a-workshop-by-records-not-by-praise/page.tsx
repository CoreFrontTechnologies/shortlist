import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Judge a Workshop by Records, Not by Praise",
  description:
    "Attendance, assessment, and manager feedback can be filed. Why participant praise is not a skill assessment and AI adoption must be tied to a named workflow.",
};

export default function InsightWorkshopRecordsPage() {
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

          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-sage-accent">
            Learning evaluation
          </p>
          <h1 className="mt-3 font-editorial text-4xl leading-[1.1] font-medium text-ink sm:text-5xl">
            Judge a workshop by records, not by praise
          </h1>
          <p className="mt-5 font-editorial text-xl leading-relaxed text-ink-muted italic">
            Attendance, assessment, and manager feedback can be filed. A kind
            sentence about the session cannot.
          </p>

          <div className="mt-10 space-y-6 text-base leading-relaxed text-ink-muted">
            <h2 className="font-editorial text-2xl font-medium text-ink">
              Why participant praise is not an assessment
            </h2>
            <p>
              A post-session quote tells you whether people enjoyed the room. It
              does not tell you who attended, whether anyone could complete the
              task, or what a supervisor observed afterward.
            </p>
            <p>
              For that reason, the evaluation plan should exist before the
              workshop runs. Shortlist structures workshop evaluation around
              three separate records:
            </p>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-stone-border bg-parchment p-5">
                <p className="font-mono text-xs text-sage-accent">01 / RECORD</p>
                <h3 className="mt-2 font-editorial text-xl font-medium text-ink">
                  Attendance
                </h3>
                <p className="mt-2 text-sm text-ink-muted">
                  Who was present. Attendance is a record of presence, not
                  competence.
                </p>
              </div>
              <div className="rounded-2xl border border-stone-border bg-parchment p-5">
                <p className="font-mono text-xs text-sage-accent">02 / RECORD</p>
                <h3 className="mt-2 font-editorial text-xl font-medium text-ink">
                  Assessment
                </h3>
                <p className="mt-2 text-sm text-ink-muted">
                  How the named workflow was checked. An assessment is not an
                  accredited certification.
                </p>
              </div>
              <div className="rounded-2xl border border-stone-border bg-parchment p-5">
                <p className="font-mono text-xs text-sage-accent">03 / RECORD</p>
                <h3 className="mt-2 font-editorial text-xl font-medium text-ink">
                  Manager feedback
                </h3>
                <p className="mt-2 text-sm text-ink-muted">
                  What a supervisor observed afterward, recorded on a defined
                  form. Not a guaranteed business result.
                </p>
              </div>
            </div>

            <h2 className="font-editorial text-2xl font-medium text-ink">
              Tie AI adoption to a named workflow
            </h2>
            <p>
              General tool tours fade quickly because nobody can test them
              against a specific job task. When AI adoption is included in a
              workshop, it must be scoped to a workflow the client names, with
              an explicit boundary for what remains a human decision.
            </p>

            <blockquote className="rounded-2xl border-l-4 border-sage-accent bg-parchment px-6 py-4 font-editorial text-xl text-ink">
              Nothing in a Shortlist workshop implies an accredited
              certification. The three records show what happened—and stop
              where the evidence stops.
            </blockquote>
          </div>

          <div className="mt-12 border-t border-stone-border pt-8">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
              Related article
            </p>
            <Link
              href="/insights/keep-each-hiring-percentage-with-its-denominator/"
              className="mt-2 inline-flex items-center gap-2 font-editorial text-2xl font-medium text-ink hover:text-amber-accent"
            >
              Keep each hiring percentage with its denominator
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </article>

      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, FileText, ShieldAlert } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Illustrative Scenario",
  description:
    "A fictional example showing how Shortlist separates a sample hiring funnel (80 reviewed, 16 screened, 6 interviews) from a sales workshop evaluation plan.",
};

const FUNNEL_ROWS = [
  { stage: "Profiles reviewed", count: "80", meaning: "Sample funnel only" },
  { stage: "Profiles screened", count: "16", meaning: "Sample funnel only" },
  { stage: "Interviews", count: "6", meaning: "The sample stops here" },
  { stage: "Offers", count: "Not recorded", meaning: "Not part of the example" },
  { stage: "Hires", count: "Not recorded", meaning: "Not part of the example" },
];

export default function WorkPage() {
  return (
    <>
      {/* Top Fictional Banner + Hero */}
      <section className="border-b border-stone-border bg-arch-grid py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-accent/40 bg-amber-soft px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-accent">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            ILLUSTRATIVE SCENARIO — NOT A REAL CLIENT ENGAGEMENT OR REPORTED RESULT.
          </div>

          <h1 className="mt-6 font-editorial text-4xl leading-[1.08] font-medium text-ink sm:text-5xl">
            A sample hiring funnel and sales workshop for an example technology
            company.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Example technology company, not a client. The example is a fictional
            technology company with two separate needs: hire one specialist role
            and train a sales team on a named workflow. It is a layout for the
            method. It is not a search Shortlist has run, and it is not a
            completed class.
          </p>
        </div>
      </section>

      {/* Challenge & Starting Assumptions */}
      <section className="border-b border-stone-border bg-parchment-light py-14 sm:py-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-stone-border bg-parchment p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
                Challenge
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink">
                The fictional team was reading profiles without a screen and was
                about to book a general tool tour for sales. They could not say
                why someone would reach interview, and they could not say what
                the workshop would check.
              </p>

              <p className="mt-6 font-mono text-xs uppercase tracking-widest text-amber-accent">
                Strategy
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Write the screen for the specialist role, then show a sample
                funnel that ends at interview. Separately, design a sales
                workshop for one named workflow, including how AI would be used
                only inside that workflow, and define evaluation as attendance,
                assessment, and manager feedback.
              </p>
            </div>

            <div className="rounded-2xl border border-stone-border bg-parchment p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
                Starting assumptions
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                {[
                  "One specialist role is in the hiring track.",
                  "The sales workshop is a different track.",
                  "The workshop does not feed the hiring funnel.",
                  "The funnel figures are a sample plan.",
                  "The sample stops at interview.",
                  "No offer and no hire are included.",
                  "Training quality is defined as attendance, assessment, and manager feedback.",
                  "No assessment scores are filled in because none exist.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Scope and deliverables */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-stone-border bg-parchment p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-amber-accent">
                Scope &amp; deliverables — Hiring track
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-ink">
                <li>• Role brief and screen for one specialist role</li>
                <li>• Sample funnel</li>
                <li>• Interview kit</li>
                <li>• Decision rule</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-stone-border bg-parchment p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-sage-accent">
                Scope &amp; deliverables — Training track
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-ink">
                <li>• Workshop plan for the sales team&apos;s named workflow</li>
                <li>
                  • Evaluation plan covering attendance, assessment, and manager
                  feedback
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TRACK 1: Illustrative Hiring Funnel */}
      <section className="border-b border-stone-border bg-arch-grid py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-soft px-3 py-1 font-mono text-xs font-medium text-amber-accent">
              <FileText className="h-3.5 w-3.5" />
              TRACK 1 — HIRING FUNNEL (SAMPLE PLAN ONLY)
            </span>
          </div>
          <h2 className="mt-3 font-editorial text-3xl font-medium text-ink sm:text-4xl">
            Illustrative hiring funnel
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            The sample stops at interview. No offer and no hire are recorded.
          </p>

          {/* Visual funnel bars */}
          <div className="mt-8 rounded-2xl border border-espresso-border bg-espresso p-6 text-parchment sm:p-8">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono">
                  <span>01. Profiles reviewed</span>
                  <span>80</span>
                </div>
                <div className="mt-1.5 h-3 w-full rounded-full bg-espresso-card">
                  <div className="h-3 w-full rounded-full bg-stone-400" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono">
                  <span>02. Profiles screened (16 ÷ 80)</span>
                  <span className="text-[#F29B72]">16 (20%)</span>
                </div>
                <div className="mt-1.5 h-3 w-full rounded-full bg-espresso-card">
                  <div className="h-3 w-[20%] rounded-full bg-amber-accent" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono">
                  <span>03. Interviews (6 ÷ 16 screened; 6 ÷ 80 reviewed)</span>
                  <span className="text-parchment">6 (37.5% of screened / 7.5% of reviewed)</span>
                </div>
                <div className="mt-1.5 h-3 w-full rounded-full bg-espresso-card">
                  <div className="h-3 w-[7.5%] min-w-[20px] rounded-full bg-parchment" />
                </div>
              </div>
              <div className="border-t border-espresso-border pt-3 text-xs text-stone-400">
                04. Offers: Not recorded &nbsp;|&nbsp; 05. Hires: Not recorded
              </div>
            </div>
          </div>

          {/* Exact Data Table */}
          <div className="mt-8 overflow-x-auto rounded-2xl border border-stone-border bg-parchment-light">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-stone-border bg-parchment text-xs font-mono uppercase tracking-wider text-ink-subtle">
                <tr>
                  <th className="px-5 py-3.5">Stage</th>
                  <th className="px-5 py-3.5 text-right">Count</th>
                  <th className="px-5 py-3.5">Meaning</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-border">
                {FUNNEL_ROWS.map((row) => (
                  <tr key={row.stage}>
                    <td className="px-5 py-3.5 font-medium text-ink">
                      {row.stage}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono font-semibold text-ink">
                      {row.count}
                    </td>
                    <td className="px-5 py-3.5 text-ink-muted">{row.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Calculations */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-stone-border bg-parchment-light p-5">
              <p className="font-mono text-xs text-amber-accent">
                Share screened
              </p>
              <p className="mt-2 font-mono text-2xl font-semibold text-ink">
                16 ÷ 80 = 20%
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                20% of reviewed profiles were screened.
              </p>
            </div>

            <div className="rounded-2xl border border-stone-border bg-parchment-light p-5">
              <p className="font-mono text-xs text-amber-accent">
                Screened → interview
              </p>
              <p className="mt-2 font-mono text-2xl font-semibold text-ink">
                6 ÷ 16 = 37.5%
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                37.5% of screened profiles reached interview.
              </p>
            </div>

            <div className="rounded-2xl border border-stone-border bg-parchment-light p-5">
              <p className="font-mono text-xs text-amber-accent">
                Reviewed → interview
              </p>
              <p className="mt-2 font-mono text-2xl font-semibold text-ink">
                6 ÷ 80 = 7.5%
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                7.5% of all reviewed profiles reached interview.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-stone-strong bg-parchment-light p-5 text-sm leading-relaxed text-ink-muted">
            <strong className="text-ink">Why denominators matter:</strong>{" "}
            These three percentages use different denominators. 20% screened is
            not the same as 37.5% interviewed. 7.5% of all reviewed profiles
            reaching interview is a third ratio; it must not be presented as
            either the screening rate or the interview rate among screened
            profiles. The example stops at interview.
          </div>
        </div>
      </section>

      {/* TRACK 2: Training Track (Visually Separate) */}
      <section className="border-b border-stone-border bg-parchment-light py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-soft px-3 py-1 font-mono text-xs font-medium text-sage-accent">
              <CheckCircle2 className="h-3.5 w-3.5" />
              TRACK 2 — SALES WORKSHOP (SEPARATE FROM HIRING)
            </span>
          </div>
          <h2 className="mt-3 font-editorial text-3xl font-medium text-ink sm:text-4xl">
            Training track: named workflow &amp; blank evaluation records
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            No participant counts, assessment scores, completion rates, or
            manager feedback are filled in because none exist.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-stone-border bg-parchment p-6 space-y-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-sage-accent">
                  Named sales workflow (sample)
                </p>
                <p className="mt-1 text-sm font-medium text-ink">
                  Structuring an account discovery summary and drafting a
                  follow-up note using approved company notes.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-sage-accent">
                  Workshop plan &amp; AI scope
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  One practice exercise built around the named workflow. AI
                  adoption is scoped strictly to drafting from verified call
                  notes inside approved tools.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-sage-accent">
                  Human-decision boundary
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  The sales representative verifies every claim, selects the
                  next step, and approves the final message before sending.
                </p>
              </div>
            </div>

            {/* Blank Evaluation Forms */}
            <div className="rounded-2xl border border-stone-border bg-parchment p-6 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-sage-accent">
                Blank evaluation records (not filled in)
              </p>

              {[
                {
                  title: "Attendance record",
                  status: "Blank form — no participants recorded",
                },
                {
                  title: "Assessment record",
                  status: "Blank form — no scores recorded",
                },
                {
                  title: "Manager feedback record",
                  status: "Blank form — no observations recorded",
                },
              ].map((rec) => (
                <div
                  key={rec.title}
                  className="flex items-center justify-between rounded-xl border border-dashed border-stone-strong bg-parchment-light px-4 py-3"
                >
                  <span className="text-sm font-semibold text-ink">
                    {rec.title}
                  </span>
                  <span className="font-mono text-[11px] text-ink-subtle">
                    {rec.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline & What would be measured */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-stone-border bg-parchment p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-amber-accent">
                Timeline
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                The example is not a single sequence with a hire at the end. The
                hiring track is the sample funnel through interview. The
                training track is the workshop design and blank evaluation
                forms. Neither track shows a start date, offer, or certificate.
              </p>
            </div>

            <div className="rounded-2xl border border-stone-border bg-parchment p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-amber-accent">
                What would be measured
              </p>
              <div className="mt-2 space-y-2 text-sm text-ink-muted">
                <p>
                  <strong className="text-ink">Hiring:</strong> Share of
                  reviewed profiles that were screened; share of screened
                  profiles that reached interview; whether the interview packet
                  contains evidence.
                </p>
                <p>
                  <strong className="text-ink">Training:</strong> Whether
                  training evaluation is specified as attendance, assessment,
                  and manager feedback.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Limitations, Lessons, Evidence required */}
      <section className="bg-arch-grid py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-2xl border border-amber-accent/40 bg-amber-soft/50 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-amber-accent">
              <ShieldAlert className="h-5 w-5" />
              <h2 className="font-editorial text-2xl font-medium text-ink">
                Limitations
              </h2>
            </div>
            <ul className="mt-4 grid gap-2 text-sm text-ink-muted sm:grid-cols-2">
              <li>• The technology company is fictional.</li>
              <li>• The funnel is a sample plan.</li>
              <li>• It is not evidence that Shortlist sourced these profiles.</li>
              <li>• No hire occurred in the example.</li>
              <li>
                • Shortlist does not guarantee candidates, hires, or accredited
                certifications.
              </li>
              <li>• Blank evaluation forms are not manager feedback.</li>
              <li>• Feedback is listed as a method, not a result.</li>
              <li>• The workshop does not grant an accredited certification.</li>
            </ul>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-stone-border bg-parchment-light p-6">
              <h2 className="font-editorial text-2xl font-medium text-ink">
                Lessons
              </h2>
              <ol className="mt-4 space-y-2.5 text-sm text-ink-muted">
                <li>
                  1. Write the screen before counting profiles, or the 80 and 16
                  are just piles.
                </li>
                <li>
                  2. Say the denominator every time a percentage appears.
                </li>
                <li>3. Keep the sales workshop out of the hiring story.</li>
                <li>4. Attendance is not a candidate.</li>
                <li>5. An interview is not a hire.</li>
              </ol>
            </div>

            <div className="rounded-2xl border border-stone-border bg-parchment-light p-6">
              <h2 className="font-editorial text-2xl font-medium text-ink">
                Evidence required for a real case study
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                <li>• A real role brief and permission to describe it.</li>
                <li>• Source records for any profiles actually reviewed.</li>
                <li>
                  • Interview packets, if a real loop happened, with personal
                  data removed.
                </li>
                <li>• Attendance sheets.</li>
                <li>• Marked assessments.</li>
                <li>• Completed manager forms, if a workshop were real.</li>
              </ul>
              <p className="mt-4 text-xs font-medium text-ink">
                None of these records exist for the fictional example.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-border bg-parchment-light p-5">
            <p className="text-sm text-ink-muted">
              Want to read more on how denominators and workshop records work?
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/insights/keep-each-hiring-percentage-with-its-denominator/"
                className="text-sm font-semibold text-amber-accent hover:text-amber-hover"
              >
                Read denominator note →
              </Link>
              <Link
                href="/insights/judge-a-workshop-by-records-not-by-praise/"
                className="text-sm font-semibold text-sage-accent hover:underline"
              >
                Read workshop records note →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

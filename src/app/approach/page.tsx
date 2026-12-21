import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { HeroTrackDiagram } from "@/components/HeroTrackDiagram";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "Write the test before you do the work. Define the role or the skill before sourcing or teaching, and keep hiring records and learning records separate.",
};

const STAGES = [
  {
    num: "01",
    title: "Name the role or the skill",
    body: "Hiring work starts with a role brief. Training work starts with a workflow or an objective a manager can see.",
  },
  {
    num: "02",
    title: "Write the test first",
    body: "The screen, scorecard, or assessment exists before profiles are reviewed or a workshop is run.",
  },
  {
    num: "03",
    title: "Keep the records apart",
    body: "A funnel count and a training record answer different questions. They are not combined into a hire.",
  },
  {
    num: "04",
    title: "Stop at the evidence",
    body: "If the sample ends at interviews, the write-up ends at interviews. Shortlist does not guarantee candidates, hires, or accredited certifications.",
  },
];

const PRINCIPLES = [
  {
    title: "A profile is not a promise",
    body: "Review notes explain a screen. They do not guarantee a candidate or a hire.",
  },
  {
    title: "The interview records evidence",
    body: "A scorecard is a file of what was said and shown. It is not an offer.",
  },
  {
    title: "Training has three records",
    body: "Attendance, assessment, and manager feedback. Not an accredited certification, and not a quote.",
  },
];

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our approach"
        title="Write the test before you do the work."
        description="We define the role or the skill before sourcing or teaching. Hiring records and learning records stay separate. Neither record is a guarantee of a candidate, a hire, or an accredited certification."
      />

      {/* Four-stage framework */}
      <section className="border-b border-stone-border bg-parchment-light py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
            Four-stage framework
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl">
            How every engagement is structured
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((stage) => (
              <div
                key={stage.num}
                className="rounded-2xl border border-stone-border bg-parchment p-6"
              >
                <span className="font-mono text-xs font-semibold text-amber-accent">
                  {stage.num}
                </span>
                <h3 className="mt-2 font-editorial text-xl font-medium text-ink">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {stage.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <HeroTrackDiagram />
          </div>
        </div>
      </section>

      {/* Supporting principles */}
      <section className="bg-arch-grid py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
            Supporting principles
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl">
            Three distinctions we do not blur
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-stone-border bg-parchment-light p-6 sm:p-7"
              >
                <h3 className="font-editorial text-2xl font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

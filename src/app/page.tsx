import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  FileCheck2,
  GitBranch,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import { HeroTrackDiagram } from "@/components/HeroTrackDiagram";
import { CtaBand } from "@/components/CtaBand";
import { SERVICES } from "@/data/services";

const AUDIENCES = [
  {
    tag: "01 / Hiring manager",
    title: "Hiring managers with one open role",
    copy: "You need a specialist, and the inbox is a pile of profiles with no shared reason for who was screened. The work writes that reason first.",
    link: "/services/talent-mapping-and-sourcing/",
    linkLabel: "See talent mapping",
  },
  {
    tag: "02 / People leader",
    title: "People leaders building a process",
    copy: "Interviews happen, and each interviewer invents the questions. You need a scorecard and a decision rule the panel will actually use.",
    link: "/services/hiring-process-and-interview-design/",
    linkLabel: "See interview design",
  },
  {
    tag: "03 / Founder",
    title: "Founders hiring without a recruiting desk",
    copy: "The founder is still the careers page. The narrative and the process have to exist somewhere other than memory.",
    link: "/services/recruitment-marketing-and-employer-narrative/",
    linkLabel: "See employer narrative",
  },
  {
    tag: "04 / Sales leader",
    title: "Sales leaders planning a workshop",
    copy: "You want the team to practice one named workflow. Attendance, an assessment, and manager feedback are the record. A quote about the day is not.",
    link: "/services/skills-workshops/",
    linkLabel: "See skills workshops",
  },
];

const METHOD_STAGES = [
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

const HIRING_DELIVERABLES = [
  "Role brief",
  "Source map",
  "Reviewed profile notes",
  "Hiring process map",
  "Interview kit",
  "Scorecard",
  "Decision rule",
  "Employer narrative",
  "Proof-point list",
  "ATS requirements list",
  "Vendor comparison notes",
];

const LEARNING_DELIVERABLES = [
  "Workshop plan",
  "Exercise and answer key",
  "Human-decision boundary",
  "Facilitator guide",
  "Learning-program outline",
  "Practice plan",
  "Evaluation plan",
  "Manager feedback form",
];

const USE_CASES = [
  {
    title: "Technology companies hiring a specialist",
    detail:
      "One role, a written screen, and a small interview loop. The Work page uses a fictional technology company for this pattern.",
  },
  {
    title: "Sales teams learning a workflow",
    detail:
      "A workshop for a named sales workflow, including AI adoption only where the workflow is named. Quality is attendance, assessment, and manager feedback.",
  },
  {
    title: "Professional services",
    detail:
      "Roles where the interview has to sample the work. The scorecard records evidence. It does not certify the person.",
  },
  {
    title: "Companies hiring without a recruiting desk",
    detail:
      "A process and narrative the founder can hand to someone else. Shortlist does not become the employer of record and does not guarantee a hire.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-stone-border bg-arch-grid py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-amber-accent">
                RECRUITMENT &amp; TALENT DEVELOPMENT
              </p>
              <h1 className="mt-4 font-editorial text-4xl leading-[1.06] font-medium text-ink sm:text-5xl lg:text-[3.35rem]">
                A hiring and training plan that stops where the evidence stops.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
                Shortlist helps teams map talent for a named role, design the
                hiring process, describe the employer story, and plan skills
                workshops, including AI adoption for a workflow you name.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact/"
                  className="rounded-full bg-amber-accent px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-amber-hover"
                >
                  Discuss a hiring or training need
                </Link>
                <Link
                  href="/work/"
                  className="rounded-full border border-stone-strong bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-parchment-dark"
                >
                  See an illustrative scenario
                </Link>
              </div>

              <p className="mt-6 border-t border-stone-border pt-4 text-xs leading-relaxed text-ink-subtle">
                Shortlist does not guarantee candidates, hires, or accredited
                certifications. Hiring records and training records are kept
                separate.
              </p>
            </div>

            <div className="lg:col-span-7">
              <HeroTrackDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Who the work is built around */}
      <section className="border-b border-stone-border bg-parchment-light py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
              Intended buyer groups
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-medium text-ink sm:text-4xl">
              The people responsible for hiring and developing talent.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {AUDIENCES.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-stone-border bg-parchment p-6 transition-colors hover:border-stone-strong sm:p-8"
              >
                <div>
                  <span className="font-mono text-xs text-ink-subtle">
                    {item.tag}
                  </span>
                  <h3 className="mt-3 font-editorial text-2xl font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {item.copy}
                  </p>
                </div>
                <div className="mt-6 pt-2">
                  <Link
                    href={item.link}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-accent hover:text-amber-hover"
                  >
                    {item.linkLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="border-b border-stone-border bg-arch-grid py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
                The problem
              </p>
              <h2 className="mt-3 font-editorial text-3xl leading-tight font-medium text-ink sm:text-4xl">
                Sourcing, interviews, and training are being treated as a hire.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                A pile of profiles, a friendly interview, and a slide workshop
                can all happen, and the company can still have no role
                scorecard, no decision rule, and no way to say what the
                training checked.
              </p>
            </div>

            <div className="lg:col-span-7 grid gap-4">
              {[
                {
                  without: "Profiles without a screen",
                  issue: "Names arrive in an inbox with no shared reason for inclusion.",
                  withShortlist: "Role brief + written screen + keep-or-cut note",
                  track: "Hiring",
                },
                {
                  without: "Interviews without a shared scorecard",
                  issue: "Each interviewer invents questions and leaves impressions instead of evidence.",
                  withShortlist: "Interview kit + evidence scorecard + advance/hold/stop rule",
                  track: "Hiring",
                },
                {
                  without: "Workshops without an evaluation plan",
                  issue: "A tool tour ends with praise quotes rather than a record of practice.",
                  withShortlist: "Named workflow + attendance + assessment + manager feedback",
                  track: "Learning",
                },
              ].map((row) => (
                <div
                  key={row.without}
                  className="grid gap-4 rounded-2xl border border-stone-border bg-parchment-light p-5 sm:grid-cols-2 sm:items-center"
                >
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                      Unstructured activity
                    </span>
                    <p className="mt-1 font-semibold text-ink">{row.without}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {row.issue}
                    </p>
                  </div>
                  <div className="rounded-xl border border-stone-border bg-parchment p-3.5">
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        row.track === "Hiring"
                          ? "bg-amber-soft text-amber-accent"
                          : "bg-sage-soft text-sage-accent"
                      }`}
                    >
                      Shortlist structure ({row.track})
                    </span>
                    <p className="mt-1.5 text-sm font-medium text-ink">
                      {row.withShortlist}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-b border-stone-border bg-parchment-light py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
                Services
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-ink sm:text-4xl">
                Six areas of work. One consistent standard of evidence.
              </h2>
            </div>
            <Link
              href="/services/"
              className="rounded-full border border-stone-strong bg-white px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-parchment"
            >
              View all services
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Hiring services column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 border-b border-stone-border pb-2">
                <span className="h-2 w-2 rounded-full bg-amber-accent" />
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Hiring &amp; process architecture
                </span>
              </div>
              {SERVICES.filter((s) => s.track === "hiring").map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}/`}
                  className="group block rounded-2xl border border-stone-border bg-parchment p-6 transition-all hover:border-amber-accent/60 hover:bg-white"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs text-amber-accent">
                        {service.number}
                      </span>
                      <h3 className="mt-1 font-editorial text-2xl font-medium text-ink group-hover:text-amber-accent">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {service.description}
                      </p>
                    </div>
                    <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-ink-subtle transition-transform group-hover:translate-x-1 group-hover:text-amber-accent" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Learning services column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2 border-b border-stone-border pb-2">
                <span className="h-2 w-2 rounded-full bg-sage-accent" />
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Workshops &amp; learning evaluation
                </span>
              </div>
              {SERVICES.filter((s) => s.track === "learning").map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}/`}
                  className="group block rounded-2xl border border-stone-border bg-sage-soft/45 p-6 transition-all hover:border-sage-accent/60 hover:bg-white"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs text-sage-accent">
                        {service.number}
                      </span>
                      <h3 className="mt-1 font-editorial text-2xl font-medium text-ink group-hover:text-sage-accent">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {service.description}
                      </p>
                    </div>
                    <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-ink-subtle transition-transform group-hover:translate-x-1 group-hover:text-sage-accent" />
                  </div>
                </Link>
              ))}

              <div className="rounded-2xl border border-espresso-border bg-espresso p-6 text-parchment">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#9AC4B0]">
                  Separate by design
                </p>
                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                  Training workshops and learning programs never feed into
                  hiring guarantees and never grant accredited certifications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Shortlist Method */}
      <section className="border-b border-stone-border bg-arch-grid py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
                The Shortlist method
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-ink sm:text-4xl">
                Write the test, then do the work.
              </h2>
            </div>
            <Link
              href="/approach/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-accent hover:text-amber-hover"
            >
              Read our approach
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {METHOD_STAGES.map((stage) => (
              <div
                key={stage.num}
                className="rounded-2xl border border-stone-border bg-parchment-light p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-strong bg-parchment font-mono text-xs font-semibold text-amber-accent">
                  {stage.num}
                </span>
                <h3 className="mt-4 font-editorial text-xl font-medium text-ink">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {stage.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="border-b border-stone-border bg-parchment-light py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
              Deliverables
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-medium text-ink sm:text-4xl">
              Records a later reader can audit.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Actual deliverables depend on the agreed scope. Hiring artifacts
              and learning artifacts remain separate.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-stone-border bg-parchment p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="h-5 w-5 text-amber-accent" />
                <h3 className="font-editorial text-2xl font-medium text-ink">
                  Hiring
                </h3>
              </div>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {HIRING_DELIVERABLES.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-lg border border-stone-border bg-parchment-light px-3 py-2 text-sm text-ink"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-stone-border bg-parchment p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <ClipboardCheck className="h-5 w-5 text-sage-accent" />
                <h3 className="font-editorial text-2xl font-medium text-ink">
                  Learning
                </h3>
              </div>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {LEARNING_DELIVERABLES.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-lg border border-stone-border bg-parchment-light px-3 py-2 text-sm text-ink"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-sage-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Industries & Use Cases + Illustrative Work */}
      <section className="border-b border-stone-border bg-arch-grid py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
                Industries and use cases
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-ink sm:text-4xl">
                Where structured hiring and learning matter.
              </h2>
              <p className="mt-3 text-sm text-ink-muted">
                These are designed use cases, not proof of completed
                engagements.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {USE_CASES.map((uc) => (
                  <div
                    key={uc.title}
                    className="rounded-2xl border border-stone-border bg-parchment-light p-5"
                  >
                    <h3 className="font-editorial text-lg font-medium text-ink">
                      {uc.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {uc.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Link
                  href="/industries/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-accent hover:text-amber-hover"
                >
                  Explore industries and use cases
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Illustrative scenario card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-espresso-border bg-espresso p-7 text-parchment shadow-lg sm:p-8">
                <span className="inline-block rounded-full border border-[#F29B72]/40 bg-amber-accent/20 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#F29B72]">
                  Fictional example — not a real client
                </span>
                <h2 className="mt-4 font-editorial text-3xl font-medium text-parchment">
                  See the method in a fictional example.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-300">
                  A sample technology company needs to hire one specialist and
                  design a sales workshop. The hiring funnel ends at interview;
                  the training record remains separate.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-2.5 rounded-2xl border border-espresso-border bg-espresso-card p-4 text-center">
                  <div>
                    <p className="font-mono text-xl font-semibold text-parchment">
                      80
                    </p>
                    <p className="mt-0.5 text-[11px] text-stone-400">
                      Reviewed
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xl font-semibold text-[#F29B72]">
                      16
                    </p>
                    <p className="mt-0.5 text-[11px] text-stone-400">
                      Screened (20%)
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xl font-semibold text-parchment">
                      6
                    </p>
                    <p className="mt-0.5 text-[11px] text-stone-400">
                      Interviews
                    </p>
                  </div>
                </div>
                <p className="mt-2.5 text-[11px] text-stone-400">
                  Sample plan only. Stops at interview. Offers and hires are not
                  recorded.
                </p>

                <Link
                  href="/work/"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-hover"
                >
                  Explore the illustrative scenario
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="bg-parchment-light py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
                Insights
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-ink sm:text-4xl">
                Notes on evidence, denominators, and records.
              </h2>
            </div>
            <Link
              href="/insights/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-accent hover:text-amber-hover"
            >
              All insights
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Link
              href="/insights/keep-each-hiring-percentage-with-its-denominator/"
              className="group rounded-2xl border border-stone-border bg-parchment p-7 transition-all hover:border-amber-accent/60 hover:bg-white"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-amber-accent">
                <Layers className="h-4 w-4" />
                HIRING METRICS
              </div>
              <h3 className="mt-3 font-editorial text-2xl font-medium text-ink group-hover:text-amber-accent">
                Keep each hiring percentage with its denominator
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                A funnel has more than one rate. Mixing them makes a screen look
                like an interview result.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                Read article
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              href="/insights/judge-a-workshop-by-records-not-by-praise/"
              className="group rounded-2xl border border-stone-border bg-parchment p-7 transition-all hover:border-sage-accent/60 hover:bg-white"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-sage-accent">
                <BookOpen className="h-4 w-4" />
                LEARNING EVALUATION
              </div>
              <h3 className="mt-3 font-editorial text-2xl font-medium text-ink group-hover:text-sage-accent">
                Judge a workshop by records, not by praise
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Attendance, assessment, and manager feedback can be filed. A kind
                sentence about the session cannot.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                Read article
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

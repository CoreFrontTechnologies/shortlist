import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Building2, Cpu, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Industries and Use Cases",
  description:
    "Situations Shortlist is designed for: technology companies hiring a specialist, sales teams learning a workflow, professional services, and companies hiring without a recruiting desk.",
};

const CASES = [
  {
    icon: Cpu,
    track: "Hiring & Learning",
    title: "Technology companies hiring a specialist",
    summary:
      "One role, a written screen, and a small interview loop. The Work page uses a fictional technology company for this pattern.",
    pattern: [
      "Define the specialist role in the hiring manager's words before looking at profiles.",
      "Document keep-or-cut reasons against the written screen.",
      "Run a compact interview loop with a shared scorecard and decision rule.",
    ],
    boundary:
      "A reviewed profile or completed interview is not a guaranteed hire.",
    cta: { label: "See the fictional example", href: "/work/" },
  },
  {
    icon: TrendingUp,
    track: "Learning track",
    title: "Sales teams learning a workflow",
    summary:
      "A workshop for a named sales workflow, including AI adoption only where the workflow is named. Quality is attendance, assessment, and manager feedback.",
    pattern: [
      "Name the exact sales workflow in one sentence before designing the exercise.",
      "Define the human-decision boundary so judgment stays with the person.",
      "Record attendance, marked assessment, and manager feedback on a form.",
    ],
    boundary:
      "The workshop does not grant an accredited certification or promise a revenue lift.",
    cta: { label: "Explore skills workshops", href: "/services/skills-workshops/" },
  },
  {
    icon: Briefcase,
    track: "Hiring track",
    title: "Professional services",
    summary:
      "Roles where the interview has to sample the work. The scorecard records evidence. It does not certify the person.",
    pattern: [
      "Replace open-ended chat with a work-sample prompt tied to the role brief.",
      "Give every panelist the same rubric before the conversation.",
      "Record what was shown and said, then apply the advance, hold, or stop rule.",
    ],
    boundary:
      "The scorecard is an internal decision record, not an accredited credential.",
    cta: {
      label: "Explore interview design",
      href: "/services/hiring-process-and-interview-design/",
    },
  },
  {
    icon: Building2,
    track: "Hiring track",
    title: "Companies hiring without a recruiting desk",
    summary:
      "A process and narrative the founder can hand to someone else. Shortlist does not become the employer of record and does not guarantee a hire.",
    pattern: [
      "Write down the employer narrative using only verifiable proof points.",
      "Document the hiring steps and ATS requirements so they live outside memory.",
      "Prepare an interview kit that a new manager or coordinator can run.",
    ],
    boundary:
      "Shortlist advises on process and narrative; it does not act as employer of record or guarantee applicants.",
    cta: {
      label: "Explore employer narrative",
      href: "/services/recruitment-marketing-and-employer-narrative/",
    },
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries and use cases"
        badge="Designed use cases — not client proof"
        title="Where structured hiring and learning make a difference."
        description="These are situations Shortlist's services are designed for. They are not proof of completed engagements or a roster of past clients."
      />

      <section className="border-b border-stone-border bg-parchment-light py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {CASES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="flex flex-col justify-between rounded-3xl border border-stone-border bg-parchment p-7 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-strong bg-parchment-light text-amber-accent">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-stone-border bg-parchment-light px-3 py-1 font-mono text-[11px] text-ink-muted">
                        {item.track}
                      </span>
                    </div>

                    <h2 className="mt-5 font-editorial text-2xl font-medium text-ink sm:text-3xl">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {item.summary}
                    </p>

                    <div className="mt-5 border-t border-stone-border pt-4">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                        How the structure applies
                      </p>
                      <ul className="mt-2.5 space-y-2 text-sm text-ink-muted">
                        {item.pattern.map((step) => (
                          <li key={step} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-accent" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-5 rounded-xl border border-stone-border bg-parchment-light px-3.5 py-2.5 text-xs text-ink-muted">
                      <strong className="text-ink">Boundary:</strong>{" "}
                      {item.boundary}
                    </p>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      href={item.cta.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-accent hover:text-amber-hover"
                    >
                      {item.cta.label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

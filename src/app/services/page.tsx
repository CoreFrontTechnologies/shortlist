import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Recruitment and talent development built around clear decisions. Each service defines who it is for, what is included, what is not, and how progress is judged.",
};

export default function ServicesOverviewPage() {
  return (
    <>
      <PageHero
        eyebrow="Services overview"
        title="Recruitment and talent development built around clear decisions."
        description="Each service defines who it is for, what is included, what is not, and how progress is judged. Nothing promises a predetermined result."
        primaryCta={{
          label: "Discuss a hiring or training need",
          href: "/contact/",
        }}
        secondaryCta={{
          label: "See an illustrative scenario",
          href: "/work/",
        }}
      />

      <section className="border-b border-stone-border bg-parchment-light py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-stone-border bg-parchment p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
              Starting standard
            </p>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-ink">
              Shortlist starts by defining the role or skill and the criteria
              that will be used to assess it. None of these services are
              guaranteed recruitment packages or accredited training programs.
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {SERVICES.map((service) => {
              const isHiring = service.track === "hiring";
              return (
                <article
                  key={service.slug}
                  className="rounded-3xl border border-stone-border bg-parchment p-6 sm:p-8 lg:p-10"
                >
                  <div className="grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold text-ink-subtle">
                          {service.number}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider ${
                            isHiring
                              ? "bg-amber-soft text-amber-accent"
                              : "bg-sage-soft text-sage-accent"
                          }`}
                        >
                          {isHiring ? "Hiring track" : "Learning track"}
                        </span>
                      </div>
                      <h2 className="mt-3 font-editorial text-3xl font-medium text-ink">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-ink-muted">
                        {service.description}
                      </p>
                      <p className="mt-4 text-sm text-ink-muted">
                        <strong className="text-ink">Who it is for:</strong>{" "}
                        {service.whoItIsFor}
                      </p>
                      <div className="mt-6">
                        <Link
                          href={`/services/${service.slug}/`}
                          className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-parchment transition-colors hover:bg-amber-accent"
                        >
                          Read full service specification
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                      <div className="rounded-2xl border border-stone-border bg-parchment-light p-5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-sage-accent">
                          Included
                        </p>
                        <ul className="mt-3 space-y-2">
                          {service.included.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-ink-muted"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage-accent" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-stone-border bg-parchment-light p-5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-amber-accent">
                          Not included
                        </p>
                        <ul className="mt-3 space-y-2">
                          {service.excluded.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-ink-muted"
                            >
                              <X className="mt-0.5 h-4 w-4 shrink-0 text-amber-accent" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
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

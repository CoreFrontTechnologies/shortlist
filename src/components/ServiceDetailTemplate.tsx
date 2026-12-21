import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, FileText, X } from "lucide-react";
import { SERVICES, type ServiceData } from "@/data/services";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";

export function ServiceDetailTemplate({ service }: { service: ServiceData }) {
  const isHiring = service.track === "hiring";
  const related = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));

  return (
    <>
      {/* Service Hero */}
      <section className="border-b border-stone-border bg-arch-grid py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All services
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-ink-subtle">
                  SERVICE {service.number}
                </span>
                <span
                  className={`rounded-full px-3 py-0.5 font-mono text-[11px] uppercase tracking-wider ${
                    isHiring
                      ? "bg-amber-soft text-amber-accent"
                      : "bg-sage-soft text-sage-accent"
                  }`}
                >
                  {isHiring ? "Hiring track" : "Learning track"}
                </span>
              </div>

              <h1 className="mt-4 font-editorial text-4xl leading-[1.08] font-medium text-ink sm:text-5xl">
                {service.headline}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
                {service.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact/"
                  className="rounded-full bg-amber-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-hover"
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
            </div>

            {/* Service Scope Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-espresso-border bg-espresso p-6 text-parchment shadow-lg">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#F29B72]">
                  Service record — {service.title}
                </p>
                <div className="mt-4 space-y-4 border-t border-espresso-border pt-4 text-sm">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
                      Who it is for
                    </p>
                    <p className="mt-1 leading-relaxed text-stone-200">
                      {service.whoItIsFor}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
                      Deliverables
                    </p>
                    <ul className="mt-2 grid grid-cols-2 gap-2">
                      {service.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-1.5 rounded-lg border border-espresso-border bg-espresso-card px-2.5 py-1.5 text-xs text-parchment"
                        >
                          <FileText className="h-3.5 w-3.5 shrink-0 text-[#F29B72]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job to be done + Included / Excluded */}
      <section className="border-b border-stone-border bg-parchment-light py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-stone-border bg-parchment p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
              The job to be done
            </p>
            <p className="mt-3 max-w-3xl font-editorial text-2xl leading-snug text-ink sm:text-3xl">
              {service.jobToBeDone}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-stone-border bg-parchment p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-sage-accent">
                Included work
              </p>
              <ul className="mt-5 space-y-3">
                {service.included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink sm:text-base"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-sage-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-stone-border bg-parchment p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
                Excluded work
              </p>
              <ul className="mt-5 space-y-3">
                {service.excluded.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted sm:text-base"
                  >
                    <X className="mt-1 h-4 w-4 shrink-0 text-amber-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Client supplies + How the work is carried out */}
      <section className="border-b border-stone-border bg-arch-grid py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
                Client inputs
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                What the client needs to supply
              </h2>
              <ul className="mt-6 space-y-3">
                {service.clientSupplies.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-stone-border bg-parchment-light px-4 py-3 text-sm leading-relaxed text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
                Execution sequence
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                How the work is carried out
              </h2>
              <ol className="mt-6 space-y-3">
                {service.howItWorks.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-4 rounded-xl border border-stone-border bg-parchment-light p-4"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-espresso font-mono text-xs font-semibold text-parchment">
                      0{i + 1}
                    </span>
                    <p className="pt-0.5 text-sm leading-relaxed text-ink sm:text-base">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* How progress is measured */}
          <div className="mt-12 rounded-2xl border border-stone-strong bg-parchment-light p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
              How progress is measured
            </p>
            <p className="mt-3 max-w-4xl text-base leading-relaxed text-ink sm:text-lg">
              {service.howMeasured}
            </p>
          </div>
        </div>
      </section>

      {/* FAQs & Related Services */}
      <section className="bg-parchment-light py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
                Service FAQs
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                Common questions
              </h2>
              <div className="mt-6">
                <FaqAccordion items={service.faqs} />
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
                Related services
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                Connected work
              </h2>
              <div className="mt-6 space-y-3">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/services/${rel.slug}/`}
                    className="group flex items-center justify-between rounded-2xl border border-stone-border bg-parchment p-5 transition-colors hover:border-amber-accent/60 hover:bg-white"
                  >
                    <div>
                      <span className="font-mono text-[11px] text-ink-subtle">
                        {rel.number}
                      </span>
                      <p className="font-editorial text-xl font-medium text-ink group-hover:text-amber-accent">
                        {rel.title}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-ink-subtle group-hover:text-amber-accent" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

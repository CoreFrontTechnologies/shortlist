import React from "react";
import Link from "next/link";

interface CtaBandProps {
  headline?: string;
  copy?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBand({
  headline = "Make the next hiring or training decision easier to explain.",
  copy = "Tell us the role or skill, who the work is for, and the decision you need to make.",
  primaryLabel = "Discuss a hiring or training need",
  primaryHref = "/contact/",
  secondaryLabel = "See an illustrative scenario",
  secondaryHref = "/work/",
}: CtaBandProps) {
  return (
    <section className="border-t border-stone-border bg-parchment-dark/60 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-espresso-border bg-espresso p-8 text-parchment shadow-lg sm:p-12">
          <p className="font-mono text-xs uppercase tracking-widest text-[#F29B72]">
            Next step
          </p>
          <h2 className="mt-3 max-w-2xl font-editorial text-3xl leading-tight font-medium text-parchment sm:text-4xl">
            {headline}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-300">
            {copy}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={primaryHref}
              className="rounded-full bg-amber-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-hover"
            >
              {primaryLabel}
            </Link>
            <Link
              href={secondaryHref}
              className="rounded-full border border-espresso-border bg-espresso-card px-6 py-3 text-sm font-semibold text-parchment transition-colors hover:bg-espresso"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

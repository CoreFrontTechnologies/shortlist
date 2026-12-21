import React from "react";
import Link from "next/link";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  badge?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function PageHero({
  eyebrow,
  title,
  description,
  badge,
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  return (
    <section className="border-b border-stone-border bg-arch-grid py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-amber-accent">
            {eyebrow}
          </span>
          {badge && (
            <span className="rounded-full border border-stone-strong bg-parchment-light px-3 py-0.5 font-mono text-[11px] font-medium text-ink-muted">
              {badge}
            </span>
          )}
        </div>
        <h1 className="mt-4 font-editorial text-4xl leading-[1.08] font-medium text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">
          {description}
        </p>
        {(primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="rounded-full bg-amber-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-hover"
              >
                {primaryCta.label}
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="rounded-full border border-stone-strong bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-parchment-dark"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

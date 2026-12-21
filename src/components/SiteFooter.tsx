import React from "react";
import Link from "next/link";
import { SERVICES } from "@/data/services";

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-border bg-parchment-light">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Legal Entity */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="font-editorial text-2xl font-medium tracking-tight text-ink"
            >
              Shortlist
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
              Recruitment and talent development built around clear decisions.
            </p>
            <div className="rounded-xl border border-stone-border bg-parchment p-4 text-xs leading-relaxed text-ink-muted">
              <p className="font-semibold text-ink">Company information</p>
              <p className="mt-1">
                Shortlist is a brand of Nxtfluencez LLC, a limited liability
                company registered in Delaware, United States.
              </p>
              <p className="mt-2">
                8 The Green, STE A<br />
                Dover, DE 19901<br />
                United States
              </p>
              <p className="mt-2 text-ink-subtle">
                Supplied company address for legal notices; not a visitor office.
              </p>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services/" },
                { label: "Industries and use cases", href: "/industries/" },
                { label: "Our approach", href: "/approach/" },
                { label: "Work", href: "/work/" },
                { label: "Insights", href: "/insights/" },
                { label: "About", href: "/about/" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-subtle">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}/`}
                    className="text-ink-muted transition-colors hover:text-ink"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Contact
              </h2>
              <p className="mt-4 text-sm text-ink-muted">
                Tell us the role or skill, who the work is for, and the decision
                you need to make.
              </p>
              <Link
                href="/contact/"
                className="mt-3 inline-flex rounded-full bg-amber-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-hover"
              >
                Discuss a hiring or training need
              </Link>
            </div>

            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Legal
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link
                    href="/faqs/"
                    className="text-ink-muted transition-colors hover:text-ink"
                  >
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/legal/"
                    className="text-ink-muted transition-colors hover:text-ink"
                  >
                    Privacy and legal notice
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-stone-border pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Shortlist — Nxtfluencez LLC.</p>
          <p>
            Shortlist does not guarantee candidates, hires, or accredited
            certifications.
          </p>
        </div>
      </div>
    </footer>
  );
}

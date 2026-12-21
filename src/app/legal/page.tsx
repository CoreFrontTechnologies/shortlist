import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy and Legal Notice",
  description:
    "How the Shortlist static website works today, what is not published, and legal entity details for Nxtfluencez LLC.",
};

export default function LegalPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy and legal notice"
        description="This page describes the Shortlist website as it is built today. It is not a complete privacy policy or a set of commercial terms, and it should be reviewed by counsel before the site is treated as the company's legal notice."
      />

      <section className="bg-parchment-light py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-2xl border border-stone-border bg-parchment p-6 sm:p-8">
            <h2 className="font-editorial text-2xl font-medium text-ink">
              What the website does
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
              <li>• The pages are static files.</li>
              <li>• There is no account.</li>
              <li>• There is no payment functionality.</li>
              <li>
                • There are no analytics or advertising tags in the current
                build.
              </li>
              <li>
                • The contact form does not transmit what visitors type. It
                checks the fields in the browser and then tells the visitor that
                nothing was sent. (An optional mailto link only opens the
                visitor&apos;s local email client.)
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-ink-subtle">
              If analytics, advertising, server-side form transmission, or any
              other data collection is later introduced, this notice must be
              updated to reflect the actual implementation.
            </p>
          </div>

          <div className="rounded-2xl border border-stone-border bg-parchment p-6 sm:p-8">
            <h2 className="font-editorial text-2xl font-medium text-ink">
              What is not published
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-ink-muted sm:text-base">
              <li>• Refund rules</li>
              <li>• Fees</li>
              <li>• Response-time promises</li>
              <li>• Contract terms</li>
            </ul>
            <p className="mt-4 text-sm font-medium text-ink">
              Any engagement requires its own written agreement.
            </p>
          </div>

          <div className="rounded-2xl border border-espresso-border bg-espresso p-6 text-parchment sm:p-8">
            <h2 className="font-editorial text-2xl font-medium text-parchment">
              Legal entity
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-200 sm:text-base">
              Shortlist is a brand of Nxtfluencez LLC, a limited liability
              company registered in Delaware, United States.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-stone-300">
              8 The Green, STE A, Dover, DE 19901, United States.
            </p>
            <p className="mt-2 text-xs text-stone-400">
              This is the supplied company address, not a visitor office.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

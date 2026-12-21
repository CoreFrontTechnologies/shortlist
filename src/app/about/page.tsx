import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Shortlist, a recruitment and talent development practice operated by Nxtfluencez LLC, a Delaware limited liability company.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="About Shortlist."
        description="Shortlist is the recruitment and talent development practice in this portfolio."
      />

      <section className="border-b border-stone-border bg-parchment-light py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              <p className="text-ink">
                The work covers talent mapping and sourcing, hiring-process and
                interview design, recruitment marketing, applicant-tracking
                advice, skills workshops, and learning-program design.
              </p>
              <p>
                The focus is to define the role or skill before the work starts,
                document the criteria, and keep hiring and learning records
                separate.
              </p>
              <p>
                Shortlist does not guarantee candidates, hires, or accredited
                certifications. ATS selection notes are advice, not a reseller
                claim. Training quality is discussed as attendance, assessment,
                and manager feedback.
              </p>

              <div className="mt-8 rounded-2xl border border-stone-border bg-parchment p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
                  What is not published
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  To avoid unverified claims, this site does not publish a
                  public domain confirmation, founding year, headcount, roster
                  of people placed, market rank, staff biographies, office
                  photographs, or client testimonials.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-espresso-border bg-espresso p-7 text-parchment">
                <p className="font-mono text-xs uppercase tracking-widest text-[#F29B72]">
                  Legal entity
                </p>
                <p className="mt-3 text-base leading-relaxed text-parchment">
                  Shortlist is a brand of Nxtfluencez LLC, a limited liability
                  company registered in Delaware, United States.
                </p>

                <div className="mt-6 border-t border-espresso-border pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
                    Company address
                  </p>
                  <address className="mt-2 not-italic text-sm leading-relaxed text-stone-200">
                    8 The Green
                    <br />
                    STE A
                    <br />
                    Dover, DE 19901
                    <br />
                    United States
                  </address>
                  <p className="mt-3 text-xs text-stone-400">
                    This is the company address supplied for the website and is
                    not described as a place to visit.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

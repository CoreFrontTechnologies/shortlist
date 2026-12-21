import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about Shortlist services, boundaries, ATS advice, AI adoption workshops, training evaluation, and legal operator.",
};

const GENERAL_FAQS: FaqItem[] = [
  {
    question: "What does Shortlist do?",
    answer:
      "Recruitment and talent development: talent mapping and sourcing, hiring-process and interview design, recruitment marketing and employer narrative, ATS selection notes, skills workshops, and learning-program design and evaluation.",
  },
  {
    question: "Do you guarantee candidates, hires, or accredited certifications?",
    answer:
      "No. Shortlist does not guarantee candidates, hires, or accredited certifications.",
  },
  {
    question: "Are the ATS notes a software sale?",
    answer:
      "No. They are advice, not a reseller claim. Shortlist does not sell an applicant-tracking system through this website.",
  },
  {
    question: "Is there a free audit or a same-day proposal?",
    answer:
      "No. A first conversation is a conversation. A written plan follows only if both sides agree to do that work.",
  },
  {
    question: "Who is the legal operator?",
    answer:
      "Shortlist is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States.",
  },
  {
    question: "How do I start?",
    answer:
      "Use the contact page to discuss a hiring or training need. The current form does not send email until an inbox is connected.",
  },
];

const SERVICE_FAQS: FaqItem[] = [
  {
    question: "Candidate sourcing: will you deliver a shortlist of people who will take the job?",
    answer:
      "No. Shortlist builds a talent map and reviews profiles against a written screen using public or client-authorized sources, documenting keep-or-cut reasons. People can decline, and Shortlist does not guarantee candidates or hires.",
  },
  {
    question: "Interview design: does a finished process mean the role will be filled?",
    answer:
      "No. Shortlist designs the stage plan, interview kit, scorecard, and advance/hold/stop decision rule. The process can end with no one advanced, and an interview is not an offer.",
  },
  {
    question: "Employer narrative: can you write that we are a great place to work?",
    answer:
      "Only if the company can show an internal source that supports that sentence. Unsupported adjectives and invented employee quotes are excluded.",
  },
  {
    question: "ATS selection: do you implement the ATS or migrate our old data?",
    answer:
      "No. ATS selection notes cover requirements, comparison notes, and vendor questions. Buying, implementation, and data migration stay with the client unless a separate agreement specifies otherwise.",
  },
  {
    question: "AI adoption workshops: will you teach AI tools in general?",
    answer:
      "No. AI adoption is scoped strictly to a workflow the client names, with an explicit boundary for what remains a human decision. If a workflow cannot be named, the workshop waits.",
  },
  {
    question: "Training evaluation: how is a workshop or learning program judged?",
    answer:
      "Evaluation consists of three records: attendance (who was present), assessment (how the named workflow was checked), and manager feedback (what a supervisor observed afterward on a defined form). Participant praise is not the evaluation.",
  },
  {
    question: "Accredited certification: do participants receive a certificate?",
    answer:
      "No. Shortlist does not offer or guarantee accredited certifications in any workshop or learning program.",
  },
];

export default function FaqsPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Questions about scope, evidence, and limits."
        description="Plain answers on what Shortlist does, what it excludes, and how hiring and training records are handled."
      />

      <section className="border-b border-stone-border bg-parchment-light py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
              General
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
              Practice &amp; boundaries
            </h2>
            <div className="mt-6">
              <FaqAccordion items={GENERAL_FAQS} />
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
              By service area
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
              Sourcing, interviews, narrative, ATS, and workshops
            </h2>
            <div className="mt-6">
              <FaqAccordion items={SERVICE_FAQS} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

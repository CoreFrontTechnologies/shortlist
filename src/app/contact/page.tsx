"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Mail, ShieldAlert } from "lucide-react";
import { PageHero } from "@/components/PageHero";

interface FormErrors {
  name?: string;
  email?: string;
  organisation?: string;
  need?: string;
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [need, setNeed] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [checked, setChecked] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!email.trim()) {
      next.email = "Please enter your work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!organisation.trim()) {
      next.organisation = "Please enter your organisation.";
    }
    if (!need.trim()) {
      next.need = "Please describe the role, skill, and decision you need to make.";
    }
    return next;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setChecked(true);
    } else {
      setChecked(false);
    }
  }

  const mailtoHref = `mailto:?subject=${encodeURIComponent(
    `Shortlist inquiry — ${organisation.trim() || "Hiring or training need"}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nWork email: ${email.trim()}\nOrganisation: ${organisation.trim()}\n\nWhat I need:\n${need.trim()}`
  )}`;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Discuss a hiring or training need."
        description="Tell us the role or the skill, who the work is for, and the decision you need to make."
      />

      <section className="bg-parchment-light py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Guidance column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-stone-border bg-parchment p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-amber-accent">
                  What to include
                </p>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                  <li>
                    • The role you are hiring for, or the skill you want to
                    develop.
                  </li>
                  <li>• Who the work is for.</li>
                  <li>
                    • Whether you need sourcing, interview design, employer
                    narrative, ATS advice, a workshop, or a learning program.
                  </li>
                  <li>• The decision you want the work to support.</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-amber-accent/40 bg-amber-soft/60 p-5">
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-accent" />
                  <p className="text-sm font-medium leading-relaxed text-ink">
                    Do not send resumes, personal data, or employee records
                    through this form.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-stone-border bg-parchment p-5 text-xs leading-relaxed text-ink-muted">
                <p className="font-semibold text-ink">Form behavior notice</p>
                <p className="mt-1.5">
                  This form does not send email. Submitting it only checks that
                  the fields are filled in. Nothing is delivered to an inbox.
                </p>
              </div>
            </div>

            {/* Form column */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl border border-stone-border bg-parchment p-6 sm:p-8 space-y-5"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-ink"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setChecked(false);
                    }}
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full rounded-xl border border-stone-strong bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-amber-accent focus:outline-none"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-amber-accent">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-ink"
                  >
                    Work email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setChecked(false);
                    }}
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-xl border border-stone-strong bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-amber-accent focus:outline-none"
                    placeholder="name@company.com"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-amber-accent">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-sm font-semibold text-ink"
                  >
                    Organisation
                  </label>
                  <input
                    id="contact-org"
                    name="organisation"
                    type="text"
                    autoComplete="organization"
                    value={organisation}
                    onChange={(e) => {
                      setOrganisation(e.target.value);
                      setChecked(false);
                    }}
                    aria-invalid={Boolean(errors.organisation)}
                    className="mt-1.5 w-full rounded-xl border border-stone-strong bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-amber-accent focus:outline-none"
                    placeholder="Company or team name"
                  />
                  {errors.organisation && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-amber-accent">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.organisation}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-need"
                    className="block text-sm font-semibold text-ink"
                  >
                    What do you need?
                  </label>
                  <textarea
                    id="contact-need"
                    name="need"
                    rows={5}
                    value={need}
                    onChange={(e) => {
                      setNeed(e.target.value);
                      setChecked(false);
                    }}
                    aria-invalid={Boolean(errors.need)}
                    className="mt-1.5 w-full rounded-xl border border-stone-strong bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-amber-accent focus:outline-none"
                    placeholder="Describe the role or skill, who the work is for, and the decision you need to make. Do not include resumes or personal data."
                  />
                  {errors.need && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-amber-accent">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.need}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="rounded-full bg-amber-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-hover"
                  >
                    Check message
                  </button>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full border border-stone-strong bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-parchment-dark"
                  >
                    <Mail className="h-4 w-4 text-amber-accent" />
                    Draft in email client (mailto)
                  </a>
                </div>

                <p className="text-xs leading-relaxed text-ink-subtle">
                  This form does not send email. Submitting it only checks that
                  the fields are filled in. Nothing is delivered to an inbox.
                </p>

                {checked && (
                  <div
                    role="status"
                    className="rounded-2xl border border-sage-accent/40 bg-sage-soft p-5 text-sm text-ink"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage-accent" />
                      <div className="space-y-2">
                        <p className="font-semibold">
                          Fields checked locally — nothing was transmitted.
                        </p>
                        <p className="text-ink-muted">
                          All four fields passed local validation in your
                          browser. Because no inbox is connected to this form,
                          nothing was sent to a server. If you would like to
                          keep or address this draft in your own mail app, you
                          can use the{" "}
                          <a
                            href={mailtoHref}
                            className="font-semibold underline text-ink"
                          >
                            Draft in email client (mailto)
                          </a>{" "}
                          button above.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

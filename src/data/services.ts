export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceData {
  slug: string;
  number: string;
  track: "hiring" | "learning";
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  description: string;
  whoItIsFor: string;
  jobToBeDone: string;
  included: string[];
  excluded: string[];
  deliverables: string[];
  clientSupplies: string[];
  howItWorks: string[];
  howMeasured: string;
  faqs: ServiceFaq[];
  relatedSlugs: string[];
}

export const SERVICES: ServiceData[] = [
  {
    slug: "talent-mapping-and-sourcing",
    number: "01",
    track: "hiring",
    title: "Talent mapping and sourcing",
    shortTitle: "Talent mapping",
    metaTitle: "Talent Mapping and Sourcing | Shortlist",
    metaDescription:
      "Build a talent map around a role you can actually describe. Review profiles against a written screen with documented keep-or-cut reasons.",
    headline: "Build a talent map around a role you can actually describe.",
    description:
      "Build a map for a named role and review profiles against a written screen. A reviewed profile is not a candidate we can promise.",
    whoItIsFor:
      "Teams that have been handed name lists with no source and no reason for inclusion.",
    jobToBeDone:
      "Sourcing without a screen becomes volume. The map has to say where names came from and why a profile was kept or cut.",
    included: [
      "A role brief in the hiring manager's words.",
      "Source notes for the search.",
      "A reviewed set of profiles with keep-or-cut reasons.",
      "Gaps where the market was not actually looked at.",
    ],
    excluded: [
      "A guarantee of candidates.",
      "A guarantee of a hire.",
      "Outreach that pretends to be the employer without written approval.",
    ],
    deliverables: [
      "Role brief",
      "Source map",
      "Reviewed profile notes",
      "Open gaps",
    ],
    clientSupplies: [
      "The role as it is approved to hire, if it is approved.",
      "Must-have skills described from the work.",
      "Whether outreach is allowed yet.",
    ],
    howItWorks: [
      "Write the screen before looking.",
      "Record the sources.",
      "Review profiles against the screen and write the reason.",
      "Hand back a set the hiring manager can reject.",
    ],
    howMeasured:
      "The useful record is the screen, the source, and the keep-or-cut note. Shortlist does not report a fill rate and does not guarantee candidates or hires.",
    faqs: [
      {
        question: "Will you deliver a shortlist of people who will take the job?",
        answer:
          "No. Shortlist does not guarantee candidates or hires. People can decline, and a profile can fail the screen.",
      },
      {
        question: "Do you search private databases we do not have rights to?",
        answer:
          "No. Sources are ones the client can use, or public material, and the map names them.",
      },
    ],
    relatedSlugs: [
      "hiring-process-and-interview-design",
      "recruitment-marketing-and-employer-narrative",
      "ats-selection-notes",
    ],
  },
  {
    slug: "hiring-process-and-interview-design",
    number: "02",
    track: "hiring",
    title: "Hiring-process and interview design",
    shortTitle: "Interview design",
    metaTitle: "Hiring-Process and Interview Design | Shortlist",
    metaDescription:
      "Give every interview a question, a scorecard, and a decision rule. Design structured steps from screen to interview.",
    headline: "Give every interview a question, a scorecard, and a decision rule.",
    description:
      "Design the steps from screen to interview, with questions, a scorecard, and a decision rule.",
    whoItIsFor:
      "Teams whose interviews depend on who had time that day.",
    jobToBeDone:
      "An unstructured interview feels personal and leaves no evidence. The design makes the evidence something the panel can compare.",
    included: [
      "A stage plan from screen to interview.",
      "Question sets tied to the role brief.",
      "A scorecard that records evidence.",
      "A decision rule for advance, hold, or stop.",
    ],
    excluded: [
      "A guarantee of a hire.",
      "Legal advice on employment law.",
      "A claim that the process is a certified assessment.",
    ],
    deliverables: [
      "Process map",
      "Interview kit",
      "Scorecard",
      "Decision rule",
    ],
    clientSupplies: [
      "Who will interview and the hours they can give.",
      "The role brief.",
      "Any question the client's counsel has already barred.",
    ],
    howItWorks: [
      "Confirm the decision the process is allowed to make.",
      "Draft questions from the role, not from habit.",
      "Put the scorecard in front of the interviewers before the first conversation.",
      "Review one completed packet and fix the kit before it is reused.",
    ],
    howMeasured:
      "Progress is whether each interviewer had the kit and whether the packet contains evidence rather than a hunch. An interview is not an offer, and an offer is not assumed.",
    faqs: [
      {
        question: "Do you run the interviews?",
        answer:
          "Only if the agreement names that work. The default is the kit and the decision rule the panel uses.",
      },
      {
        question: "Does a finished process mean the role will be filled?",
        answer:
          "No. Shortlist does not guarantee a hire. The process can end with no one advanced.",
      },
    ],
    relatedSlugs: [
      "talent-mapping-and-sourcing",
      "ats-selection-notes",
      "recruitment-marketing-and-employer-narrative",
    ],
  },
  {
    slug: "recruitment-marketing-and-employer-narrative",
    number: "03",
    track: "hiring",
    title: "Recruitment marketing and employer narrative",
    shortTitle: "Employer narrative",
    metaTitle: "Recruitment Marketing and Employer Narrative | Shortlist",
    metaDescription:
      "Tell candidates what the work is really like. Write an employer narrative using only claims the company can support.",
    headline: "Tell candidates what the work is really like.",
    description:
      "Write the employer story a candidate would read, using only claims the company can support.",
    whoItIsFor:
      "Teams whose careers page is a list of adjectives and a tool stack.",
    jobToBeDone:
      "Candidates cannot check an adjective. The narrative has to say what the work is, what is hard about it, and which claims are off limits.",
    included: [
      "An employer narrative.",
      "Proof points the company can support with an internal source.",
      "Channel notes for where the story will actually appear.",
      "A list of claims to avoid.",
    ],
    excluded: [
      "A careers-site build.",
      "Buying advertisements.",
      "Invented quotes from employees.",
    ],
    deliverables: [
      "Employer narrative",
      "Proof-point list",
      "Channel note",
      "Claims-to-avoid list",
    ],
    clientSupplies: [
      "What a new hire would do in the first months.",
      "Facts a manager is willing to stand behind.",
      "The page or post the client controls.",
    ],
    howItWorks: [
      "Interview the hiring manager about the work, not the slogan.",
      "Keep only proof points someone can source.",
      "Draft the narrative and the claims to avoid together.",
      "Review it against the role brief before it is used in outreach.",
    ],
    howMeasured:
      "The narrative is ready when a skeptical reader can point from a sentence to a proof point. Application counts are not a target of this service.",
    faqs: [
      {
        question: "Can you say we are a great place to work?",
        answer:
          "Only if the company can show what that sentence refers to. Unsupported praise is cut.",
      },
      {
        question: "Will this produce applicants?",
        answer:
          "It can make the story checkable. It does not guarantee candidates.",
      },
    ],
    relatedSlugs: [
      "talent-mapping-and-sourcing",
      "hiring-process-and-interview-design",
      "ats-selection-notes",
    ],
  },
  {
    slug: "ats-selection-notes",
    number: "04",
    track: "hiring",
    title: "ATS selection notes",
    shortTitle: "ATS selection notes",
    metaTitle: "ATS Selection Notes | Shortlist",
    metaDescription:
      "Choose an applicant-tracking system from the process you need. Independent requirements and comparison notes, not a reseller claim.",
    headline: "Choose an applicant-tracking system from the process you need.",
    description:
      "Compare applicant-tracking needs and write selection notes. This is advice, not a reseller claim.",
    whoItIsFor:
      "Teams choosing a tracker, or living with one nobody can explain.",
    jobToBeDone:
      "A tool demo rewards the features the vendor shows. The notes start from the hiring process already designed, then ask which tool can hold it.",
    included: [
      "A requirement list taken from the process.",
      "Comparison notes against those requirements.",
      "Questions to ask a vendor.",
      "A reminder of what the notes do not decide.",
    ],
    excluded: [
      "Reselling an applicant-tracking system.",
      "Implementing the system.",
      "A claim that Shortlist is a vendor or partner of any tracker.",
    ],
    deliverables: [
      "Requirements list",
      "Comparison notes",
      "Vendor question list",
      "Decision limits",
    ],
    clientSupplies: [
      "The process the tool would have to support.",
      "Who would administer it.",
      "Constraints already known, such as budget owner or data rules.",
    ],
    howItWorks: [
      "Write requirements from the process, not from a feature grid.",
      "Mark each requirement as needed now or later.",
      "Compare options only on the written requirements.",
      "Stop at advice. Buying and setup stay with the client.",
    ],
    howMeasured:
      "The notes work when each requirement is visible in the comparison. Shortlist does not take a reseller position and does not earn a hidden fee in this service.",
    faqs: [
      {
        question: "Do you sell an ATS?",
        answer:
          "No. ATS selection notes are advice, not a reseller claim. Shortlist does not sell seats or take a vendor's side.",
      },
      {
        question: "Will you migrate our old data?",
        answer:
          "Not in this service. Implementation is excluded unless a separate agreement says otherwise.",
      },
    ],
    relatedSlugs: [
      "hiring-process-and-interview-design",
      "talent-mapping-and-sourcing",
      "recruitment-marketing-and-employer-narrative",
    ],
  },
  {
    slug: "skills-workshops",
    number: "05",
    track: "learning",
    title: "Skills workshops",
    shortTitle: "Skills workshops",
    metaTitle: "Skills Workshops | Shortlist",
    metaDescription:
      "Teach one workflow people can practice, including AI adoption for that workflow. Evaluated through attendance, assessment, and manager feedback.",
    headline: "Teach one workflow people can practice.",
    description:
      "Design a workshop for a named workflow, including AI adoption for that workflow. The session does not confer an accredited certification.",
    whoItIsFor:
      "Teams that want people to practice one workflow, not attend a general tour of tools.",
    jobToBeDone:
      "A tool tour fades. A named workflow can be practiced, observed, and assessed. The workshop is built around the workflow the client names.",
    included: [
      "A workshop plan for one named workflow.",
      "An exercise, including AI adoption only for that workflow.",
      "A boundary for what stays a human decision.",
      "A facilitator guide the client's own manager can reuse.",
    ],
    excluded: [
      "An accredited certification.",
      "A general program that promises to transform the company.",
      "Supplying a model, license, or tool the client has not approved.",
    ],
    deliverables: [
      "Workshop plan",
      "Exercise and answer key",
      "Human-decision boundary",
      "Facilitator guide",
    ],
    clientSupplies: [
      "The workflow, named in a sentence.",
      "Who will attend and who manages them.",
      "Which tools, if any, employees are already allowed to use.",
    ],
    howItWorks: [
      "Name the workflow and the decision a person still makes.",
      "Design the exercise around that workflow.",
      "Run or hand over the session only as the agreement states.",
      "Collect attendance, the assessment, and manager feedback. Do not collect praise quotes as the result.",
    ],
    howMeasured:
      "Training quality in this service is attendance, assessment, and manager feedback. Those are records. They are not a certification, and they are not a guarantee that the skill will be used on the job.",
    faqs: [
      {
        question: "Do participants earn a certificate?",
        answer:
          "No. Shortlist does not offer or guarantee an accredited certification.",
      },
      {
        question: "Will you teach AI in general?",
        answer:
          "No. AI adoption is scoped to a workflow the client names. If the workflow cannot be named, the workshop waits.",
      },
    ],
    relatedSlugs: [
      "learning-program-design-and-evaluation",
      "hiring-process-and-interview-design",
    ],
  },
  {
    slug: "learning-program-design-and-evaluation",
    number: "06",
    track: "learning",
    title: "Learning-program design and evaluation",
    shortTitle: "Learning-program design",
    metaTitle: "Learning-Program Design and Evaluation | Shortlist",
    metaDescription:
      "Design learning that has a visible objective and an evaluation plan built on attendance, assessment, and manager feedback.",
    headline: "Design learning that has a visible objective and an evaluation plan.",
    description:
      "Design a short learning program and the way it will be judged. Evaluation is attendance, assessment, and manager feedback.",
    whoItIsFor:
      "Teams that need more than one workshop and still need a plain way to know whether people showed up and could do the task.",
    jobToBeDone:
      "A curriculum without an evaluation plan becomes a calendar. The design pairs each objective with a check that a manager can file.",
    included: [
      "Objectives tied to the work.",
      "A sequence of practice, not only presentations.",
      "An evaluation plan.",
      "A manager briefing so feedback has a form.",
    ],
    excluded: [
      "Accredited certifications.",
      "A promised gain in sales, output, or quality.",
      "Installing a learning system.",
    ],
    deliverables: [
      "Program outline",
      "Practice plan",
      "Evaluation plan",
      "Manager feedback form",
    ],
    clientSupplies: [
      "The jobs the program is for.",
      "Time people can actually spend.",
      "Who will review the assessments.",
    ],
    howItWorks: [
      "Write objectives a manager can observe.",
      "Sequence practice before extra material.",
      "Attach attendance, assessment, and manager feedback to each objective.",
      "Review the forms before the first session and change them if nobody will fill them in.",
    ],
    howMeasured:
      "The program is evaluated with attendance, assessment, and manager feedback. Shortlist does not convert those records into a performance promise or an accredited certification.",
    faqs: [
      {
        question: "Is this an accredited course?",
        answer:
          "No. Nothing in this service is an accredited certification, and Shortlist does not guarantee one.",
      },
      {
        question: "How do you know the program worked?",
        answer:
          "The records show who attended, how the assessment was marked, and what the manager recorded. That is the evaluation. It is not a quote and not a business result.",
      },
    ],
    relatedSlugs: [
      "skills-workshops",
      "hiring-process-and-interview-design",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

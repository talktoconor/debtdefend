export interface LandingPage {
  slug: string;
  title: string;
  headline: string;
  subheadline: string;
  bulletPoints: string[];
  ctaText: string;
  ctaLink: string;
  metaDescription: string;
}

export const landingPages: LandingPage[] = [
  {
    slug: "stop-calls",
    title: "Stop Debt Collector Calls | DebtDefend",
    headline: "Make Debt Collectors Stop Calling. Legally.",
    subheadline:
      "Under the FDCPA, you have the right to demand debt collectors stop contacting you. One letter is all it takes.",
    bulletPoints: [
      "Send a legally-binding cease communication letter in minutes",
      "Collectors must stop all calls and contact after receiving your letter",
      "Violations can result in $1,000+ in statutory damages per incident",
      "No lawyer needed — the FDCPA gives you this right directly",
      "Works for phone calls, texts, emails, and letters from collectors",
    ],
    ctaText: "Generate My Cease Communication Letter",
    ctaLink: "/defend?type=cease",
    metaDescription:
      "Stop debt collector calls legally with a cease communication letter. Under the FDCPA, one letter forces collectors to stop all contact. Generate yours in minutes.",
  },
  {
    slug: "validate",
    title: "Debt Validation Letter | DebtDefend",
    headline: "Do You Really Owe That Debt? Make Them Prove It.",
    subheadline:
      "Debt collectors must verify the debt is valid and belongs to you. If they cannot prove it, they cannot collect it.",
    bulletPoints: [
      "Force collectors to provide written proof you owe the debt",
      "They must stop all collection activity until they validate",
      "Up to 70% of collection accounts contain errors or belong to wrong people",
      "Must be sent within 30 days of first contact for strongest protection",
      "If they cannot validate, the debt is effectively uncollectable",
    ],
    ctaText: "Generate My Debt Validation Letter",
    ctaLink: "/defend?type=validation",
    metaDescription:
      "Make debt collectors prove you owe the debt with a validation letter. Under FDCPA Section 809, they must provide written verification or stop collecting.",
  },
  {
    slug: "medical",
    title: "Medical Debt in Collections | DebtDefend",
    headline: "Medical Debt in Collections? Know Your Options.",
    subheadline:
      "Medical debt has special protections. New rules mean most medical debt under $500 cannot appear on your credit report.",
    bulletPoints: [
      "Medical debts under $500 can no longer appear on credit reports",
      "Hospitals and providers often have charity care and financial assistance programs",
      "Medical billing errors are extremely common — always verify the amount",
      "Insurance companies may still owe payment — do not pay until verified",
      "FDCPA protections apply to medical debt collectors the same as any other",
    ],
    ctaText: "Dispute My Medical Debt",
    ctaLink: "/defend?type=validation&debt=medical",
    metaDescription:
      "Medical debt in collections? New rules protect consumers. Verify the amount, check for billing errors, and exercise your FDCPA rights. Generate a response letter today.",
  },
  {
    slug: "harassment",
    title: "Debt Collector Harassment | DebtDefend",
    headline: "Debt Collector Harassment? Report & Stop It.",
    subheadline:
      "Calling before 8am or after 9pm? Threatening you? Using profanity? These are FDCPA violations worth $1,000+ each.",
    bulletPoints: [
      "Collectors cannot call before 8am or after 9pm in your time zone",
      "Threats of arrest, jail, or wage garnishment (without a court order) are illegal",
      "Calling your workplace after you say stop is a violation",
      "Each violation entitles you to up to $1,000 in statutory damages",
      "Document violations and send a formal complaint letter to protect your rights",
    ],
    ctaText: "Report Harassment & Generate Letter",
    ctaLink: "/defend?type=violation",
    metaDescription:
      "Being harassed by debt collectors? Document FDCPA violations and generate a formal complaint letter. Each violation can mean $1,000+ in damages.",
  },
  {
    slug: "old-debt",
    title: "Old Debt Collectors | DebtDefend",
    headline: "Old Debt Collector Calling? It May Be Expired.",
    subheadline:
      "Every state has a statute of limitations on debt. Once it expires, collectors cannot sue you — and many debts simply disappear.",
    bulletPoints: [
      "Statutes of limitations range from 3-10 years depending on your state",
      "Expired debts cannot be enforced through lawsuits or wage garnishment",
      "Making a payment or acknowledging the debt can restart the clock",
      "Collectors often buy old debts for pennies and try to collect the full amount",
      "You can demand they stop contacting you about time-barred debts",
    ],
    ctaText: "Check If My Debt Is Expired",
    ctaLink: "/defend?type=statute",
    metaDescription:
      "Old debt collector calling about years-old debt? It may be past the statute of limitations. Learn your state's rules and generate a time-barred debt response letter.",
  },
];

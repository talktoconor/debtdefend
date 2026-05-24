import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY environment variable is not set");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2026-04-22.dahlia",
  typescript: true,
});

export const PRICE_IDS = {
  debt_validation: process.env.STRIPE_PRICE_DEBT_VALIDATION!,
  cease_communication: process.env.STRIPE_PRICE_CEASE_COMMUNICATION!,
  fdcpa_complaint: process.env.STRIPE_PRICE_FDCPA_COMPLAINT!,
  complete_bundle: process.env.STRIPE_PRICE_COMPLETE_BUNDLE!,
} as const;

export const PRODUCTS = {
  debt_validation: {
    name: "Debt Validation Letter",
    description:
      "AI-generated debt validation letter citing FDCPA Section 809. Forces collectors to prove the debt is valid.",
    price: 29,
    priceId: PRICE_IDS.debt_validation,
  },
  cease_communication: {
    name: "Cease Communication Letter",
    description:
      "Legally-binding cease communication demand under FDCPA Section 805(c). Stop all collector contact.",
    price: 29,
    priceId: PRICE_IDS.cease_communication,
  },
  fdcpa_complaint: {
    name: "FDCPA Violation Complaint",
    description:
      "Formal complaint letter documenting collector violations with specific FDCPA section citations. Ready to send to the CFPB.",
    price: 49,
    priceId: PRICE_IDS.fdcpa_complaint,
  },
  complete_bundle: {
    name: "Complete Defense Bundle",
    description:
      "All three letters plus priority generation, certified mail sending, and follow-up templates.",
    price: 79,
    priceId: PRICE_IDS.complete_bundle,
  },
} as const;

export type ProductKey = keyof typeof PRODUCTS;

export type PlanId = "full-year" | "monthly" | "early-bird";

export interface PricingPlan {
  id: PlanId;
  name: string;
  badge: string;
  priceNaira: number;
  amountKobo: number;
  cadence: string;
  subLabel: string;
  description: string;
  highlighted: boolean;
  features: string[];
  ctaLabel: string;
  footnote: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "early-bird",
    name: "Early-Bird Entry",
    badge: "Limited Early-Bird Tier",
    priceNaira: 7500,
    amountKobo: 750000,
    cadence: "/ first month",
    subLabel: "Lock your cohort seat early",
    description:
      "Start your Ordered Life journey at the introductory early-bird rate for your opening month.",
    highlighted: false,
    features: [
      "1 Live Interactive Zoom Q&A Session",
      "1 Monthly Deep-Dive Podcast Session",
      "24–48 hr Recorded Replay Access",
      "Monthly Accountability Prompts & WhatsApp Onboarding",
    ],
    ctaLabel: "Select Early-Bird Plan",
    footnote: "Introductory rate for first month; renews at standard monthly or upgrade anytime.",
  },
  {
    id: "full-year",
    name: "Full-Year Access",
    badge: "Best Value • Save ₦30,000",
    priceNaira: 90000,
    amountKobo: 9000000,
    cadence: "/ year",
    subLabel: "₦7,500/month equivalent • One-time payment",
    description:
      "Uninterrupted 12-month mentorship access—every live session, every podcast, and the complete archive.",
    highlighted: true,
    features: [
      "All 12 Live Monthly Zoom Q&A Sessions",
      "All 12 Monthly Deep-Dive Podcast Sessions",
      "Complete 12-Month Recorded Library Archive",
      "Priority Access to Prior Recordings (if joining mid-year)",
      "Full Year in The Upgrade Accountability Community",
    ],
    ctaLabel: "Claim Full-Year Access",
    footnote: "7-day full refund guarantee if no sessions or recordings have been accessed.",
  },
  {
    id: "monthly",
    name: "Monthly Rhythm",
    badge: "Flexible Pay-As-You-Go",
    priceNaira: 10000,
    amountKobo: 1000000,
    cadence: "/ month",
    subLabel: "Renew month by month",
    description:
      "Commit one month at a time with full access to the current month's teaching, podcast, and reflection.",
    highlighted: false,
    features: [
      "Current Month Live Zoom Q&A Session",
      "Current Month Deep-Dive Podcast Session",
      "Recorded Library Access for Paid Month",
      "Discussion & Accountability Community Prompts",
    ],
    ctaLabel: "Select Monthly Plan",
    footnote: "Upgrade to Full-Year Access anytime by paying the balance via WhatsApp support.",
  },
];

export function getPlanById(id: PlanId): PricingPlan {
  return PRICING_PLANS.find((p) => p.id === id) ?? PRICING_PLANS[1];
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
